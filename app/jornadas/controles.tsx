'use client';

import type { CSSProperties } from 'react';
import { useEffect, useRef, useState } from 'react';

function readSelection(key: string): string[] {
  try {
    const values: unknown = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(values) ? values.filter(value => typeof value === 'string') : [];
  } catch { return []; }
}
function useSelection(key: string) {
  const [values, setValues] = useState<string[]>([]);
  useEffect(() => {
    const update = () => setValues(readSelection(key));
    update();
    window.addEventListener('storage', update);
    return () => window.removeEventListener('storage', update);
  }, [key]);
  function toggle(value: string) {
    const current = readSelection(key);
    const next = current.includes(value) ? current.filter(item => item !== value) : [...current, value];
    setValues(next);
    try { localStorage.setItem(key, JSON.stringify(next)); } catch {}
  }
  return { values, toggle };
}
function record(event: string, slug: string) {
  void fetch('/api/eventos', { method: 'POST', body: JSON.stringify({ event, slug }), keepalive: true }).catch(() => {});
}
export function OfficialLink({ slug, url }: { slug: string; url: string }) {
  return <a className="button primary" href={url} onClick={() => record('link_oficial', slug)}>{url.endsWith('/expresso') ? 'Abrir Portal Expresso' : 'Acessar serviço oficial'}</a>;
}
export function Actions({ slug, title, image }: { slug: string; title: string; image?: string }) {
  const { values, toggle } = useSelection('jornadas-favoritos');
  const [message, setMessage] = useState('');
  const seen = useRef<string | null>(null);
  useEffect(() => {
    if (seen.current === slug) return;
    seen.current = slug;
    record('visualizacao', slug);
  }, [slug]);
  async function share() {
    record('compartilhamento', slug);
    const url = window.location.href.split('#')[0];
    try {
      if (navigator.share) {
        await navigator.share({ title, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setMessage('Link copiado.');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      setMessage(url);
    }
  }
  return <div className="actions">
    <button type="button" onClick={() => toggle(slug)} aria-pressed={values.includes(slug)}>Favoritar</button>
    <button type="button" onClick={share}>Compartilhar</button>
    {image && <a className="button" href={image} download onClick={() => record('download', slug)}>Baixar jornada</a>}
    <span role="status">{message}</span>
  </div>;
}
export function Viewer({ image, title }: { image: string; title: string }) {
  const [zoom, setZoom] = useState(100);
  const frame = useRef<HTMLDivElement>(null);
  return <figure className="diagram-viewer">
    <div className="diagram-toolbar" aria-label="Controles da jornada visual">
      <div className="diagram-zoom">
        <button type="button" aria-label="Reduzir zoom" onClick={() => setZoom(Math.max(100, zoom - 25))} disabled={zoom === 100}>−</button>
        <output aria-live="polite">{zoom}%</output>
        <button type="button" aria-label="Aumentar zoom" onClick={() => setZoom(Math.min(300, zoom + 25))} disabled={zoom === 300}>+</button>
      </div>
      <button type="button" onClick={async () => {
        try {
          if (!frame.current?.requestFullscreen) throw new Error('Tela cheia indisponível');
          await frame.current.requestFullscreen();
        } catch { window.location.assign(image); }
      }}>Tela cheia</button>
      <a className="button" href={image} target="_blank" rel="noreferrer">Abrir em nova aba ↗</a>
    </div>
    <div ref={frame} className="image-scroll" tabIndex={0} role="region" aria-label="Imagem ampliável da jornada">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={image} alt={`Diagrama da jornada ${title}. A versão textual está na seção Passo a passo.`} loading="lazy" style={{ width: zoom + '%' }} />
    </div>
  </figure>;
}
export function Steps({ slug, stages, start = 1, branch = 'principal' }: {
  slug: string; stages: [string, string, number?][]; start?: number; branch?: string;
}) {
  const { values, toggle } = useSelection('jornadas-leitura-' + slug);
  const ids = stages.map((_, index) => `${branch}-${index + start}`);
  const count = ids.filter(id => values.includes(id)).length;
  return <>
    <div className="reading-progress">
      <progress className="reading-progress-native" value={count} max={stages.length} aria-label="Progresso de leitura" />
      <div className="reading-progress-track" aria-hidden="true">
        <span style={{ width: (stages.length ? count / stages.length * 100 : 0) + '%' }} />
      </div>
      <span role="status">{count} de {stages.length} etapas lidas</span>
    </div>
    <ol className="steps" start={start}>
    {stages.map(([title, text, target], index) => {
      const id = ids[index];
      return <li key={id} id={id} tabIndex={-1} data-step={index + start} style={{ '--step-delay': Math.min(index, 7) * 62 + 'ms' } as CSSProperties}>
        <h4>{title}</h4><p>{text}</p>
        {target && <p><a href={`#${branch}-${target}`}>Ir para a etapa {target}</a></p>}
        <label><input type="checkbox" checked={values.includes(id)} onChange={() => toggle(id)} /> Marcar etapa {index + start} como lida</label>
      </li>;
    })}
  </ol></>;
}
