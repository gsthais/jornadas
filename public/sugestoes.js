(() => {
  const form = document.getElementById('suggestion-form');
  const status = document.getElementById('suggestion-status');
  const message = document.getElementById('suggestion-message');
  const copy = document.getElementById('suggestion-copy');
  const submit = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    submit.disabled = true;
    copy.hidden = true;
    status.textContent = 'Enviando sua sugestão…';
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
      const result = await response.json();
      if (!response.ok || !result.enviado) throw new Error(result.erro || 'Não foi possível enviar agora.');
      status.textContent = 'Sugestão enviada. Obrigado pela contribuição!';
      form.reset();
    } catch (error) {
      status.textContent = error.message === 'Failed to fetch' ? 'Sem conexão. Seu texto continua no formulário.' : error.message;
      copy.hidden = false;
    } finally {
      submit.disabled = false;
    }
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(message.value);
      status.textContent = 'Texto copiado. Cole sua sugestão na Ouvidoria de Goiás.';
    } catch {
      message.focus();
      message.select();
      status.textContent = 'Seu texto foi selecionado para copiar.';
    }
  });
})();
