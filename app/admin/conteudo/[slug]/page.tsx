import { notFound, redirect } from 'next/navigation';
import { staff } from '../../../../lib/db';
import { saveContent } from '../../acoes';
import Editor from './editor';

const messages: Record<string, string> = {
  invalid: 'Confira os campos e a estrutura do conteúdo.',
  confirm: 'Marque a confirmação de arquivamento.',
  conflict: 'Outra alteração foi registrada. Confira a revisão atual antes de salvar.',
  save: 'Não foi possível salvar. Confira as permissões e os campos informados.',
};
export default async function Edit({ params, searchParams }: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ erro?: string; salvo?: string; versao?: string; duplicar?: string }>;
}) {
  const actor = await staff();
  if (!actor || actor.role === 'gerencial') redirect('/admin');
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const isNew = slug === 'novo';
  const [record, history, inventory, copy] = await Promise.all([
    isNew ? null : actor.db.from('contents').select('*').eq('slug', slug).maybeSingle().then(({ data }) => data),
    isNew ? [] : actor.db.from('content_versions').select('*').eq('slug', slug).order('revision', { ascending: false }).then(({ data }) => data || []),
    actor.db.rpc('content_inventory').eq('kind','jornada').then(({ data }) => data || []),
    isNew && query.duplicar && /^[a-z0-9-]+$/.test(query.duplicar) ?
      actor.db.from('contents').select('kind,draft').eq('slug', query.duplicar).maybeSingle().then(({data}) => data) : null,
  ]);
  if (!isNew && !record) notFound();
  const snapshot = history.find(item => String(item.revision) === query.versao);
  const data = snapshot?.snapshot || record?.draft || copy?.draft || { titulo: '', descricao: '' };
  return <>
    <a href="/admin">Voltar ao painel</a>
    <h1>{isNew ? 'Cadastrar conteúdo' : record?.draft.titulo}</h1>
    {query.salvo && <p role="status">Versão salva.</p>}
    {query.erro && <p role="alert">{messages[query.erro] || messages.save}</p>}
    {record && <p><a href={`/admin/conteudo/novo?duplicar=${record.slug}`}>Duplicar conteúdo</a></p>}
    {record && <p>Revisão atual {record.revision} · {record.published_revision ? `Revisão publicada ${record.published_revision}` : 'Sem publicação ativa'}</p>}
    {snapshot && <p>Conteúdo da revisão {snapshot.revision} carregado para restauração. Ao salvar, uma nova revisão será criada.</p>}
    <form action={saveContent} className="panel stacked">
      <input type="hidden" name="revision" value={record?.revision || 0} />
      <label>Identificador<input name="slug" defaultValue={record?.slug} readOnly={!isNew} required pattern="[a-z0-9]+(-[a-z0-9]+)*" maxLength={100} /></label>
      <Editor key={query.versao || 'atual'} initial={data} type={record?.kind || copy?.kind} journeys={inventory} />
      <label>Descreva a alteração<input name="reason" maxLength={500} required /></label>
      <label>Data prevista de revisão<input type="date" name="review" defaultValue={record?.review_due || ''} /></label>
      <label>Situação<select name="status">
        <option value="revisao">Em revisão</option><option value="rascunho">Rascunho</option>
        {actor.role !== 'editor' && <><option value="publicado">Publicado</option><option value="arquivado">Arquivado</option></>}
      </select></label>
      {actor.role !== 'editor' && <label><span><input name="confirm" type="checkbox" /> Confirmar arquivamento, se selecionado</span></label>}
      <button className="primary">Salvar revisão</button>
    </form>
    {snapshot && record && <div className="compare">
      <section className="panel"><h2>Revisão selecionada</h2><pre>{JSON.stringify(snapshot.snapshot, null, 2)}</pre></section>
      <section className="panel"><h2>Revisão atual</h2><pre>{JSON.stringify(record.draft, null, 2)}</pre></section>
    </div>}
    {history.length > 0 && <section className="panel"><h2>Histórico de versões</h2><ul>{history.map(item =>
      <li key={item.revision}><a href={`?versao=${item.revision}`}>Revisão {item.revision}</a> · {item.description} · {item.status}</li>
    )}</ul></section>}
  </>;
}
