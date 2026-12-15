import { z } from 'zod';
import { registration } from '../../../lib/registro';

const suggestion = z.object({
  topic: z.enum(['nova-jornada', 'correcao', 'melhoria', 'outro']),
  message: z.string().trim().min(10).max(500),
  website: z.literal(''),
});

export async function POST(request: Request) {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 8192) return new Response(null, { status: 413 });

  const data = await request.formData().catch(() => null);
  const parsed = suggestion.safeParse(data && Object.fromEntries(data));
  if (!parsed.success) return Response.json({ erro: 'Confira o assunto e escreva entre 10 e 500 caracteres.' }, { status: 400 });

  const registered = registration(request, 'suggestion');
  if (!registered) return Response.json({ erro: 'Envio direto indisponível. Você pode encaminhar sua sugestão pela Ouvidoria.' }, { status: 503 });
  const { topic, message } = parsed.data;
  const { data: accepted, error } = await registered.db.rpc('submit_suggestion', {
    p_requester: registered.requester, p_topic: topic, p_message: message,
  });
  if (error) return Response.json({ erro: 'Envio direto indisponível. Você pode encaminhar sua sugestão pela Ouvidoria.' }, { status: 503 });
  if (!accepted) return Response.json({ erro: 'Limite de envios atingido. Tente novamente mais tarde.' }, { status: 429 });
  return Response.json({ enviado: true });
}
