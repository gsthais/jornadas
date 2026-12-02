import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '../public/assets/design-tokens.css';
import './central.css';

export const metadata: Metadata = {
  title: { default: 'Central de Experiência do Usuário', template: '%s | Guia de Serviços' },
  icons: '/assets/favicon.svg',
};

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="pt-BR"><body>
    <a className="skip" href="#conteudo">Ir para o conteúdo</a>
    <header className="site-header"><div className="shell">
      <a className="brand" href="/">Central de Experiência do Usuário</a>
      <nav aria-label="Menu principal"><a href="/#jornadas">Jornadas</a><a href="/cartas-de-servicos">Cartas de serviços</a></nav>
    </div></header>
    <main className="shell content" id="conteudo" tabIndex={-1}>{children}</main>
    <footer className="site-footer"><div className="shell">GEMOP · Secretaria de Estado da Administração de Goiás</div></footer>
  </body></html>;
}
