# Design system

O catálogo usa a folha de estilos original em `public/styles.css`. A folha `app/central.css` aplica o mesmo caráter institucional às páginas novas.

| Token | Uso | Valor |
|---|---|---|
| `--surface` | Cabeçalho, cartão e formulário | #fff |
| `--background` | Fundo | #f7f9fb |
| `--ink` | Texto principal | #172b3a |
| `--muted` | Descrições | #465763 |
| `--green` | Ações primárias e títulos | #075539 |
| `--blue` | Links e foco | #074f88 |
| `--border` | Contornos | #d5e1df |
| `--radius` | Cartões | 1rem |
| `--space` | Espaçamento padrão | 1rem |

As páginas adicionadas usam a fonte de sistema, largura máxima de 70rem, cartões com contorno e sem sombra e ações com altura mínima de 44px. O visualizador oferece texto alternativo curto com referência à seção de passos. A ordem dos títulos, a navegação por teclado e a ausência de rolagem horizontal são verificadas nos fluxos de teste. Uma auditoria completa de WCAG 2.2 AA e eMAG ainda precisa ser conduzida.
