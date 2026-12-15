import { readFile } from 'node:fs/promises';
import { PGlite } from '@electric-sql/pglite';
import { afterAll, beforeAll, expect, it } from 'vitest';

const db = new PGlite();
const admin = 'b4a08a20-5911-49d1-9672-f560724fc084';
const editor = 'b4a08a20-5911-49d1-9672-f560724fc085';
const viewer = 'b4a08a20-5911-49d1-9672-f560724fc086';
const slug = 'consultar-contracheque';
const snapshot = JSON.stringify({ titulo: 'Nova revisão', descricao: 'Conteúdo para teste de banco' });

beforeAll(async () => {
  await db.exec(`
    create role anon; create role authenticated; create role service_role;
    create schema auth;
    create table auth.users (id uuid primary key);
    create function auth.uid() returns uuid language sql stable as
      $$ select nullif(current_setting('request.jwt.claim.sub', true),'')::uuid $$;
    grant usage on schema auth to authenticated;
  `);
  for (const path of ['migrations/202612010001_central.sql','migrations/202612010002_gestao.sql','migrations/202612010003_comparacoes.sql','migrations/202612010004_sugestoes.sql','seed.sql']) {
    await db.exec(await readFile('supabase/' + path, 'utf8'));
  }
  await db.exec(`
    insert into auth.users values ('${admin}'),('${editor}'),('${viewer}');
    insert into public.profiles values ('${admin}','administrador'),('${editor}','editor'),('${viewer}','gerencial');
  `);
}, 30000);
afterAll(() => db.close());

function as(role, id = '') {
  return db.exec(`reset role; set request.jwt.claim.sub = '${id}'; set role ${role};`);
}
function save(status, revision = 1) {
  return db.query('select public.save_content($1,$2,$3,$4,$5,$6,null)', [slug, 'jornada', revision, status, snapshot, 'Revisão']);
}
async function currentTitle() {
  const result = await db.query("select data->>'titulo' as titulo from public.public_contents() where slug=$1", [slug]);
  return result.rows[0]?.titulo;
}
it('protege rascunhos, dados pessoais e escrita direta contra consultas anônimas', async () => {
  await as('anon');
  expect((await db.query('select * from public.public_contents()')).rows).toHaveLength(12);
  await expect(db.query('select * from public.contents')).rejects.toThrow();
  await expect(db.query('select * from public.feedback')).rejects.toThrow();
  await expect(save('publicado')).rejects.toThrow();
});
it('permite revisão pelo editor e publicação autorizada com histórico atômico', async () => {
  await as('authenticated', editor);
  await expect(save('publicado')).rejects.toThrow();
  await save('revisao');
  expect(await currentTitle()).toBe('Consultar contracheque');
  await as('authenticated', viewer);
  await expect(save('rascunho',2)).rejects.toThrow();
  await as('authenticated', admin);
  await expect(save('publicado')).rejects.toThrow(/desatualizada/);
  await save('publicado', 2);
  expect(await currentTitle()).toBe('Nova revisão');
  expect((await db.query('select revision from content_versions where slug=$1 order by revision', [slug])).rows).toEqual([{revision:1},{revision:2},{revision:3}]);
});
it('contabiliza apenas registros persistidos e aplica limitação de feedback', async () => {
  await as('service_role');
  for (let attempt = 1; attempt <= 6; attempt++) {
    const result = await db.query('select public.submit_feedback($1,$2,$3,null,null,null) as aceito', ['limite', slug, 'sim']);
    expect(result.rows[0].aceito).toBe(attempt <= 5);
  }
  await db.query('select public.record_event($1,$2,$3)', ['limite','visualizacao',slug]);
  await as('authenticated', viewer);
  const result = await db.query("select tipo,metrica,total::int from public.central_report(now() - interval '1 day', now() + interval '1 day', $1)", [slug]);
  expect(result.rows).toEqual(expect.arrayContaining([
    { tipo:'evento', metrica:'visualizacao', total:1 },
    { tipo:'avaliacao', metrica:'sim', total:5 },
  ]));
});
it('retira o conteúdo arquivado do catálogo público', async () => {
  await as('authenticated', admin);
  await save('arquivado', 3);
  await as('anon');
  expect(await currentTitle()).toBeUndefined();
});

it('protege evidências internas mesmo quando um comparativo é publicado', async () => {
  const selected = 'consultar-processo-sei';
  const comparison = { current_flow: 'Fluxo atual', proposed_flow: 'Novo fluxo', difficulties: '', eliminated: '', simplified: '', automated: '', expected_benefits: 'Estimado', measured_results: '', evidence: 'Registro interno' };
  await as('authenticated', editor);
  await expect(db.query('select public.save_comparison($1,$2,true,null)', [selected,comparison])).rejects.toThrow();
  await as('authenticated', admin);
  await db.query('select public.save_comparison($1,$2,true,null)', [selected,comparison]);
  await as('anon');
  const { rows } = await db.query('select * from public.published_comparison($1)', [selected]);
  expect(rows[0]).toHaveProperty('expected_benefits', 'Estimado');
  expect(rows[0]).not.toHaveProperty('evidence');
});

it('registra sugestões sem expor o conteúdo ao público e limita envios', async () => {
  await as('service_role');
  for (let attempt = 1; attempt <= 6; attempt++) {
    const { rows } = await db.query('select public.submit_suggestion($1,$2,$3) as aceito',
      ['sugestoes-teste', 'melhoria', 'Facilitar a busca por município.']);
    expect(rows[0].aceito).toBe(attempt <= 5);
  }
  await as('anon');
  await expect(db.query('select * from public.suggestions')).rejects.toThrow();
  await as('authenticated', viewer);
  const { rows } = await db.query('select topic, message from public.suggestions');
  expect(rows).toHaveLength(5);
  expect(rows[0]).toEqual({ topic: 'melhoria', message: 'Facilitar a busca por município.' });
});
