'use server';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import { staff } from '../../../lib/db';

const statuses = ['identificada','em análise','planejada','em implementação','implementada','validada','arquivada'] as const;
const info = (size: number) => z.string().trim().max(size).transform(value => value || null);
const schema = z.object({
  title: z.string().trim().min(1).max(180),
  description: z.string().trim().min(1).max(4000),
  slug: z.string().max(100).regex(/^[a-z0-9-]*$/).transform(value => value || null),
  step: z.string().regex(/^\d{0,3}$/).transform(value => Number(value) || null).refine(value => value === null || value <= 100),
  source: z.enum(['feedback','busca','analise','revisao']),
  evidence: info(4000), impact: info(1000), owner: info(180), proposal: info(4000), result: info(4000),
  priority: z.enum(['baixa','media','alta']),
  due: z.union([z.literal(''), z.iso.date()]).transform(value => value || null),
  status: z.enum(statuses),
});
export async function save(form: FormData) {
  const actor = await staff();
  if (!actor || actor.role === 'gerencial') redirect('/admin');
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect('/admin/oportunidades?erro=1');
  const id = form.get('id');
  const table = actor.db.from('improvement_opportunities');
  const { error } = id && /^\d+$/.test(String(id)) ? await table.update(parsed.data).eq('id', Number(id)) : await table.insert(parsed.data);
  redirect('/admin/oportunidades' + (error ? '?erro=1' : '?salvo=1'));
}
