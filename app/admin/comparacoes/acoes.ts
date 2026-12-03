'use server';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { fields } from '../../../lib/comparacoes';
import { staff } from '../../../lib/db';

export async function saveComparison(form: FormData) {
  const actor = await staff();
  if (!actor || actor.role === 'gerencial') redirect('/admin');
  const slug = z.string().max(100).regex(/^[a-z0-9]+(-[a-z0-9]+)*$/).safeParse(form.get('slug'));
  if (!slug.success) redirect('/admin/comparacoes?erro=1');
  const next = '/admin/comparacoes?jornada=' + slug.data;
  const version = z.union([z.literal(''), z.iso.datetime({ offset: true })]).safeParse(form.get('previous'));
  const data = Object.fromEntries(fields.map(([key], position) => [key, z.string().trim().min(position < 2 ? 1 : 0).max(position < 2 ? 8000 : 4000).safeParse(form.get(key))]));
  if (!version.success || Object.values(data).some(result => !result.success)) redirect(next + '&erro=1');
  const { error } = await actor.db.rpc('save_comparison', {
    p_slug: slug.data, p_previous: version.data || null, p_public: form.get('public') === 'on',
    p_data: Object.fromEntries(Object.entries(data).map(([key, result]) => [key, result.data])),
  });
  redirect(next + (error ? '&erro=1' : '&salvo=1'));
}
