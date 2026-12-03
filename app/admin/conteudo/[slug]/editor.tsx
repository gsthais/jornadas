'use client';
import { useState } from 'react';

type Stage = [string, string, number?];
type Guide = { channel: string; url?: string; result: string; requirement?: string; stages: Stage[]; alternative?: Stage[] };
type Item = { titulo: string; descricao: string; categoria?: string; destaque?: number; tags?: string[]; imagem?: string; miniatura?: string; guide?: Guide; detalhes?: string; url?: string; jornadas?: string[] };
type Journey = { slug: string; titulo: string };
const categories = [
  ['servidor','Vida funcional'], ['sei','Processos e SEI'], ['fornecedores','Fornecedores'],
  ['agendamentos','Agendamentos'], ['validacao','Validação'],
];
const emptyGuide: Guide = { channel: '', result: '', stages: [['','']] };

function Stages({ stages, start, change }: { stages: Stage[]; start: number; change: (next: Stage[]) => void }) {
  function swap(index: number, next: number) {
    const result = [...stages];
    [result[index], result[next]] = [result[next], result[index]];
    const adjusted = result.map(([title, description, target]): Stage => {
      if (target === index + start) return [title, description, next + start];
      if (target === next + start) return [title, description, index + start];
      return target ? [title, description, target] : [title, description];
    });
    change(adjusted);
  }
  function remove(index: number) {
    change(stages.filter((_, position) => position !== index).map(([title, description, target]): Stage => {
      if (!target || target === index + start) return [title, description];
      return [title, description, target > index + start ? target - 1 : target];
    }));
  }
  function replace(index: number, title: string, description: string, target?: number) {
    const stage: Stage = target ? [title, description, target] : [title, description];
    change(stages.map((value, position) => position === index ? stage : value));
  }
  return <div>
    {stages.map(([title, description, target], index) => <fieldset className="stage-editor" key={index}>
      <legend>Etapa {index + start}</legend>
      <label>Título<input value={title} maxLength={180} required onChange={e => replace(index, e.target.value, description, target)} /></label>
      <label>Orientação<textarea value={description} maxLength={4000} required onChange={e => replace(index, title, e.target.value, target)} /></label>
      <label>Etapa vinculada<select value={target || ''} onChange={e => replace(index, title, description, Number(e.target.value) || undefined)}>
        <option value="">Sem etapa vinculada</option>
        {stages.map((_, position) => <option key={position} value={position + start}>{position + start}</option>)}
      </select></label>
      <div className="actions">
        <button type="button" disabled={index === 0} onClick={() => swap(index, index - 1)} aria-label={`Subir etapa ${index + start}`}>Subir</button>
        <button type="button" disabled={index === stages.length - 1} onClick={() => swap(index, index + 1)} aria-label={`Descer etapa ${index + start}`}>Descer</button>
        <button type="button" disabled={start === 1 && stages.length === 1} onClick={() => remove(index)} aria-label={`Remover etapa ${index + start}`}>Remover</button>
      </div>
    </fieldset>)}
    <button type="button" disabled={stages.length >= 101 - start} onClick={() => change([...stages, ['','']])}>Adicionar etapa</button>
  </div>;
}

export default function Editor({ initial, type, journeys }: { initial: Item; type?: string; journeys: Journey[] }) {
  const [kind, setKind] = useState(type || 'jornada');
  const [item, setItem] = useState(initial);
  const [keywords, setKeywords] = useState(initial.tags?.join(', ') || '');
  const [preview, setPreview] = useState(false);
  const guide = item.guide || emptyGuide;
  function update<K extends keyof Item>(key: K, value: Item[K]) {
    setItem(previous => ({ ...previous, [key]: value }));
  }
  function editGuide<K extends keyof Guide>(key: K, value: Guide[K]) {
    update('guide', { ...guide, [key]: value });
  }
  const payload = kind === 'jornada' ? {
    ...item, guide, categoria: item.categoria || 'servidor',
    passos: Math.max(guide.stages.length, (guide.alternative?.length || 0) + (guide.alternative ? 2 : 0)),
    tags: keywords.split(',').map(tag => tag.trim()).filter(Boolean), destaque: item.destaque ?? 100,
  } : item;
  return <>
    {type ? <input type="hidden" name="kind" value={type} /> : <label>Tipo<select name="kind" value={kind} onChange={event => setKind(event.target.value)}>
      <option value="jornada">Jornada</option><option value="carta">Carta de serviço</option>
    </select></label>}
    <input type="hidden" name="data" value={JSON.stringify(payload)} />
    <label>Título<input value={item.titulo} maxLength={180} required onChange={e => update('titulo', e.target.value)} /></label>
    <label>Descrição<textarea value={item.descricao} maxLength={2000} required onChange={e => update('descricao', e.target.value)} /></label>
    {kind === 'jornada' ? <>
      <label>Categoria<select value={item.categoria || 'servidor'} onChange={e => update('categoria', e.target.value)}>{categories.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Palavras-chave separadas por vírgula<input value={keywords} onChange={e => setKeywords(e.target.value)} /></label>
      <label>Canal<input value={guide.channel} maxLength={500} required onChange={e => editGuide('channel', e.target.value)} /></label>
      <label>Link oficial (opcional)<input type="url" value={guide.url || ''} onChange={e => editGuide('url', e.target.value || undefined)} /></label>
      <label>Requisito (opcional)<textarea value={guide.requirement || ''} maxLength={2000} onChange={e => editGuide('requirement', e.target.value || undefined)} /></label>
      <label>Resultado esperado<textarea value={guide.result} maxLength={2000} required onChange={e => editGuide('result', e.target.value)} /></label>
      <label>Caminho da imagem existente<input value={item.imagem || ''} onChange={e => update('imagem', e.target.value || undefined)} /></label>
      <label>Caminho da miniatura existente<input value={item.miniatura || ''} onChange={e => update('miniatura', e.target.value || undefined)} /></label>
      <h2>Etapas da jornada</h2>
      <Stages stages={guide.stages} start={1} change={next => editGuide('stages', next)} />
      <h2>Caminho alternativo a partir da etapa 3</h2>
      <Stages stages={guide.alternative || []} start={3} change={next => editGuide('alternative', next.length ? next : undefined)} />
    </> : <>
      <label>Detalhes<textarea value={item.detalhes || ''} maxLength={12000} onChange={e => update('detalhes', e.target.value || undefined)} /></label>
      <label>Link oficial<input type="url" value={item.url || ''} onChange={e => update('url', e.target.value || undefined)} /></label>
      <fieldset><legend>Jornadas relacionadas</legend>{journeys.map(journey => <label key={journey.slug}>
        <input type="checkbox" checked={item.jornadas?.includes(journey.slug) || false} onChange={e => {
          const previous = item.jornadas || [];
          update('jornadas', e.target.checked ? [...previous, journey.slug] : previous.filter(slug => slug !== journey.slug));
        }} /> {journey.titulo}
      </label>)}</fieldset>
    </>}
    <button type="button" aria-expanded={preview} aria-controls="rascunho-previa" onClick={() => setPreview(!preview)}>{preview ? 'Fechar prévia' : 'Prévia do rascunho'}</button>
    <section className="panel" id="rascunho-previa" hidden={!preview}><h2>{item.titulo || 'Prévia do conteúdo'}</h2><p>{item.descricao}</p>
      {kind === 'jornada' ? <>
        <p>{guide.channel}</p>
        <ol>{guide.stages.map(([name, body], index) => <li key={index}><strong>{name}</strong><p>{body}</p></li>)}</ol>
        {guide.alternative && <ol start={3}>{guide.alternative.map(([name, body], index) => <li key={index}><strong>{name}</strong><p>{body}</p></li>)}</ol>}
        <p>{guide.result}</p>
      </> : <p>{item.detalhes}</p>}
    </section>
  </>;
}
