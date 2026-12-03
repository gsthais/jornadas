import { connection } from "next/server";
import type { MetadataRoute } from 'next';
import { published } from "../lib/conteudo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.SITE_URL;
  if (process.env.NEXT_PUBLIC_SUPABASE_URL) await connection();
  return base ? ['/', '/cartas-de-servicos', ...(await published()).journeys.map(item => '/jornadas/' + item.id)]
    .map(path => ({ url: new URL(path, base).href })) : [];
}
