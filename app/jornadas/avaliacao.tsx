'use client';
import { useState } from 'react';
import type { FormEvent } from 'react';

const reasons = [
  ['clareza','Informações pouco claras'], ['etapa','Dificuldade para entender uma etapa'],
  ['link','Link indisponível'], ['atualizacao','Informação desatualizada'],
  ['localizacao','Dificuldade para localizar o serviço'], ['outro','Outro'],
];

export default function Feedback({ slug, steps }: { slug: string; steps: number }) {
  const [pending, setPending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      const response = await fetch('/api/feedback', { method: 'POST', body: new FormData(event.currentTarget) });
      if (!response.ok) {
        const result = await response.json().catch(() => ({}));
        setError(result.erro || 'Não foi possível enviar a avaliação.');
      } else setSent(true);
    } catch { setError('Não foi possível enviar a avaliação. Verifique sua conexão.'); }
    finally { setPending(false); }
  }
  return <section className="panel" id="avaliacao"><h2>Avalie esta orientação</h2>
    {sent ? <p role="status">Avaliação recebida. Obrigado pela contribuição.</p> : <form className="stacked" onSubmit={submit}>
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="website" value="" />
      <fieldset><legend>Esta jornada ajudou você a entender como acessar o serviço?</legend>
        <label><input type="radio" name="rating" value="sim" required /> Sim</label>
        <label><input type="radio" name="rating" value="parcialmente" /> Parcialmente</label>
        <label><input type="radio" name="rating" value="nao" /> Não</label>
      </fieldset>
      <label>Motivo (opcional)<select name="reason"><option value="">Selecionar</option>{reasons.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
      <label>Etapa (opcional)<select name="step"><option value="">Selecionar</option>{Array.from({ length: steps }, (_, index) => <option key={index + 1}>{index + 1}</option>)}</select></label>
      <label>Comentário (opcional)<textarea name="comment" maxLength={500} aria-describedby="feedback-privacy" /></label>
      <small id="feedback-privacy">Não informe CPF, senhas, dados pessoais ou informações sensíveis.</small>
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={pending}>{pending ? 'Enviando…' : 'Enviar avaliação'}</button>
    </form>}
  </section>;
}
