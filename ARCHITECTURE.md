# Arquitetura

O Next.js App Router serve as páginas individuais, as cartas públicas, as telas administrativas e as APIs. A página inicial reaproveita HTML, CSS, controles e ícones do catálogo anterior. Isso preserva o estilo e a interação do visualizador no catálogo e mantém os ativos publicados em seus formatos originais. As páginas individuais usam React e TypeScript. Zod valida os dados na fronteira do servidor. O Supabase fornece Auth, PostgreSQL e RLS.

Sem Supabase, o catálogo e as rotas públicas leem a cópia local. Com Supabase, a função SQL de leitura pública retorna apenas o instantâneo publicado. Uma edição em revisão pode coexistir com uma publicação anterior. Os favoritos, o histórico de pesquisa e a leitura de etapas permanecem no navegador.

A busca combina título, descrição, categoria, etiquetas, sinônimos e distância de um erro ou transposição. A relevância dá peso maior ao título. A interface oferece ordenações alfabética e por categoria. Necessidades e categorias têm vocabulário versionado nesta entrega.

## Proveniência

O GitHub estava sem commits. O commit `7d54710` preserva o catálogo recuperado da implantação pública. HTML, CSS, JavaScript e favicon foram comparados por SHA-256 com os anexos. As 12 imagens completas da implantação são PNG e as 12 miniaturas são WebP. O texto das etapas foi conferido com as imagens, incluindo caminhos alternativos e retornos. Os prazos citados nas etapas são os do material visual.

A GEMOP precisa confirmar a vigência de prazos, requisitos e links antes de publicação institucional. Cartas oficiais, datas originais de publicação e materiais complementares não acompanharam o acervo.
