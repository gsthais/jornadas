import { z } from 'zod';
import { registration } from '../../../lib/registro';
import { published } from '../../../lib/conteudo';

const form = z.object({
  slug: z.string().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  rating: z.enum(['sim','parcialmente','nao']),
  reason: z.enum(['','clareza','etapa','link','atualizacao','localizacao','outro']),
  step: z.string().regex(/^\d{0,3}$/),
  comment: z.string().trim().max(500),
  website: z.literal(''),
});

export async function POST(request: Request) {
  const registered = registration(request, 'feedback');
  if (!registered) return Response.json({ erro: 'Avaliações indisponíveis neste ambiente.' }, { status: 503 });
  if (request.headers.get('origin') !== new URL(request.url).origin) return new Response(null, { status: 403 });
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 8192) return new Response(null, { status: 413 });
  let parsed;
  try { parsed = form.safeParse(Object.fromEntries(await request.formData())); }
  catch { return Response.json({ erro: 'Avaliação inválida.' }, { status: 400 }); }
  if (!parsed.success) return Response.json({ erro: 'Confira os dados informados.' }, { status: 400 });
  const data = parsed.data;
  const { journeys } = await published();
  const journey = journeys.find(item => item.id === data.slug);
  const step = Number(data.step);
  if (!journey || step > journey.passos) return Response.json({ erro: 'Jornada ou etapa indisponível.' }, { status: 400 });
  const { data: accepted, error } = await registered.db.rpc('submit_feedback', {
    p_requester: registered.requester, p_slug: data.slug, p_rating: data.rating,
    p_reason: data.reason || null, p_step: step || null, p_comment: data.comment || null,
  });
  if (error) return Response.json({ erro: 'Não foi possível enviar a avaliação.' }, { status: 503 });
  if (!accepted) return Response.json({ erro: 'Limite de avaliações atingido. Tente novamente mais tarde.' }, { status: 429 });
  return Response.json({ enviado: true });
}
