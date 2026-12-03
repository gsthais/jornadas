(function (root) {
  const needs = {
    agendar: { label: 'Agendar atendimento', journeys: ['agendar-servicos-ago', 'agendar-vapt-vupt'] },
    funcional: { label: 'Consultar informações funcionais', journeys: ['consultar-contracheque', 'dados-pessoais-funcionais', 'ficha-financeira-anual', 'periodo-aquisitivo-ferias'] },
    cadastro: { label: 'Atualizar cadastro de fornecedor', journeys: ['atualizar-comprasnet', 'atualizar-sislog'] },
    acesso: { label: 'Acessar sistemas estaduais', journeys: ['alterar-senha-recadastramento', 'cadastrar-usuario-externo-sei'] },
    validar: { label: 'Validar documentos', journeys: ['validar-contracheque'] },
    processos: { label: 'Consultar processos administrativos', journeys: ['consultar-processo-sei'] },
  };
  const aliases = {
    'consultar-contracheque': 'comprovar comprovante renda vencimentos',
    'ficha-financeira-anual': 'comprovar renda rendimentos extrato',
    'agendar-servicos-ago': 'marcar horário atendimento',
    'agendar-vapt-vupt': 'marcar horário atendimento',
    'cadastrar-usuario-externo-sei': 'assinar documento assinatura eletrônica',
    'alterar-senha-recadastramento': 'esqueci recuperar redefinir senha',
  };
  const common = new Set('a o as os um uma em eu no na para de do da dos das e me meu minha meus minhas quero preciso como gostaria'.split(' '));
  const words = value => (value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z0-9]+/g) || []);
  function close(a, b) {
    if (Math.abs(a.length - b.length) > 1 || a.length < 4) return false;
    if (a.length > b.length) return close(b, a);
    let index = 0;
    while (a[index] === b[index] && index < a.length) index++;
    if (a.length < b.length) return a.slice(index) === b.slice(index + 1);
    return a.slice(index + 1) === b.slice(index + 1)
      || (a[index] === b[index + 1] && a[index + 1] === b[index] && a.slice(index + 2) === b.slice(index + 2));
  }
  function match(term, tokens, weight) {
    if (tokens.includes(term)) return weight;
    if (term.length > 2 && tokens.some(token => token.startsWith(term))) return weight * 0.7;
    if (tokens.some(token => close(term, token))) return weight * 0.35;
    return 0;
  }
  function search(journeys, state, favorites, categoryFor) {
    const terms = [...new Set(words(state.query.slice(0, 150)).filter(word => !common.has(word)))];
    return journeys.filter(journey => {
      const category = state.category === 'todas' || journey.categoria === state.category
        || (state.category === 'favoritos' && favorites.has(journey.id));
      return category && (!state.need || needs[state.need]?.journeys.includes(journey.id));
    }).map(journey => {
      const title = words(journey.titulo);
      const context = words([journey.descricao, categoryFor(journey.categoria).nome, ...journey.tags, aliases[journey.id]].join(' '));
      const scores = terms.map(term => Math.max(match(term, title, 5), match(term, context, 3)));
      return { journey, score: scores.every(Boolean) ? scores.reduce((sum, score) => sum + score, 0) : -1 };
    }).filter(result => result.score >= 0).sort((a, b) => {
      const title = a.journey.titulo.localeCompare(b.journey.titulo, 'pt-BR');
      if (state.sort === 'az') return title;
      if (state.sort === 'category') return categoryFor(a.journey.categoria).nome.localeCompare(categoryFor(b.journey.categoria).nome, 'pt-BR') || title;
      return b.score - a.score || a.journey.destaque - b.journey.destaque;
    }).map(result => result.journey);
  }
  const catalog = { needs, search };
  if (typeof module === 'object') module.exports = catalog;
  else root.CatalogSearch = catalog;
})(globalThis);
