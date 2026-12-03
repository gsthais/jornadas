# Central de Experiência do Usuário — GEMOP/SEAD Goiás

A Central reúne as 12 jornadas do Guia de Serviços, com imagens originais, páginas individuais e passos acessíveis. O catálogo público roda localmente com os arquivos versionados. Com o Supabase configurado, o banco passa a ser a fonte de publicação, avaliações e indicadores.

## Executar

Requer Node.js 24.

```sh
npm ci
npm run dev
```

Abra http://localhost:3000. As telas administrativas começam em `/admin`.

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

Em ambiente com Chromium instalado, defina `PLAYWRIGHT_CHROMIUM_EXECUTABLE` antes do teste de ponta a ponta.

## Documentação

- [Arquitetura](ARCHITECTURE.md)
- [Design system](DESIGN_SYSTEM.md)
- [Banco e importação](DATABASE.md)
- [Segurança e privacidade](SECURITY.md)
- [Indicadores](ANALYTICS.md)
- [Publicação, backup e recuperação](DEPLOYMENT.md)
- [Manual da GEMOP](MANUAL_GEMOP.md)
- [Histórico de alterações](CHANGELOG.md)

O [manual original](LEIA-ME.original.md) registra o funcionamento da versão estática anterior. Os procedimentos de publicação e manutenção desta versão estão nos documentos acima.
