# Indicadores

O painel e o CSV usam a função `central_report`, que agrega registros persistidos no PostgreSQL. O período tem início inclusivo e fim exclusivo à meia-noite UTC após a data final. O filtro de jornada exclui buscas gerais, que não têm uma jornada vinculada.

| Indicador | Cálculo |
|---|---|
| Visualizações | Um evento quando os controles da página individual são montados no navegador |
| Downloads | Acionamentos de links de download no catálogo, modal e página individual |
| Compartilhamentos | Acionamentos do botão, inclusive quando o diálogo é cancelado |
| Buscas | Soma das buscas com resultado e sem resultado submetidas com Enter |
| Buscas sem resultados | Buscas submetidas com Enter que retornaram zero itens |
| Links oficiais | Acionamentos do link oficial na página individual |
| Avaliações | Total de respostas aceitas, separadas por jornada e opção |
| Percentuais | Total da opção dividido pelo total de avaliações do recorte |
| Conteúdo | Contagem de itens cadastrados e de itens com publicação ativa |

Essas contagens medem eventos observados. A aplicação não mede sessões, pessoas únicas ou conclusão de serviços. Termos livres de busca ficam apenas no navegador para evitar registrar dados pessoais digitados incidentalmente. Avaliações e eventos dependem de configuração do Supabase e das chaves exclusivas do servidor.
