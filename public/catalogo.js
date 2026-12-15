/*
  CATÁLOGO DE JORNADAS DO USUÁRIO
  Para incluir outra jornada, adicione a imagem em assets/jornadas, uma miniatura em
  assets/thumbs e acrescente um objeto ao array JORNADAS.
  Este site é estático: busca, filtros e favoritos funcionam no próprio navegador.
*/
const CATEGORIAS = [
  { id: 'todas', nome: 'Todas as jornadas', curto: 'Todas', icone: 'grid' },
  { id: 'servidor', nome: 'Vida funcional', curto: 'Vida funcional', icone: 'users' },
  { id: 'sei', nome: 'Processos e SEI', curto: 'SEI', icone: 'folder' },
  { id: 'fornecedores', nome: 'Fornecedores', curto: 'Fornecedores', icone: 'briefcase' },
  { id: 'agendamentos', nome: 'Agendamentos', curto: 'Agendamentos', icone: 'calendar' },
  { id: 'validacao', nome: 'Validação', curto: 'Validação', icone: 'shield-check' }
];
let JORNADAS = [
  { id:'consultar-contracheque', titulo:'Consultar contracheque', categoria:'servidor', descricao:'Saiba como consultar, visualizar e baixar seu contracheque no Portal Expresso.', passos:4, tags:['salário','holerite','servidor','folha de pagamento','portal expresso'], destaque:1 },
  { id:'dados-pessoais-funcionais', titulo:'Consultar dados pessoais e funcionais', categoria:'servidor', descricao:'Acesse suas informações cadastrais e funcionais como servidor público.', passos:4, tags:['cadastro','dados pessoais','recursos humanos','servidor'], destaque:3 },
  { id:'ficha-financeira-anual', titulo:'Consultar ficha financeira anual', categoria:'servidor', descricao:'Consulte a ficha financeira anual pelo período desejado, com opção de download.', passos:4, tags:['remuneração','ano','financeiro','servidor'], destaque:4 },
  { id:'periodo-aquisitivo-ferias', titulo:'Consultar período aquisitivo de férias', categoria:'servidor', descricao:'Veja os períodos aquisitivos de férias associados aos seus vínculos ativos.', passos:4, tags:['férias','licença','servidor','período aquisitivo'], destaque:5 },
  { id:'consultar-processo-sei', titulo:'Consultar processo no SEI', categoria:'sei', descricao:'Pesquise processos e visualize informações na consulta pública do SEI.', passos:3, tags:['sistema eletrônico de informações','processo eletrônico','consulta pública','documento'], destaque:6 },
  { id:'validar-contracheque', titulo:'Validar contracheque', categoria:'validacao', descricao:'Confira a autenticidade de um contracheque usando código ou QR Code.', passos:4, tags:['autenticidade','verificar','código validador','qr code','folha'], destaque:8 },
  { id:'alterar-senha-recadastramento', titulo:'Alterar senha do recadastramento anual', categoria:'servidor', descricao:'Aprenda a alterar ou recuperar a senha usada no recadastramento anual.', passos:5, tags:['recadastro','acesso','senha','esqueci minha senha','servidor'], destaque:9 },
  { id:'atualizar-comprasnet', titulo:'Atualizar cadastro no COMPRASNET', categoria:'fornecedores', descricao:'Atualize os documentos cadastrais e emita o CRC no COMPRASNET.', passos:5, tags:['fornecedor','certificado de registro cadastral','crc','compras'], destaque:10 },
  { id:'atualizar-sislog', titulo:'Atualizar dados no SISLOG', categoria:'fornecedores', descricao:'Envie documentos, atualize dados de fornecedor e emita o CRC pelo SISLOG.', passos:5, tags:['fornecedor','certificado de registro cadastral','crc','sistema de fornecedores'], destaque:11 },
  { id:'cadastrar-usuario-externo-sei', titulo:'Cadastrar usuário externo do SEI', categoria:'sei', descricao:'Veja as opções de cadastro para incluir ou assinar documentos no SEI.', passos:7, tags:['usuário externo','gov.br','assinatura','documentação','cadastro'], destaque:7 },
  { id:'agendar-vapt-vupt', titulo:'Agendar atendimento no Vapt Vupt', categoria:'agendamentos', descricao:'Escolha serviço, local, data e horário para atendimento presencial.', passos:6, tags:['atendimento presencial','vapt vupt','agendar','agenda'], destaque:2 },
  { id:'agendar-servicos-ago', titulo:'Agendar serviços pelo AGO', categoria:'agendamentos', descricao:'Realize seu agendamento, confira os dados e salve o comprovante.', passos:7, tags:['agendamento goiás','atendimento','agenda','comprovante'], destaque:12 },
].map(item => ({...item, imagem:`./assets/jornadas/${item.id}.png`, miniatura:`./assets/thumbs/${item.id}.webp`}));

const PATHS = {
  home: '<path d="m3 10 9-7 9 7v10H3z"/><path d="M9 20v-6h6v6"/>',
  file: '<path d="M5 3h10l4 4v14H5zM14 3v5h5M8 13h8M8 17h8"/>',
  search:'<circle cx="10.8" cy="10.8" r="7.5"/><path d="m16.5 16.5 5 5"/>',
  external:'<path d="M13 5h6v6M19 5l-9 9"/><path d="M19 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/>',
  'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.6L16 9"/>',
  layers:'<path d="m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
  eye:'<path d="M2.2 12s3.5-6.5 9.8-6.5 9.8 6.5 9.8 6.5-3.5 6.5-9.8 6.5S2.2 12 2.2 12Z"/><circle cx="12" cy="12" r="2.7"/>',
  'book-open':'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1ZM12 6v14"/>',
  sliders:'<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2" fill="white"/><circle cx="15" cy="17" r="2" fill="white"/>',
  users:'<circle cx="9" cy="8" r="3"/><path d="M2 20v-2a7 7 0 0 1 14 0v2M17 5a3 3 0 0 1 0 6M18 14a5 5 0 0 1 4 5v1"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h5l2.2 2.5H19a2 2 0 0 1 2 2V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z"/>',
  briefcase:'<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13c5 3 13 3 18 0M12 13v3"/>',
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 15h3"/>',
  'shield-check':'<path d="m12 2 8 4v6c0 5-3.4 8.2-8 10-4.6-1.8-8-5-8-10V6l8-4Z"/><path d="m8.5 12.3 2.6 2.6 4.5-5"/>',
  lightbulb:'<path d="M9 18h6M10 22h4M8.5 15a7 7 0 1 1 7 0c-1.1.8-1.2 1.5-1.5 3h-4c-.3-1.5-.5-2.2-1.5-3Z"/>',
  'arrow-right':'<path d="M4 12h16M14 6l6 6-6 6"/>',
  'arrow-up':'<path d="M12 20V4M6 10l6-6 6 6"/>',
  download:'<path d="M12 3v12M7 10l5 5 5-5M4 17v3h16v-3"/>',
  x:'<path d="M5 5l14 14M19 5 5 19"/>',
  'chevron-left':'<path d="m15 5-7 7 7 7"/>',
  'chevron-right':'<path d="m9 5 7 7-7 7"/>',
  minus:'<path d="M5 12h14"/>',plus:'<path d="M5 12h14M12 5v14"/>',
  heart:'<path d="M20.8 8.6c0 5.1-8.8 11-8.8 11S3.2 13.7 3.2 8.6a5.1 5.1 0 0 1 8.8-3.3 5.1 5.1 0 0 1 8.8 3.3Z"/>',
  check:'<path d="M5 12l5 5L20 7"/>'
};
function icon(name, className='') {
  return `<svg class="${className}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${PATHS[name] || PATHS.grid}</svg>`;
}
function putIcons(root=document) {root.querySelectorAll('[data-icon]').forEach(el=>{el.innerHTML=icon(el.dataset.icon);});}
function esc(str) {return String(str).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function normalized(str) {return String(str||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase('pt-BR').trim();}
const $=id=>document.getElementById(id);
let state={category:'todas',query:'',sort:'featured',current:null,zoom:1,visible:[]};
let favorites = new Set();
try {favorites = new Set(JSON.parse(localStorage.getItem('jornadas-favoritos')||'[]'));} catch(e) {favorites=new Set();}
let previousFocus=null;

function categoryFor(id) {return CATEGORIAS.find(c=>c.id===id)||CATEGORIAS[0];}
function buildCategories() {
  $('category-chips').innerHTML=CATEGORIAS.map(c=>`<button type="button" class="category-chip ${c.id===state.category?'selected':''}" data-category="${c.id}" aria-pressed="${c.id===state.category}">${esc(c.curto)}</button>`).join('')+`<button type="button" class="category-chip ${state.category==='favoritos'?'selected':''}" data-category="favoritos" aria-pressed="${state.category==='favoritos'}">${icon('heart')} Favoritos</button>`;
}
function getVisible() {
  return CatalogSearch.search(JORNADAS, state, favorites, categoryFor);
}
function card(j) {
  const cat=categoryFor(j.categoria); const fav=favorites.has(j.id);
  return `<article class="journey-card" data-journey-id="${esc(j.id)}">
      ${j.miniatura ? `<a class="catalog-thumb" href="/jornadas/${j.id}" aria-label="Ver imagem da jornada: ${esc(j.titulo)}"><img src="${esc(j.miniatura)}" alt="" loading="lazy" /></a>` : ''}
      <div class="card-content"><div class="card-meta"><span>${esc(cat.nome)}</span><span class="meta-dot"></span><span class="step-meta">${j.passos} etapas</span></div>
      <h3>${esc(j.titulo)}</h3><p>${esc(j.descricao)}</p>
      </div>
      <div class="row-actions">
        <div class="row-links">
          <a class="card-open" href="/jornadas/${j.id}">Ver jornada ${icon('arrow-right')}</a>
          ${j.servico ? `<a class="card-service" href="${esc(j.servico)}" data-record-service="${j.id}">${j.servico.endsWith('/expresso') ? 'Abrir Portal Expresso' : 'Acessar serviço oficial'} ${icon('external')}</a>` : ''}
        </div>
        <div class="row-tools">
          <button type="button" class="card-fav ${fav ? 'is-favorite' : ''}" data-favorite="${j.id}" aria-pressed="${fav}" aria-label="${fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}: ${esc(j.titulo)}" title="${fav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">${icon('heart')}</button>
          ${j.imagem ? `<button class="card-download" type="button" data-open="${j.id}" aria-label="Ampliar jornada: ${esc(j.titulo)}" title="Ampliar jornada">${icon('eye')}</button><a class="card-download" title="Baixar jornada" aria-label="Baixar a jornada: ${esc(j.titulo)}" href="${esc(j.imagem)}" data-record-download="${j.id}" download>${icon('download')}</a>` : ''}
        </div>
      </div></article>`;
}
const cardReveal = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting) continue;
    cardReveal.unobserve(target);
    if (!target.isConnected || reduceMotion.matches) continue;
    target.classList.add('card-arriving');
  }
}, { threshold: .12 });

function render() {
  const grid = $('journey-grid');
  const previousCards = new Map(
    [...grid.children].map(element => [element.dataset.journeyId, element.getBoundingClientRect()])
  );
  state.visible = getVisible();
  if ($('catalog-search').value !== state.query) $('catalog-search').value = state.query;
  renderProgress();
  buildCategories();
  cardReveal.disconnect();
  grid.innerHTML = state.visible.map(card).join('');
  grid.hidden = state.visible.length === 0;
  if (!reduceMotion.matches) {
    for (const [index, element] of [...grid.children].entries()) {
      const previous = previousCards.get(element.dataset.journeyId);
      const current = element.getBoundingClientRect();
      if (!previous || previous.top >= innerHeight || previous.bottom <= 0) {
        element.style.setProperty('--card-delay', (index % 3) * 85 + 'ms');
        cardReveal.observe(element);
        continue;
      }
      const x = previous.left - current.left;
      const y = previous.top - current.top;
      if (Math.hypot(x, y) < 2 || Math.abs(y) > innerHeight) continue;
      element.animate([
        { transform: `translate(${x}px, ${y}px)` },
        { transform: 'translate(0, 0)' },
      ], { duration: 520, easing: 'cubic-bezier(.2,.75,.25,1)' });
    }
  }
  $('empty-state').hidden=state.visible.length!==0;
  $('result-count').textContent=state.visible.length;
  $('result-unit').textContent=state.visible.length===1?'jornada':'jornadas';
  const hasQuery=!!state.query.trim();
  $('active-query').hidden=!hasQuery;
  if(hasQuery)$('active-query').innerHTML=`Mostrando resultados para <strong>“${esc(state.query)}”</strong> <button id="clear-query" type="button">Limpar busca</button>`;
}
function changeCategory(category, container) {
  state.category=category;
  render();
  container.querySelector(`[data-category="${category}"]`)?.focus();
}
function clearFilters(){state.category='todas';state.need='';$('need-select').value='';state.query='';$('hero-search').value='';render();}
function toast(message){const t=$('toast');t.textContent=message;t.hidden=false;clearTimeout(toast._timer);toast._timer=setTimeout(()=>t.hidden=true,2500);}
function toggleFavorite(id) {
  if(favorites.has(id)){favorites.delete(id);toast('Removido dos favoritos');}else{favorites.add(id);toast('Adicionado aos favoritos');}
  try{localStorage.setItem('jornadas-favoritos',JSON.stringify([...favorites]));}catch(e){}
  render();
}
function openViewer(id) {
  const j=JORNADAS.find(x=>x.id===id);if(!j?.imagem)return;
  previousFocus=document.activeElement;
  state.current=id;state.zoom=1;
  const v=$('viewer');v.hidden=false;document.body.classList.add('modal-open');
  updateViewer();$('viewer-close').focus();
}
function updateViewer(){
  const j=JORNADAS.find(x=>x.id===state.current); if(!j?.imagem)return;
  $('viewer-title').textContent=j.titulo;
  $('viewer-category').textContent=categoryFor(j.categoria).nome;
  $('viewer-description').textContent=j.descricao;
  $('viewer-image').src=j.imagem;
  $('viewer-image').alt=`Jornada ilustrada completa: ${j.titulo}`;
  $('viewer-download').href=j.imagem;
  $('viewer-download').download=`${j.id}.png`;
  $('viewer-open').href=j.imagem;
  const currentIndex=state.visible.filter(item=>item.imagem).findIndex(x=>x.id===j.id);
  $('viewer-position').textContent=`${currentIndex+1} de ${state.visible.filter(item=>item.imagem).length}`;
  $('viewer-prev').disabled=state.visible.filter(item=>item.imagem).length<2;
  $('viewer-next').disabled=state.visible.filter(item=>item.imagem).length<2;
  $('viewer-image-wrap').scrollTo(0,0);
  setZoom(1);
}
function closeViewer(){
  $('viewer').hidden=true;document.body.classList.remove('modal-open');state.current=null;
  if(previousFocus&&previousFocus.isConnected)previousFocus.focus();
}
function moveViewer(dir) {
  const images = state.visible.filter(item => item.imagem);
  const index = images.findIndex(item => item.id === state.current);
  if (index < 0 || images.length < 2) return;
  state.current = images[(index + dir + images.length) % images.length].id;
  updateViewer();
}
function setZoom(value){state.zoom=Math.min(2.5,Math.max(.7,Math.round(value*10)/10));$('viewer-image').style.width=(state.zoom*100)+'%';$('zoom-level').textContent=Math.round(state.zoom*100)+'%';}

let featuredJourneys = [];
let featuredIndex = 0;

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const spotlight = $('spotlight');
const spotlightImageLink = $('spotlight-image-link');

function animateSpotlight(direction) {
  if (reduceMotion.matches) return;
  for (const element of [spotlightImageLink, $('spotlight-heading')]) {
    element.getAnimations().forEach(animation => animation.cancel());
    element.animate([
      { transform: `translateX(${direction * 38}px) scale(.95)` },
      { transform: `translateX(${direction * -3}px) scale(1.01)`, offset: .76 },
      { transform: 'translateX(0) scale(1)' },
    ], { duration: 560, easing: 'cubic-bezier(.18,.82,.28,1)' });
  }
}

function updateSpotlight() {
  const item = featuredJourneys[featuredIndex];
  $('spotlight-prev').disabled = featuredJourneys.length < 2;
  $('spotlight-next').disabled = featuredJourneys.length < 2;
  if (!item) {
    spotlight.style.setProperty('--slide-progress', '0%');
    $('spotlight-image-link').hidden = true;
    $('spotlight-link').hidden = true;
    $('spotlight-heading').textContent = 'Explore o catálogo';
    return;
  }
  spotlight.style.setProperty('--slide-progress', ((featuredIndex + 1) / featuredJourneys.length * 100) + '%');
  $('spotlight-image-link').hidden = false;
  $('spotlight-link').hidden = false;
  const path = '/jornadas/' + item.id;
  $('spotlight-image-link').href = path;
  $('spotlight-link').href = path;
  $('spotlight-heading').textContent = item.titulo;
  $('spotlight-image').src = item.miniatura;
  $('spotlight-image').alt = 'Jornada visual: ' + item.titulo;
  $('spotlight-selectors').querySelectorAll('button').forEach((button, index) => {
    button.setAttribute('aria-pressed', String(index === featuredIndex));
  });
}

function moveSpotlight(direction) {
  if (featuredJourneys.length < 2) return;
  featuredIndex = (featuredIndex + direction + featuredJourneys.length) % featuredJourneys.length;
  updateSpotlight();
  animateSpotlight(direction);
}

$('spotlight-prev').addEventListener('click', () => moveSpotlight(-1));
$('spotlight-next').addEventListener('click', () => moveSpotlight(1));
spotlight.addEventListener('keydown', event => {
  if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || featuredJourneys.length < 2) return;
  event.preventDefault();
  moveSpotlight(event.key === 'ArrowRight' ? 1 : -1);
});

let touchStart;
let swipeTime = -Infinity;
spotlightImageLink.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch') touchStart = { x: event.clientX, y: event.clientY, id: event.pointerId };
});
spotlightImageLink.addEventListener('pointercancel', () => { touchStart = undefined; });
spotlightImageLink.addEventListener('pointerup', event => {
  if (touchStart?.id !== event.pointerId) return;
  const dx = event.clientX - touchStart.x;
  const dy = event.clientY - touchStart.y;
  touchStart = undefined;
  if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.4 && featuredJourneys.length > 1) {
    swipeTime = performance.now();
    moveSpotlight(dx < 0 ? 1 : -1);
  }
});
spotlightImageLink.addEventListener('click', event => {
  if (event.detail && performance.now() - swipeTime < 450) event.preventDefault();
});

const artwork = document.querySelector('.hero-artwork');
artwork.addEventListener('pointermove', event => {
  if (event.pointerType !== 'mouse' || reduceMotion.matches) return;
  const bounds = artwork.getBoundingClientRect();
  artwork.style.setProperty('--art-x', ((event.clientX - bounds.left) / bounds.width - .5) * 23 + 'px');
  artwork.style.setProperty('--art-y', ((event.clientY - bounds.top) / bounds.height - .5) * 18 + 'px');
});
artwork.addEventListener('pointerleave', () => {
  artwork.style.removeProperty('--art-x');
  artwork.style.removeProperty('--art-y');
});

const heroRoute = $('hero-route');
$('replay-hero-route').addEventListener('click', () => {
  if (reduceMotion.matches) return;
  heroRoute.classList.remove('route-playing');
  void heroRoute.offsetWidth;
  heroRoute.classList.add('route-playing');
});

putIcons();
const catalogStatus = $('catalog-status');
async function loadCatalog() {
  try {
    const response = await fetch('/api/catalogo');
    if (!response.ok) throw new Error('Catálogo indisponível');
    const result = await response.json();
    JORNADAS = result.jornadas;
    catalogStatus.textContent = '';
  } catch {
    JORNADAS = [];
    catalogStatus.textContent = 'Não foi possível carregar as jornadas. Recarregue a página para tentar novamente.';
  }
  featuredJourneys = ['agendar-servicos-ago', 'consultar-contracheque', 'consultar-processo-sei', 'periodo-aquisitivo-ferias']
    .map(id => JORNADAS.find(item => item.id === id))
    .filter(item => item?.miniatura);
  $('spotlight-selectors').replaceChildren(...featuredJourneys.map((item, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = String(index + 1);
    button.setAttribute('aria-label', 'Destacar: ' + item.titulo + ' · ' + (index + 1));
    button.addEventListener('click', () => {
      if (featuredIndex === index) return;
      const direction = Math.sign(index - featuredIndex);
      featuredIndex = index;
      updateSpotlight();
      animateSpotlight(direction);
    });
    return button;
  }));
  updateSpotlight();
  $('mapped-count').textContent = JORNADAS.length;
  $('category-total').textContent = new Set(JORNADAS.map(item => item.categoria)).size;
  render();
  updateSuggestions();
}
loadCatalog();
JORNADAS = [];
render();
for (const search of [$('hero-search'), $('catalog-search')]) {
  search.addEventListener('input', event => {
    state.query = event.currentTarget.value;
    $('hero-search').value = state.query;
    render();
    updateSuggestions();
  });
}
$('sort-select').addEventListener('change',e=>{state.sort=e.target.value;render();});
$('category-chips').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)changeCategory(b.dataset.category, e.currentTarget);});
$('journey-grid').addEventListener('click', event => {
  const favorite = event.target.closest('[data-favorite]');
  if (favorite) {
    const id = favorite.dataset.favorite;
    toggleFavorite(id);
    const updated = document.querySelector(`[data-favorite="${id}"]`);
    updated?.focus();
    if (updated && !reduceMotion.matches) {
      updated.querySelector('svg')?.animate([
        { transform: 'scale(.75)' },
        { transform: 'scale(1.32) rotate(-10deg)', offset: .42 },
        { transform: 'scale(1) rotate(0deg)' },
      ], { duration: 510, easing: 'cubic-bezier(.18,.8,.3,1)' });
    }
    return;
  }
  const open = event.target.closest('[data-open]');
  if (open) openViewer(open.dataset.open);
});
document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{state.query=b.dataset.query;$('hero-search').value=state.query;state.category='todas';render();$('jornadas').scrollIntoView({behavior:'smooth'});}));
$('clear-empty').addEventListener('click',()=>clearFilters());
$('active-query').addEventListener('click',e=>{if(e.target.closest('#clear-query')){state.query='';$('hero-search').value='';render();}});
$('viewer-close').addEventListener('click',closeViewer);
$('viewer').addEventListener('click',e=>{if(e.target.closest('[data-close]'))closeViewer();});
$('viewer-prev').addEventListener('click',()=>moveViewer(-1));
$('viewer-next').addEventListener('click',()=>moveViewer(1));
$('zoom-in').addEventListener('click',()=>setZoom(state.zoom+.2));
$('zoom-out').addEventListener('click',()=>setZoom(state.zoom-.2));
document.addEventListener('keydown',e=>{
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(state.current)closeViewer();$('hero-search').focus();return;}
 if(!state.current)return;
 if(e.key==='Escape'){e.preventDefault();closeViewer();}
 if(e.key==='ArrowLeft'){e.preventDefault();moveViewer(-1);}
 if(e.key==='ArrowRight'){e.preventDefault();moveViewer(1);}
 // Impede que a tabulação escape do visualizador aberto.
 if(e.key==='Tab'){
  const focusables=[...document.querySelector('.viewer-dialog')?.querySelectorAll('a[href],button:not([disabled])')||[]].filter(el=>el.getClientRects().length);
  if(!focusables.length)return;
  const first=focusables[0],last=focusables[focusables.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
 }
});

const historyKey = 'jornadas-buscas';
function historyEntries() {
  try {
    const entries = JSON.parse(localStorage.getItem(historyKey) || '[]');
    return Array.isArray(entries) ? entries.filter(item => typeof item === 'string') : [];
  } catch { return []; }
}
function updateSuggestions() {
  const suggestions = state.query.trim()
    ? state.visible.slice(0, 5).map(journey => journey.titulo)
    : historyEntries();
  $('search-suggestions').replaceChildren(...suggestions.map(label => new Option(label)));
}
function submitSearch(event) {
  if (event.key !== 'Enter') return;
  event.preventDefault();
  const query = state.query.trim().slice(0, 100);
  if (query) {
    try {
      localStorage.setItem(historyKey, JSON.stringify([query, ...historyEntries().filter(value => value !== query)].slice(0, 5)));
    } catch {}
  }
  if (query) sendEvent(state.visible.length ? 'busca' : 'busca_sem_resultados');
  $('jornadas').focus();
}
for (const search of [$('hero-search'), $('catalog-search')]) {
  search.setAttribute('list', 'search-suggestions');
  search.addEventListener('keydown', submitSearch);
}
$('clear-history').addEventListener('click', () => {
  try { localStorage.removeItem(historyKey); } catch {}
  updateSuggestions();
  $('toast').hidden = false;
  toast('Histórico de busca limpo');
});
$('need-select').addEventListener('change', event => {
  state.need = event.target.value;
  render();
});
for (const [id, need] of Object.entries(CatalogSearch.needs)) {
  $('need-select').add(new Option(need.label, id));
}
updateSuggestions();

function sendEvent(event, slug) {
  fetch('/api/eventos', { method:'POST', body:JSON.stringify({event,slug}), keepalive:true }).catch(() => {});
}
$('journey-grid').addEventListener('click', event => {
  const link = event.target.closest('[data-record-download]');
  if (link) sendEvent('download', link.dataset.recordDownload);
});
$('viewer-download').addEventListener('click', () => {
  if (state.current) sendEvent('download', state.current);
});

function renderProgress() {
  const complete = (read, prefix, start, count) => count > 0 &&
    Array.from({ length: count }, (_, index) => prefix + '-' + (start + index)).every(id => read.includes(id));
  const total = JORNADAS.filter(journey => {
    try {
      const read = JSON.parse(localStorage.getItem('jornadas-leitura-' + journey.id) || '[]');
      if (!Array.isArray(read)) return false;
      return complete(read, 'principal', 1, journey.etapasPrincipais)
        || (complete(read, 'principal', 1, 2) && complete(read, 'alternativo', 3, journey.etapasAlternativas));
    } catch { return false; }
  }).length;
  $('reading-meter-fill').style.width = (JORNADAS.length ? total / JORNADAS.length * 100 : 0) + '%';
  $('progress-count').textContent = total + (total === 1 ? ' jornada lida' : ' jornadas lidas');
  document.querySelectorAll('#milestones [data-goal]').forEach(goal => {
    const unlocked = total >= Number(goal.dataset.goal);
    goal.dataset.unlocked = unlocked;
    goal.querySelector('span').textContent = unlocked ? 'Conquista desbloqueada' : 'Leia ' + goal.dataset.goal + (goal.dataset.goal === '1' ? ' jornada' : ' jornadas');
  });
}
window.addEventListener('storage', renderProgress);
window.addEventListener('pageshow', renderProgress);
$('journey-grid').addEventListener('click', event => {
  const link = event.target.closest('[data-record-service]');
  if (link) sendEvent('link_oficial', link.dataset.recordService);
});

function openProgressFromHash() {
  if (location.hash === '#meu-progresso') $('meu-progresso').open = true;
}
openProgressFromHash();
window.addEventListener('hashchange', openProgressFromHash);
