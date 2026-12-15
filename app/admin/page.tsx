import Link from "next/link";
import { redirect } from 'next/navigation';
import { session, staff } from '../../lib/db';
import { period, report } from '../../lib/relatorio';
import { signOut } from './acoes';

type Inventory = { slug: string; kind: string; status: string; revision: number; published_revision: number | null; review_due: string | null; titulo: string };

export default async function Dashboard({ searchParams }: { searchParams: Promise<Record<string, string>> }) {
  const actor = await staff();
  if (!actor) {
    const db = await session();
    const account = await db?.auth.getUser();
    redirect(account?.data.user ? '/admin/entrar?acesso=1' : '/admin/entrar');
  }
  const filters = period(await searchParams);
  const [{ data: inventory, error }, { data: feedback, error: feedbackError }, metrics, { data: suggestions, error: suggestionsError }] = await Promise.all([
    actor.db.rpc('content_inventory'),
    actor.db.from('feedback').select('id,slug,rating,reason,step,comment,created_at').order('created_at', { ascending: false }).limit(100),
    report(actor.db, filters),
    actor.db.from('suggestions').select('id,topic,message,created_at').order('created_at', { ascending: false }).limit(100),
  ]);
  const reportingURL = new URLSearchParams({ inicio: filters.inicio, fim: filters.fim, jornada: filters.jornada });
  const ratings = metrics.data?.filter(item => item.tipo === 'avaliacao') || [];
  const ratingTotal = ratings.reduce((sum, item) => sum + item.total, 0);
  const contents = inventory as Inventory[] | null;
  const journeys = contents?.filter(row => row.kind === 'jornada') || [];
  return <>
    <h1>Painel da GEMOP</h1>
    <div className="actions">
      {actor.role !== 'gerencial' && <Link className="button" href="/admin/conteudo/novo">Cadastrar conteúdo</Link>}
      <a className="button" href="/admin/oportunidades">Oportunidades de melhoria</a>
      <a className="button" href="/admin/comparacoes">Comparações de jornadas</a>
      <form action={signOut}><button>Sair</button></form>
    </div>
    <section className="panel">
      <h2>Conteúdo</h2>
      {error ? <p role="alert">Não foi possível consultar o conteúdo.</p> : <>
        <p>{journeys.length} jornadas cadastradas · {journeys.filter(row => row.published_revision !== null).length} com publicação ativa · {contents?.filter(row => row.kind === 'carta').length} cartas cadastradas</p>
        <div className="table-wrap"><table><thead><tr><th>Conteúdo</th><th>Situação</th><th>Revisar até</th></tr></thead><tbody>
          {contents?.map(row => <tr key={row.slug}><td>{actor.role === 'gerencial' ? row.titulo : <a href={`/admin/conteudo/${row.slug}`}>{row.titulo}</a>}</td><td>{row.status === 'revisao' ? 'Em revisão' : row.status}</td><td>{row.review_due || '—'}</td></tr>)}
        </tbody></table></div>
      </>}
    </section>
    <section className="panel"><h2>Indicadores registrados</h2>
      <form className="actions" method="get">
        <label>Início <input type="date" name="inicio" defaultValue={filters.inicio} /></label>
        <label>Fim <input type="date" name="fim" defaultValue={filters.fim} /></label>
        <label>Jornada <select name="jornada" defaultValue={filters.jornada}><option value="">Todas</option>{journeys.map(row => <option key={row.slug} value={row.slug}>{row.titulo}</option>)}</select></label>
        <button>Filtrar</button>
        <a className="button" href={`/admin/relatorio?${reportingURL}`}>Baixar CSV</a>
      </form>
      {metrics.error ? <p role="alert">Não foi possível consultar os indicadores.</p> : metrics.data?.length ? <>
        <p>{ratingTotal} avaliações no período. {ratingTotal > 0 && ['sim', 'parcialmente', 'nao'].map(rating => {
          const count = ratings.filter(item => item.metrica === rating).reduce((sum, item) => sum + item.total, 0);
          return `${rating === 'nao' ? 'Não' : rating}: ${(count / ratingTotal).toLocaleString('pt-BR', { style: 'percent', maximumFractionDigits: 1 })}`;
        }).join(' · ')}</p>
        <div className="table-wrap"><table><thead><tr><th>Métrica</th><th>Jornada</th><th>Total</th></tr></thead><tbody>
          {metrics.data.map(row => <tr key={`${row.tipo}-${row.metrica}-${row.jornada}`}><td>{row.metrica.replaceAll('_',' ')}</td><td>{row.jornada || '—'}</td><td>{row.total}</td></tr>)}
        </tbody></table></div>
      </> : <p>Nenhum registro no período selecionado.</p>}
    </section>
    <section className="panel"><h2>Avaliações recentes</h2>
      {feedbackError ? <p role="alert">Não foi possível consultar as avaliações.</p> : feedback?.length ? <>
        <p>Até 100 registros, dos mais recentes para os mais antigos.</p>
        <div className="table-wrap"><table><thead><tr><th>Jornada</th><th>Avaliação</th><th>Motivo</th><th>Etapa</th><th>Comentário</th></tr></thead><tbody>
          {feedback.map(row => <tr key={row.id}><td>{row.slug}</td><td>{row.rating === 'nao' ? 'Não' : row.rating}</td><td>{row.reason || '—'}</td><td>{row.step || '—'}</td><td>{row.comment || '—'}</td></tr>)}
        </tbody></table></div>
      </> : <p>Ainda não há avaliações registradas.</p>}
    </section>
    <section className="panel">
      <h2>Sugestões do catálogo</h2>
      {suggestionsError ? <p role="alert">Não foi possível consultar as sugestões.</p> : suggestions?.length ? (
        <div className="table-wrap"><table><thead><tr><th>Assunto</th><th>Sugestão</th></tr></thead><tbody>
          {suggestions.map(row => <tr key={row.id}><td>{{ 'nova-jornada': 'Nova jornada', correcao: 'Correção', melhoria: 'Melhoria no guia', outro: 'Outro assunto' }[row.topic as string] || row.topic}</td><td>{row.message}</td></tr>)}
        </tbody></table></div>
      ) : <p>Ainda não há sugestões registradas.</p>}
    </section>
  </>;
}
