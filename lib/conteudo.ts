import { connection } from "next/server";
import { z } from 'zod';
import { anonymous } from './db';
import catalog from './catalogo.json';
import { guides } from './etapas';

const text = (limit: number) => z.string().trim().min(1).max(limit);
const safePath = z.string().regex(/^\/assets\/(?:jornadas|thumbs)\/[a-z0-9-]+\.(?:png|webp)$/);
const safeURL = z.url({ protocol: /^https$/ });
const stage = z.union([z.tuple([text(180), text(4000)]), z.tuple([text(180), text(4000), z.number().int().min(1).max(100)])]);
export const journeySchema = z.object({
  titulo: text(180), descricao: text(2000), categoria: z.enum(['servidor','sei','fornecedores','agendamentos','validacao']),
  passos: z.number().int().min(1).max(100), tags: z.array(text(70)).max(25), destaque: z.number().int().nonnegative(),
  imagem: safePath.optional(), miniatura: safePath.optional(),
  guide: z.object({
    channel: text(500), url: safeURL.optional(), result: text(2000), requirement: text(2000).optional(),
    stages: z.array(stage).min(1).max(100), alternative: z.array(stage).min(1).max(98).optional(),
  }),
});
export const cardSchema = z.object({
  titulo: text(180), descricao: text(2000), detalhes: text(12000).optional(), url: safeURL.optional(),
  jornadas: z.array(z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/)).max(100).default([]),
});

export async function published() {
  const db = anonymous();
  if (!db) return {
    journeys: catalog.jornadas.map(item => ({...journeySchema.parse({ ...item, guide: guides[item.id] }), id: item.id})),
    cards: [] as (z.infer<typeof cardSchema> & { id: string })[],
  };
  await connection();
  const { data, error } = await db.rpc('public_contents');
  if (error) throw new Error('Falha ao consultar conteúdo publicado');
  const rows = data as { slug: string; kind: string; data: unknown }[];
  return {
    journeys: rows.filter(row => row.kind === 'jornada').map(row => ({ ...journeySchema.parse(row.data), id: row.slug })),
    cards: rows.filter(row => row.kind === 'carta').map(row => ({ ...cardSchema.parse(row.data), id: row.slug })),
  };
}
