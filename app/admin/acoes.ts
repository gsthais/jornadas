'use server';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { session, staff } from '../../lib/db';
import { cardSchema, journeySchema } from '../../lib/conteudo';

export async function signIn(form: FormData) {
  const db = await session();
  const parsed = z.object({ email: z.email().max(250), password: z.string().min(1).max(1024) }).safeParse(Object.fromEntries(form));
  if (!db || !parsed.success) redirect('/admin/entrar?erro=1');
  const { error } = await db.auth.signInWithPassword(parsed.data);
  if (error) redirect('/admin/entrar?erro=1');
  redirect('/admin');
}
export async function signOut() {
  const db = await session();
  await db?.auth.signOut();
  redirect('/admin/entrar');
}

const formSchema = z.object({
  slug: z.string().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  kind: z.enum(['jornada','carta']),
  status: z.enum(['rascunho','revisao','publicado','arquivado']),
  revision: z.string().regex(/^\d{1,9}$/).transform(Number),
  data: z.string().max(100000),
  reason: z.string().trim().min(1).max(500),
  review: z.union([z.literal(''), z.iso.date()]),
});
export async function saveContent(form: FormData) {
  const user = await staff();
  if (!user) redirect('/admin/entrar');
  const parsed = formSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect('/admin?erro=invalid');
  const item = parsed.data;
  if (item.slug === "novo") redirect("/admin/conteudo/novo?erro=invalid");
  const next = '/admin/conteudo/' + (item.revision ? item.slug : 'novo');
  let input: unknown;
  try { input = JSON.parse(item.data); } catch { redirect(next + '?erro=invalid'); }
  const result = (item.kind === 'jornada' ? journeySchema : cardSchema).safeParse(input);
  if (!result.success) redirect(next + '?erro=invalid');
  if (item.status === 'arquivado' && form.get('confirm') !== 'on') redirect(next + '?erro=confirm');
  const { error } = await user.db.rpc('save_content', {
    p_slug: item.slug, p_kind: item.kind, p_expected: item.revision, p_status: item.status,
    p_data: result.data, p_description: item.reason, p_review_due: item.review || null,
  });
  if (error) redirect(next + (error.code === '40001' || error.code === '23505' ? '?erro=conflict' : '?erro=save'));
  redirect('/admin/conteudo/' + item.slug + '?salvo=1');
}
