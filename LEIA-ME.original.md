# Catálogo de Jornadas do Usuário — Goiás

Site estático, responsivo e pronto para funcionar sem backend, banco de dados ou instalação de dependências. Desenvolvido com HTML, CSS e JavaScript nativos.

## Como abrir (inclusive em computador sem terminal)

1. Extraia o arquivo ZIP inteiro.
2. Abra `index.html` com o navegador (Chrome, Edge ou Firefox).
3. Navegue pelas categorias ou use a busca.
4. Em cada cartão, clique em **Visualizar jornada** para abrir a imagem original, navegar entre jornadas e usar o zoom. Também é possível baixar o PNG.

**Atenção:** não separe `index.html` das pastas `assets/` e dos arquivos `app.js` e `styles.css`.

## Como publicar na internet

### Opção A — GitHub Pages (sem instalar nada)

1. Crie um repositório público no GitHub, por exemplo `jornadas-goias`.
2. Envie **o conteúdo de dentro** desta pasta para a raiz do repositório pelo botão `Add file > Upload files`, incluindo os diretórios `assets/jornadas` e `assets/thumbs`.
3. Em `Settings > Pages`, configure `Deploy from a branch`, branch `main`, pasta `/(root)` e salve.
4. Aguarde a publicação pelo GitHub. O endereço é normalmente `https://SEU-USUARIO.github.io/jornadas-goias/`.

### Opção B — Netlify Drop (sem Git nem terminal)

1. Extraia o ZIP.
2. Abra `https://app.netlify.com/drop`.
3. Arraste **a pasta inteira** `catalogo-jornadas-goias` para o espaço indicado.
4. O Netlify publica uma URL para compartilhar. Para um endereço definitivo, crie uma conta e vincule o projeto.

## Como adicionar novas jornadas

1. Coloque a imagem completa `.png` em `assets/jornadas/`, por exemplo `minha-jornada.png`.
2. Coloque uma versão menor `.webp` de prévia em `assets/thumbs/minha-jornada.webp` (recomendado ~960 px de largura). Você pode usar o mesmo PNG como miniatura, alterando o campo `miniatura` no objeto de dados, se necessário.
3. Abra `app.js` em um editor de texto e adicione um novo objeto ao array `JORNADAS`. Exemplo:

```js
{ id:'minha-jornada', titulo:'Minha nova jornada', categoria:'servidor',
  descricao:'Aprenda a realizar o serviço.', passos:4,
  tags:['palavra-chave','outro termo'], destaque:13 },
```

O `id` precisa corresponder ao nome do arquivo da imagem. Categorias aceitas: `servidor`, `sei`, `fornecedores`, `agendamentos`, `validacao`. Os totais são recalculados automaticamente. Para criar uma nova categoria, altere também `CATEGORIAS`.

## Funcionalidades

- 12 jornadas distintas, com todas as imagens originais fornecidas (imagem do Vapt Vupt duplicada removida)
- miniaturas WebP otimizadas
- filtros por 5 categorias e por favoritos; busca sem diferenciar acentos; ordenação
- visualização em tela ampliada, zoom, próxima/anterior, teclado (`Esc`, setas, `Ctrl+K`)
- download dos PNGs e abertura em nova aba
- favoritos locais (apenas no navegador/dispositivo usado)
- layout adaptável a celular, tablet ou desktop
- sem dependências externas e sem rastreamento

## Limitações importantes

- É um **front-end estático**, não é uma plataforma de cadastro. Pessoas visitantes não conseguem publicar jornadas no catálogo por conta própria; para incluir conteúdo permanentemente, atualize os arquivos do site e publique a versão nova.
- Favoritos usam `localStorage` e não sincronizam entre dispositivos.
- Os passos são reprodução das **imagens fornecidas**, não conferência em tempo real dos sistemas oficiais. Mudanças nos serviços exigem atualizar os arquivos.
- O link do cabeçalho abre o Portal Expresso informado no material. Verifique se o endereço definitivo desejado está correto antes da publicação institucional.

## Organização

```
index.html
styles.css
app.js
LEIA-ME.md
assets/
  favicon.svg
  jornadas/     (imagens originais completas)
  thumbs/       (miniaturas otimizadas)
```
