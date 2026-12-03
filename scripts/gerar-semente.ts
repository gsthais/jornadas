import catalog from '../lib/catalogo.json' with { type: 'json' };
import { guides } from '../lib/etapas.ts';

const quote = (value: string) => "'" + value.replaceAll("'", "''") + "'";
console.log('begin;');
for (const { id, ...journey } of catalog.jornadas) {
  const snapshot = quote(JSON.stringify({ ...journey, guide: guides[id] }));
  console.log(`insert into public.contents(slug,kind,status,draft,published,published_revision)
values (${quote(id)},'jornada','publicado',${snapshot},${snapshot},1) on conflict do nothing;
insert into public.content_versions(slug,revision,kind,status,snapshot,description)
values (${quote(id)},1,'jornada','publicado',${snapshot},'Importação do catálogo original') on conflict do nothing;`);
}
console.log('commit;');
