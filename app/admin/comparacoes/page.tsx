import { redirect } from 'next/navigation';
import { fields } from '../../../lib/comparacoes';
import { staff } from '../../../lib/db';
import ComparisonView from '../../jornadas/comparativo';
import { saveComparison } from './acoes';

export default async function Comparisons({ searchParams }: { searchParams: Promise<{ jornada?: string; erro?: string; salvo?: string }> }) {
  const actor = await staff();
  if (!actor) redirect('/admin/entrar');
  const params = await searchParams;
  const { data } = await actor.db.rpc('content_inventory').eq('kind','jornada');
  const journeys = (data || []) as { slug: string; titulo: string }[];
  const selected = journeys.find(journey => journey.slug === params.jornada);
  const { data: comparison } = selected ? await actor.db.from('journey_comparisons').select('*').eq('slug', selected.slug).maybeSingle() : { data: null };
  const edit = actor.role !== 'gerencial' && !(actor.role === 'editor' && comparison?.public_record);
  return <>
    <a href="/admin">Voltar ao painel</a>
    <h1>Comparações de jornadas</h1>
    <form className="actions" method="get">
      <label>Jornada <select name="jornada" defaultValue={selected?.slug || ''} required>
        <option value="">Selecionar</option>{journeys.map(journey => <option value={journey.slug} key={journey.slug}>{journey.titulo}</option>)}
      </select></label><button>Consultar</button>
    </form>
    {params.erro && <p role="alert">Não foi possível salvar a comparação. Confira as permissões e carregue novamente a versão atual.</p>}
    {params.salvo && <p role="status">Comparação salva.</p>}
    {comparison && <section className="panel"><h2>{selected?.titulo}</h2><ComparisonView data={comparison} /></section>}
    {selected && !comparison && <p>Ainda não há comparação registrada para esta jornada.</p>}
    {selected && edit && <form className="panel stacked" action={saveComparison}>
      <h2>Registrar comparação</h2>
      <input type="hidden" name="slug" value={selected.slug} />
      <input type="hidden" name="previous" value={comparison?.updated_at || ''} />
      {fields.map(([key, label], index) => <label key={key}>{label}<textarea name={key} defaultValue={comparison?.[key]} maxLength={index < 2 ? 8000 : 4000} required={index < 2} /></label>)}
      {actor.role !== 'editor' && <label><span><input type="checkbox" name="public" defaultChecked={comparison?.public_record} /> Publicar comparação na página da jornada</span></label>}
      <button className="primary">Salvar comparação</button>
    </form>}
  </>;
}
