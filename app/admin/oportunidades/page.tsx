import { redirect } from 'next/navigation';
import { staff } from '../../../lib/db';
import { save } from './acoes';

const statuses = ['identificada','em análise','planejada','em implementação','implementada','validada','arquivada'];
const sources = [['feedback','Feedback'],['busca','Busca sem resultados'],['analise','Análise da equipe'],['revisao','Revisão']];
export default async function Opportunities({ searchParams }: { searchParams: Promise<{ modo?: string; editar?: string; erro?: string; salvo?: string }> }) {
  const actor = await staff();
  if (!actor) redirect('/admin/entrar');
  const params = await searchParams;
  const [{ data, error }, { data: inventory }] = await Promise.all([
    actor.db.from('improvement_opportunities').select('*').order('created_at', { ascending: false }),
    actor.db.rpc('content_inventory').eq('kind','jornada'),
  ]);
  const journeys = inventory as { slug: string; titulo: string }[] | null;
  const records = data || [];
  const selected = records.find(row => String(row.id) === params.editar);
  const canEdit = actor.role !== 'gerencial';
  return <>
    <a href="/admin">Voltar ao painel</a>
    <h1>Oportunidades de melhoria</h1>
    <nav aria-label="Visualização das oportunidades"><a href="?modo=tabela">Tabela</a><a href="?modo=kanban">Kanban</a>{canEdit && <a href="?editar=nova">Nova oportunidade</a>}</nav>
    {params.erro && <p role="alert">Não foi possível salvar a oportunidade.</p>}
    {params.salvo && <p role="status">Oportunidade salva.</p>}
    {error && <p role="alert">Não foi possível carregar as oportunidades.</p>}
    {!error && records.length === 0 && <p>Nenhuma oportunidade registrada.</p>}
    {params.modo === 'kanban' ? <div className="kanban" tabIndex={0} role="region" aria-label="Quadro de oportunidades">
      {statuses.map(status => <section className="panel" key={status}><h2>{status}</h2><ul>{records.filter(row => row.status === status).map(row => <li key={row.id}><a href={`?modo=kanban&editar=${row.id}`}>{row.title}</a></li>)}</ul></section>)}
    </div> : records.length > 0 && <div className="panel table-wrap"><table><thead><tr><th>Oportunidade</th><th>Situação</th><th>Responsável</th><th>Prazo</th></tr></thead><tbody>
      {records.map(row => <tr key={row.id}><td><a href={`?editar=${row.id}`}>{row.title}</a></td><td>{row.status}</td><td>{row.owner || '—'}</td><td>{row.due || '—'}</td></tr>)}
    </tbody></table></div>}
    {selected && !canEdit && <section className="panel"><h2>{selected.title}</h2><p>{selected.description}</p><p>{selected.evidence}</p><p>{selected.proposal}</p><p>{selected.result}</p></section>}
    {canEdit && (selected || params.editar === 'nova') && <form action={save} className="panel stacked">
      <h2>{selected ? 'Editar oportunidade' : 'Nova oportunidade'}</h2>
      {selected && <input type="hidden" name="id" value={selected.id} />}
      <label>Título<input name="title" maxLength={180} defaultValue={selected?.title} required /></label>
      <label>Descrição<textarea name="description" maxLength={4000} defaultValue={selected?.description} required /></label>
      <label>Jornada<select name="slug" defaultValue={selected?.slug || ''}><option value="">Selecionar</option>{journeys?.map(row => <option key={row.slug} value={row.slug}>{row.titulo}</option>)}</select></label>
      <label>Etapa<input name="step" type="number" min={1} max={100} defaultValue={selected?.step} /></label>
      <label>Origem<select name="source" defaultValue={selected?.source}>{sources.map(([key,label]) => <option key={key} value={key}>{label}</option>)}</select></label>
      <label>Evidências<textarea name="evidence" maxLength={4000} defaultValue={selected?.evidence} /></label>
      <label>Impacto estimado<textarea name="impact" maxLength={1000} defaultValue={selected?.impact} /></label>
      <label>Prioridade<select name="priority" defaultValue={selected?.priority || 'media'}><option value="baixa">Baixa</option><option value="media">Média</option><option value="alta">Alta</option></select></label>
      <label>Responsável<input name="owner" maxLength={180} defaultValue={selected?.owner} /></label>
      <label>Prazo<input name="due" type="date" defaultValue={selected?.due} /></label>
      <label>Situação<select name="status" defaultValue={selected?.status}>{statuses.map(status => <option key={status}>{status}</option>)}</select></label>
      <label>Proposta de solução<textarea name="proposal" maxLength={4000} defaultValue={selected?.proposal} /></label>
      <label>Resultado após implementação<textarea name="result" maxLength={4000} defaultValue={selected?.result} /></label>
      <button className="primary">Salvar oportunidade</button>
    </form>}
  </>;
}
