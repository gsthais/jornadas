import type { Metadata } from 'next';
import { published } from '../../lib/conteudo';

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: 'Cartas de serviços' };

export default async function Cartas() {
  const { cards, journeys } = await published();
  return <>
    <h1>Cartas de serviços</h1>
    {cards.length ? cards.map(card => <article className="panel" key={card.id} id={card.id}>
      <h2>{card.titulo}</h2><p>{card.descricao}</p>
      {card.detalhes && <p style={{ whiteSpace: 'pre-line' }}>{card.detalhes}</p>}
      {card.url && <a href={card.url}>Acessar documento oficial</a>}
      <ul>{journeys.filter(journey => card.jornadas.includes(journey.id)).map(journey => <li key={journey.id}><a href={`/jornadas/${journey.id}`}>{journey.titulo}</a></li>)}</ul>
    </article>) : <p className="lead">Ainda não há cartas de serviços publicadas nesta central.</p>}
    <a className="button" href="/#jornadas">Consultar jornadas disponíveis</a>
  </>;
}
