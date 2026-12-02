import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import catalog from '../../../lib/catalogo.json';
import { anonymous } from '../../../lib/db';
import ComparisonView from '../comparativo';
import { published } from '../../../lib/conteudo';
import Feedback from '../avaliacao';
import { Actions, OfficialLink, Steps, Viewer } from '../controles';

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return process.env.NEXT_PUBLIC_SUPABASE_URL ? [] : catalog.jornadas.map(journey => ({ slug: journey.id }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = (await published()).journeys.find(item => item.id === slug);
  if (!item) return {};
  return { title: item.titulo, description: item.descricao, openGraph: { title: item.titulo, description: item.descricao, images: item.miniatura && process.env.SITE_URL ? [new URL(item.miniatura, process.env.SITE_URL)] : undefined } };
}
export default async function Journey({ params }: Props) {
  const { slug } = await params;
  const { journeys, cards } = await published();
  const journey = journeys.find(item => item.id === slug);
  if (!journey) notFound();
  const guide = journey.guide;
  const result = await anonymous()?.rpc('published_comparison', { p_slug: slug }).maybeSingle();
  const comparison = result?.data;
  const category = catalog.categorias.find(item => item.id === journey.categoria);
  const related = journeys.filter(item => item.categoria === journey.categoria && item.id !== slug);
  return <article className="journey-detail">
    <header className="journey-hero">
      <a className="journey-back" href="/#jornadas">← Voltar ao catálogo</a>
    <p className="lead">{category?.nome} · {journey.passos} etapas{guide.alternative ? ' conforme a modalidade' : ''}</p>
    <h1>{journey.titulo}</h1>
    <p className="lead">{journey.descricao}</p>
    <p><strong>Canal de atendimento</strong> · {guide.channel}</p>
    {guide.requirement && <p>{guide.requirement}</p>}
    {guide.url && <p><OfficialLink slug={slug} url={guide.url} /></p>}
    <Actions slug={slug} title={journey.titulo} image={journey.imagem} />
    <nav className="journey-index" aria-label="Nesta jornada">
      {journey.imagem && <a href="#jornada-visual">Jornada visual</a>}
      <a href="#passo-a-passo">Passo a passo</a>
      {process.env.SUPABASE_SERVICE_ROLE_KEY && <a href="#avaliacao">Avaliar orientação</a>}
    </nav>
    </header>
    <div className={journey.imagem ? 'journey-workspace with-image' : 'journey-workspace'}>
    {journey.imagem && <section className="panel visual-panel" id="jornada-visual" aria-labelledby="visual-heading">
      <h2 id="visual-heading">Jornada visual</h2>
      <Viewer image={journey.imagem} title={journey.titulo} />
    </section>}
    <section className="panel" id="passo-a-passo">
      <h2>Passo a passo</h2>
      <p>Você pode marcar as orientações que já leu. A marcação fica neste navegador e acompanha apenas a leitura.</p>
      {guide.alternative && <h3>Acesso e cadastro com gov.br</h3>}
      <Steps slug={slug} stages={guide.stages} />
      {guide.alternative && <>
        <h3>Demais formas de cadastro</h3>
        <p>Após escolher outra modalidade na <a href="#principal-2">etapa 2</a>, siga as etapas abaixo.</p>
        <Steps slug={slug} stages={guide.alternative} branch="alternativo" start={3} />
      </>}
      <p><strong>Resultado esperado</strong> · {guide.result}</p>
    </section>
    </div>
    {comparison ? <section className="panel"><h2>Evolução da jornada</h2><ComparisonView data={comparison as Parameters<typeof ComparisonView>[0]['data']} /></section> : null}
    {cards.filter(card => card.jornadas.includes(slug)).map(card => <section key={card.id} className="panel"><h2>Carta de serviço</h2><a href={`/cartas-de-servicos#${card.id}`}>{card.titulo}</a></section>)}
    {process.env.SUPABASE_SERVICE_ROLE_KEY && <Feedback slug={slug} steps={journey.passos} />}
    {related.length > 0 && <section className="panel journey-related"><h2>Jornadas relacionadas</h2><ul>{related.map(item =>
      <li key={item.id}><a href={`/jornadas/${item.id}`}>{item.titulo}</a></li>
    )}</ul></section>}
  </article>;
}
