import { published } from '../../../lib/conteudo';
import { configured } from '../../../lib/db';

export async function GET() {
  if (!configured) return Response.json({ fonte: 'local' });
  try {
    const { journeys } = await published();
    return Response.json({ fonte: 'supabase', jornadas: journeys.map(({ guide, ...item }) => item) });
  } catch {
    return Response.json({ erro: 'Catálogo temporariamente indisponível.' }, { status: 503 });
  }
}
