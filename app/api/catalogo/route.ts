import { published } from '../../../lib/conteudo';
import { configured } from '../../../lib/db';

export async function GET() {
  try {
    const { journeys } = await published();
    return Response.json({ fonte: configured ? 'supabase' : 'local', jornadas: journeys.map(({ guide, ...item }) => ({ ...item, servico: guide.url, passosTexto: guide.stages, caminhosAlternativos: guide.alternative, etapasPrincipais: guide.stages.length, etapasAlternativas: guide.alternative?.length || 0 })) });
  } catch {
    return Response.json({ erro: 'Catálogo temporariamente indisponível.' }, { status: 503 });
  }
}
