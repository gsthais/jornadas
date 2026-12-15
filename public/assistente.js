(function (root) {
  'use strict';

  const services = {
    'agendar-servicos-ago': [/\bago\b|agendamento goias/],
    'agendar-vapt-vupt': [/vapt\s*vupt/],
    'alterar-senha-recadastramento': [/recadastr|esqueci (?:a |minha )?senha/],
    'atualizar-comprasnet': [/compras\s*net/],
    'atualizar-sislog': [/sis\s*log/],
    'cadastrar-usuario-externo-sei': [/usuario externo|(?:cadast|assin|peticion).*\bsei\b|\bsei\b.*(?:cadast|assin|externo)/],
    'consultar-processo-sei': [/consult.*processo|processo.*\bsei\b|\bsei\b.*processo/],
    'consultar-contracheque': [/contracheque|holerite/],
    'dados-pessoais-funcionais': [/dados (?:pessoais|funcionais|cadastrais)/],
    'ficha-financeira-anual': [/ficha financeira|rendimentos anuais/],
    'periodo-aquisitivo-ferias': [/ferias|periodo aquisitivo/],
    'validar-contracheque': [/(?:valid|autentic|verific).*contracheque|contracheque.*(?:valid|autentic|qr code)/],
  };
  const topics = [
    { ask: /onde (?:acesso|entro)|\blink\b|\bsite\b|\bcanal\b/, field: 'canal', label: 'Canal oficial' },
    { ask: /dia(?:s)? util|dias uteis|\bprazo\b|quanto tempo|demora/, find: /\bdias?\s+ute|ate \d+ dias|\bprazo\b/, label: 'Prazo informado' },
    { ask: /\bcpf\b|document|requisito|o que (?:preciso|levo)|dados necess/, find: /\bcpf\b|document|requisito|comprovante/, label: 'Documentos ou dados' },
    { ask: /\bsenha\b|\blogin\b|gov\.br|id goias|entrar|conta/, find: /\bsenha\b|\blogin\b|gov\.br|id goias/, label: 'Acesso e identificação' },
    { ask: /baix|imprim|salv|comprovante/, find: /baix|download|imprim|salv|comprovante/, label: 'Download ou impressão' },
    { ask: /\bpagar\b|\bpreco\b|\bvalor\b|custa|\btaxa\b|gratuit/, find: /\bpagar\b|\bpreco\b|\btaxa\b|gratuit|custa/, label: 'Custos' },
    { ask: /cancel|reagend|remarc/, find: /cancel|reagend|remarc/, label: 'Cancelamento ou remarcação' },
    { ask: /horario|\blocal\b|unidade|municipio|endereco/, find: /horario|\blocal\b|unidade|municipio|endereco/, label: 'Local, data ou horário' },
    { ask: /\bresultado\b|depois de terminar|no final/, field: 'resultado', label: 'Resultado esperado' },
  ];
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const genericGroups = [
    [/\bsei\b/, ['consultar-processo-sei', 'cadastrar-usuario-externo-sei']],
    [/agend|marcar atendimento/, ['agendar-servicos-ago', 'agendar-vapt-vupt']],
    [/fornecedor|\bcrc\b/, ['atualizar-comprasnet', 'atualizar-sislog']],
  ];

  function identify(query, journeys) {
    const explicit = journeys.filter(item => services[item.id]?.some(pattern => pattern.test(query)) || query.includes(normalize(item.titulo)));
    if (explicit.some(item => item.id === 'validar-contracheque')) return explicit.filter(item => item.id !== 'consultar-contracheque');
    if (explicit.length) return explicit;
    const ids = genericGroups.flatMap(([pattern, group]) => pattern.test(query) ? group : []);
    return journeys.filter(item => ids.includes(item.id));
  }

  function source(item) {
    return { title: item.titulo, href: '/jornadas/' + encodeURIComponent(item.id), official: item.servico };
  }

  function answer(question, journeys, currentId) {
    const query = normalize(question.trim());
    const topic = topics.find(entry => entry.ask.test(query));
    const candidates = identify(query, journeys);
    const unsupported = /meu (?:processo|agendamento|pedido) (?:ja |esta )?(?:foi|aprovad|pront|confirmad)|\bqual (?:e )?meu cpf|\bconsulte para mim|\bqual (?:e )?minha senha/.test(query);
    if (unsupported) return { text: 'O assistente só consulta as orientações publicadas. Para verificar uma solicitação ou acessar dados pessoais, use o sistema oficial.' };
    if (candidates.length > 1) return { text: 'Encontrei mais de uma jornada. Qual delas você quer consultar?', choices: candidates.map(item => ({ id: item.id, title: item.titulo })) };
    const followUp = topic || /(?:^|\b)(?:etapa|passo)\s*\d+|^e\s|^passo a passo/.test(query);
    const item = candidates[0] || (followUp && journeys.find(entry => entry.id === currentId));
    if (!item) return { text: 'Não encontrei uma jornada para essa pergunta. Tente informar o nome do serviço, como “contracheque”, “Vapt Vupt” ou “consultar processo no SEI”.' };

    const principal = (item.passosTexto || []).map(([title, text], index) => ({ title, text, number: index + 1 }));
    const alternative = (item.caminhosAlternativos || []).map(([title, text], index) => ({ title, text, number: index + 3, alternative: true }));
    const all = [...principal, ...alternative];
    const step = query.match(/\b(?:etapa|passo)\s*(\d+)\b/);
    const linked = { source: source(item), currentId: item.id };

    if (step) {
      const matches = all.filter(entry => entry.number === Number(step[1]));
      return { ...linked, text: matches.length ? item.titulo : 'Essa etapa não aparece na jornada publicada.', steps: matches };
    }
    if (topic?.field) {
      return { ...linked, text: item[topic.field] ? topic.label + ' · ' + item[topic.field] : 'Essa informação não está disponível na jornada publicada.' };
    }
    if (topic?.find) {
      const matches = all.filter(entry => topic.find.test(normalize(entry.title + ' ' + entry.text)));
      if (topic.label === 'Documentos ou dados' && item.requisito) return { ...linked, text: item.requisito, steps: matches };
      return { ...linked, text: matches.length ? topic.label + ' · ' + item.titulo : 'A jornada publicada não informa esse detalhe. Consulte o canal oficial para confirmar.', steps: matches };
    }
    return { ...linked, text: item.titulo, steps: all };
  }

  if (typeof module === 'object') { module.exports = { answer }; return; }

  const dialog = document.getElementById('journey-assistant');
  if (!dialog) return;
  const log = document.getElementById('assistant-log');
  const form = document.getElementById('assistant-form');
  const input = document.getElementById('assistant-question');
  const submit = form.querySelector('button[type="submit"]');
  let journeys;
  let currentId;
  let pending = false;
  let clarification;
  const history = [];

  function append(tag, value, parent, className) {
    const element = document.createElement(tag);
    if (value) element.textContent = value;
    if (className) element.className = className;
    parent.append(element);
    return element;
  }

  function reply(result, question) {
    if (result.currentId) currentId = result.currentId;
    const bubble = append('div', '', log, 'assistant-message');
    append('p', result.text, bubble);
    if (result.steps?.length) {
      const list = append('ul', '', bubble, 'assistant-steps');
      for (const step of result.steps) {
        const li = append('li', '', list);
        append('strong', 'Etapa ' + step.number + (step.alternative ? ' · caminho alternativo' : '') + ' — ' + step.title, li);
        append('p', step.text, li);
      }
    }
    for (const source of (result.sources || (result.source ? [result.source] : []))) {
      const links = append('div', '', bubble, 'assistant-links');
      append('a', 'Ver jornada: ' + source.title, links).href = source.href;
      if (source.official) append('a', 'Abrir canal oficial ↗', links).href = source.official;
    }
    if (result.choices) {
      clarification = { question, choices: result.choices };
      const choices = append('div', '', bubble, 'assistant-suggestions');
      result.choices.forEach(choice => {
        const button = append('button', choice.title, choices);
        button.type = 'button';
        button.addEventListener('click', () => ask(choice.title, choice.id, question));
      });
    }
    return bubble;
  }

  async function askModel(question) {
    try {
      const response = await fetch('/api/assistente', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question, history }),
        signal: AbortSignal.timeout(17_000),
      });
      if (!response.ok) return null;
      const result = await response.json();
      return result.mode === 'ai' && typeof result.text === 'string' ? result : null;
    } catch {
      return null;
    }
  }

  async function ask(question, choiceId, previousQuestion) {
    const value = question.trim();
    if (!value || pending) return;
    const matchingChoice = clarification?.choices.find(choice => normalize(value) === normalize(choice.title));
    if (!choiceId && matchingChoice) {
      choiceId = matchingChoice.id;
      previousQuestion = clarification.question;
    }
    clarification = undefined;
    pending = true;
    submit.disabled = true;
    input.value = '';
    append('p', value, log, 'assistant-message from-user');
    const loading = append('p', 'Consultando as jornadas…', log, 'assistant-message');
    log.scrollTop = log.scrollHeight;
    let bubble;
    try {
      const prompt = choiceId ? (previousQuestion + ' — ' + value).slice(0, 350) : value;
      const resultFromModel = await askModel(prompt);
      if (resultFromModel) {
        bubble = reply(resultFromModel, prompt);
        history.push({ question: prompt, answer: resultFromModel.text.slice(0, 1500) });
        if (history.length > 4) history.shift();
        return;
      }
      if (!journeys) {
        const response = await fetch('/api/catalogo');
        if (!response.ok) throw Error('Catálogo indisponível');
        const data = await response.json();
        if (!Array.isArray(data.jornadas)) throw Error('Resposta inválida');
        journeys = data.jornadas;
      }
      const result = choiceId
        ? answer(previousQuestion || value, journeys.filter(item => item.id === choiceId), choiceId)
        : answer(value, journeys, currentId);
      bubble = reply(result, previousQuestion || value);
      append('p', 'Resposta do catálogo. A IA está temporariamente indisponível.', bubble, 'assistant-privacy');
    } catch {
      bubble = reply({ text: 'Não consegui carregar as jornadas agora. Tente enviar a pergunta novamente.' });
    } finally {
      loading.remove();
      pending = false;
      submit.disabled = false;
      log.scrollTop = bubble ? log.scrollTop + bubble.getBoundingClientRect().top - log.getBoundingClientRect().top : log.scrollHeight;
    }
  }

  document.getElementById('open-assistant').addEventListener('click', () => { dialog.showModal(); input.focus(); });
  form.addEventListener('submit', event => { event.preventDefault(); ask(input.value); });
  dialog.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => ask(button.dataset.prompt)));
})(globalThis);
