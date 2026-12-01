# Banco de dados

| Entidade | Uso |
|---|---|
| `auth.users`, `profiles` | Identidade e perfil administrativo |
| `contents` | Jornada ou carta, rascunho, instantâneo público, versão ativa e data de revisão |
| `content_versions` | Histórico de instantâneos com autor, data, situação e motivo |
| `feedback` | Avaliações e comentários opcionais |
| `analytics_events` | Eventos públicos registrados |
| `feedback_limits`, `analytics_limits` | Limites de requisição separados dos registros |
| `improvement_opportunities` | Evidências, prioridade, propostas e resultados |
| `journey_comparisons` | AS-IS e TO-BE, resultados, estimativas e controle de publicação |

As etapas e seus retornos integram o instantâneo JSON da jornada. As cartas guardam a lista de identificadores relacionados. Uma revisão salva usa uma comparação otimista com o número anterior e escreve conteúdo e histórico na mesma transação. O banco controla publicação, arquivamento e acesso aos registros administrativos com funções e políticas RLS.

## Importação

```sh
node scripts/importar-catalogo.mjs
node scripts/gerar-semente.ts > supabase/seed.sql
```

A semente usa identificadores estáveis. A reaplicação preserva edições já salvas. Aplique as migrações antes da semente. O catálogo local e a semente usam o mesmo acervo. Cadastre apenas cartas respaldadas por documentos oficiais.
