import { staff } from '../../../lib/db';
import { period, report } from '../../../lib/relatorio';

export async function GET(request: Request) {
  const actor = await staff();
  if (!actor) return new Response(null, { status: 403 });
  const filters = period(Object.fromEntries(new URL(request.url).searchParams));
  const { data, error } = await report(actor.db, filters);
  if (error) return new Response('Relatório indisponível.', { status: 503 });
  const csv = ['tipo,metrica,jornada,total', ...(data || []).map(row => [row.tipo,row.metrica,row.jornada || '',row.total].join(','))].join('\r\n');
  return new Response(csv, { headers: {
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': 'attachment; filename="indicadores.csv"',
    'Cache-Control': 'private, no-store',
  } });
}
