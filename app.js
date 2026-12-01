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
const JORNADAS = [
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
function countCategory(id) {return id==='todas'?JORNADAS.length:id==='favoritos'?favorites.size:JORNADAS.filter(j=>j.categoria===id).length;}
function buildCategories() {
  $('sidebar-categories').innerHTML=CATEGORIAS.map(c=>`<button type="button" class="sidebar-category ${c.id===state.category?'selected':''}" data-category="${c.id}" aria-pressed="${c.id===state.category}"><span class="cat-icon">${icon(c.icone)}</span><span class="cat-name">${esc(c.nome)}</span><span class="cat-count">${countCategory(c.id)}</span></button>`).join('')+`<button type="button" class="sidebar-category ${state.category==='favoritos'?'selected':''}" data-category="favoritos" aria-pressed="${state.category==='favoritos'}"><span class="cat-icon">${icon('heart')}</span><span class="cat-name">Meus favoritos</span><span class="cat-count">${favorites.size}</span></button>`;
  $('category-chips').innerHTML=CATEGORIAS.map(c=>`<button type="button" class="category-chip ${c.id===state.category?'selected':''}" data-category="${c.id}" aria-pressed="${c.id===state.category}">${esc(c.curto)}</button>`).join('')+`<button type="button" class="category-chip ${state.category==='favoritos'?'selected':''}" data-category="favoritos" aria-pressed="${state.category==='favoritos'}">${icon('heart')} Favoritos</button>`;
}
function getVisible() {
  const term=normalized(state.query);
  let arr=JORNADAS.filter(j=>(state.category==='todas'||(state.category==='favoritos'&&favorites.has(j.id))||j.categoria===state.category)&&(!term||normalized([j.titulo,j.descricao,categoryFor(j.categoria).nome,...j.tags].join(' ')).includes(term)));
  if(state.sort==='az')arr.sort((a,b)=>a.titulo.localeCompare(b.titulo,'pt-BR'));
  else if(state.sort==='category')arr.sort((a,b)=>categoryFor(a.categoria).nome.localeCompare(categoryFor(b.categoria).nome,'pt-BR')||a.titulo.localeCompare(b.titulo,'pt-BR'));
  else arr.sort((a,b)=>a.destaque-b.destaque);
  return arr;
}
function card(j) {
  const cat=categoryFor(j.categoria); const fav=favorites.has(j.id);
  return `<article class="journey-card">
      <div class="card-visual"><img src="${j.miniatura}" loading="lazy" alt="Prévia da jornada: ${esc(j.titulo)}" />
        <button type="button" class="card-fav ${fav?'is-favorite':''}" data-favorite="${j.id}" aria-label="${fav?'Remover dos favoritos':'Adicionar aos favoritos'}: ${esc(j.titulo)}" title="${fav?'Remover dos favoritos':'Adicionar aos favoritos'}">${icon('heart')}</button></div>
      <div class="card-content"><div class="card-meta"><span>${esc(cat.nome)}</span><span class="meta-dot"></span><span class="step-meta">${j.passos} etapas</span></div>
      <h3>${esc(j.titulo)}</h3><p>${esc(j.descricao)}</p>
      <div class="card-actions"><button type="button" class="card-open" data-open="${j.id}">Visualizar jornada ${icon('arrow-right')}</button><a class="card-download" title="Baixar: ${esc(j.titulo)}" aria-label="Baixar a jornada: ${esc(j.titulo)}" href="${j.imagem}" download="${j.id}.png">${icon('download')}</a></div>
      </div></article>`;
}
function render() {
  state.visible=getVisible();
  buildCategories();
  $('journey-grid').innerHTML=state.visible.map(card).join('');
  $('journey-grid').hidden=state.visible.length===0;
  $('empty-state').hidden=state.visible.length!==0;
  $('result-count').textContent=state.visible.length;
  $('result-unit').textContent=state.visible.length===1?'jornada':'jornadas';
  const hasQuery=!!state.query.trim();
  $('active-query').hidden=!hasQuery;
  if(hasQuery)$('active-query').innerHTML=`Mostrando resultados para <strong>“${esc(state.query)}”</strong> <button id="clear-query" type="button">Limpar busca</button>`;
}
function changeCategory(category) {state.category=category;render();}
function clearFilters(){state.category='todas';state.query='';$('hero-search').value='';render();}
function toast(message){const t=$('toast');t.textContent=message;t.hidden=false;clearTimeout(toast._timer);toast._timer=setTimeout(()=>t.hidden=true,2500);}
function toggleFavorite(id) {
  if(favorites.has(id)){favorites.delete(id);toast('Removido dos favoritos');}else{favorites.add(id);toast('Adicionado aos favoritos');}
  try{localStorage.setItem('jornadas-favoritos',JSON.stringify([...favorites]));}catch(e){}
  render();
}
function openViewer(id) {
  const j=JORNADAS.find(x=>x.id===id);if(!j)return;
  previousFocus=document.activeElement;
  state.current=id;state.zoom=1;
  const v=$('viewer');v.hidden=false;document.body.classList.add('modal-open');
  updateViewer();$('viewer-close').focus();
}
function updateViewer(){
  const j=JORNADAS.find(x=>x.id===state.current); if(!j)return;
  $('viewer-title').textContent=j.titulo;
  $('viewer-category').textContent=categoryFor(j.categoria).nome;
  $('viewer-description').textContent=j.descricao;
  $('viewer-image').src=j.imagem;
  $('viewer-image').alt=`Jornada ilustrada completa: ${j.titulo}`;
  $('viewer-download').href=j.imagem;
  $('viewer-download').download=`${j.id}.png`;
  $('viewer-open').href=j.imagem;
  const currentIndex=state.visible.findIndex(x=>x.id===j.id);
  $('viewer-position').textContent=`${currentIndex+1} de ${state.visible.length}`;
  $('viewer-prev').disabled=state.visible.length<2;
  $('viewer-next').disabled=state.visible.length<2;
  $('viewer-image-wrap').scrollTo(0,0);
  setZoom(1);
}
function closeViewer(){
  $('viewer').hidden=true;document.body.classList.remove('modal-open');state.current=null;
  if(previousFocus&&previousFocus.isConnected)previousFocus.focus();
}
function moveViewer(dir){const i=state.visible.findIndex(x=>x.id===state.current);if(i===-1||state.visible.length<2)return;state.current=state.visible[(i+dir+state.visible.length)%state.visible.length].id;updateViewer();}
function setZoom(value){state.zoom=Math.min(2.5,Math.max(.7,Math.round(value*10)/10));$('viewer-image').style.width=(state.zoom*100)+'%';$('zoom-level').textContent=Math.round(state.zoom*100)+'%';}

putIcons();
$('total-count').textContent=JORNADAS.length;
$('category-count').textContent=CATEGORIAS.length-1;
render();
$('hero-search').addEventListener('input',e=>{state.query=e.target.value;render();});
$('sort-select').addEventListener('change',e=>{state.sort=e.target.value;render();});
$('category-chips').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)changeCategory(b.dataset.category);});
$('sidebar-categories').addEventListener('click',e=>{const b=e.target.closest('[data-category]');if(b)changeCategory(b.dataset.category);});
$('journey-grid').addEventListener('click',e=>{const fav=e.target.closest('[data-favorite]');if(fav){toggleFavorite(fav.dataset.favorite);return;}const open=e.target.closest('[data-open]');if(open)openViewer(open.dataset.open);});
document.querySelectorAll('[data-query]').forEach(b=>b.addEventListener('click',()=>{state.query=b.dataset.query;$('hero-search').value=state.query;state.category='todas';render();$('jornadas').scrollIntoView({behavior:'smooth'});}));
$('clear-sidebar').addEventListener('click',()=>clearFilters());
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
