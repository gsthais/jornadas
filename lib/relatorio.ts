import { z } from 'zod';
import type { SupabaseClient } from '@supabase/supabase-js';

const periodSchema = z.object({ inicio: z.iso.date().optional(), fim: z.iso.date().optional(), jornada: z.string().regex(/^[a-z0-9-]{0,100}$/).optional() });
export function period(input: unknown) {
  const parsed = periodSchema.safeParse(input);
  const today = new Date().toISOString().slice(0, 10);
  const start = new Date(Date.now() - 29 * 86400000).toISOString().slice(0, 10);
  const fim = parsed.data?.fim || today;
  const inicio = parsed.data?.inicio && parsed.data.inicio <= fim ? parsed.data.inicio : start > fim ? fim : start;
  const until = new Date(Date.parse(fim) + 86400000).toISOString();
  return { inicio, fim, until, jornada: parsed.data?.jornada || '' };
}
export async function report(db: SupabaseClient, filters: ReturnType<typeof period>) {
  const result = await db.rpc('central_report', {
    p_from: filters.inicio + 'T00:00:00Z', p_until: filters.until, p_slug: filters.jornada || null,
  });
  return { ...result, data: result.data as { tipo: string; metrica: string; jornada: string | null; total: number }[] | null };
}
