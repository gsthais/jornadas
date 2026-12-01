import { z } from 'zod';
import { registration } from '../../../lib/registro';

const event = z.object({
  event: z.enum(['visualizacao','download','compartilhamento','busca','busca_sem_resultados','link_oficial']),
  slug: z.string().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).optional(),
});

export async function POST(request: Request) {
  const registered = registration(request, 'eventos');
  if (!registered) return new Response(null, { status: 204 });
  if (request.headers.get('origin') !== new URL(request.url).origin) return new Response(null, { status: 403 });
  const length = Number(request.headers.get('content-length'));
  if (!length || length > 1024) return new Response(null, { status: 413 });
  const entry = event.safeParse(await request.json().catch(() => null));
  if (!entry.success || entry.data.event.startsWith('busca') === Boolean(entry.data.slug))
    return new Response(null, { status: 400 });
  const { error } = await registered.db.rpc('record_event', {
    p_requester: registered.requester, p_event: entry.data.event, p_slug: entry.data.slug || null,
  });
  return new Response(null, { status: error ? 503 : 204 });
}
