const links=p=>`${p.link?`<a class="link-btn primary" href="${p.link}" rel="noopener noreferrer" target="_blank">${p.linkLabel||"Ver proyecto"}</a>`:''}`;
const features=p=>`<ul class="features">${p.features.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const tech=p=>`<div class="tech">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div>`;
const systemShots=[
  {id:"host-menu",src:"assets/systems/host-menu-catalog.jpg",caption:"Menú digital · catálogo y carrito",brand:"HOST Posadas",note:"Captura real · catálogo y formulario de pedido"},
  {id:"publicas",src:"assets/systems/publicas-search.jpg",caption:"Portal de públicas · búsqueda de prueba",brand:"Club del Funk + Fraternidad Club",note:"Captura real · búsqueda de prueba sin perfiles personales"}
];
const caseCapture=p=>{const i=systemShots.findIndex(s=>s.id===p.id);if(i<0)return '';const s=systemShots[i];return `<button class="case-capture" type="button" data-gallery="systems" data-index="${i}" aria-label="Ampliar captura de ${p.title}"><img src="${s.src}" loading="lazy" decoding="async" alt="${s.caption}"></button><p class="system-preview-note">${s.note}</p>`};
const demoData={
 "host-admin":{title:"HOST · Administrador del menú",area:"Catálogo",nav:["Productos","Categorías","Clientes","Promociones"],metrics:[["24","Productos"],["6","Categorías"],["3","Promociones"]],columns:["Producto de ejemplo","Estado"],rows:[["Producto demo 01","Activo"],["Producto demo 02","Activo"],["Producto demo 03","Oculto"]]},
 "host-games-admin":{title:"HOST · Gestión de juegos",area:"Campañas",nav:["Raspá y Ganá","Ruleta","Adviento","Canjes"],metrics:[["12","Pendientes"],["8","Entregados"],["2","Vencidos"]],columns:["Campaña","Control"],rows:[["Raspá y Ganá","Premios"],["Ruleta HOST","Participación"],["Navidad HOST","Calendario"]]},
 "atenea-transferencias":{title:"ATENEA · Transferencias",area:"Conciliación",nav:["Dashboard","Nueva transferencia","Carga de datos","Control"],metrics:[["24","Transferencias"],["18","Conciliadas"],["4","Pendientes"],["2","Sin match"]],columns:["Movimiento de ejemplo","Estado"],rows:[["Movimiento demo 01","Conciliado"],["Movimiento demo 02","Pendiente"],["Movimiento demo 03","Sin match"]]}
};
function panelDemo(id){const o=demoData[id];if(!o)return '';return `<div class="mock-shell" role="img" aria-label="Representación ilustrativa de ${o.title}, con datos ficticios"><div class="mock-top"><strong>${o.title}</strong><small>DEMO</small></div><div class="mock-nav">${o.nav.map((s,i)=>`<span class="${i===0?'selected':''}">${s}</span>`).join('')}</div><div class="mock-content"><p class="mock-area">${o.area}</p><div class="mock-kpis" style="--kpis:${o.metrics.length}">${o.metrics.map(([v,l])=>`<div><strong>${v}</strong><small>${l}</small></div>`).join('')}</div><div class="mock-table"><div class="mock-row mock-table-head"><span>${o.columns[0]}</span><span>${o.columns[1]}</span></div>${o.rows.map(([v,s],i)=>`<div class="mock-row"><span>${v}</span><span class="mock-status mock-status-${i}">${s}</span></div>`).join('')}</div></div></div><p class="system-preview-note">Vista ilustrativa · datos ficticios</p>`;}
function caseBody(p){return `<div class="case-brand">${p.brand} · ${p.kind}</div><h3>${p.title}</h3><p class="summary">${p.summary}</p>${features(p)}${tech(p)}<div class="case-links">${links(p)}</div>`}
function renderCase(p,featured=false){const body=caseBody(p);if(!featured)return `<article class="system-card" id="${p.id}">${body}</article>`;const transfer=p.id==='atenea-transferencias';return `<article class="featured system-spotlight" id="${p.id}"><div class="featured-top system-feature-visual ${transfer?'transfer-visual':'publicas'}"><div class="visual-heading"><strong>${transfer?'ATENEA':'PÚBLICAS CDF'}</strong><span>${transfer?'Sistema interno':'Directorio web'}</span></div>${transfer?panelDemo(p.id):caseCapture(p)}</div><div class="case-body">${body}${transfer?'<p class="access-note">Sistema de uso interno · acceso no publicado</p>':''}</div></article>`;}
const hostCases = {
  "host-menu": {label:"Experiencia para clientes",className:"customer"},
  "host-admin": {label:"Gestión comercial",className:"menu-admin"},
  "host-games-admin": {label:"Gestión de campañas",className:"game-admin"}
};
function renderHost(p){
 const config=hostCases[p.id];
 return `<article class="host-case ${config.className}" id="${p.id}">
  <div class="host-case-visual"><div class="host-visual-title"><span class="host-logotype">HOST<span>.</span></span><span>${config.label}</span></div>
  ${p.id==='host-menu'?caseCapture(p):panelDemo(p.id)}</div>
  <div class="case-body"><div class="case-brand">${p.kind}</div><h3>${p.title}</h3><p class="summary">${p.summary}</p>${features(p)}${tech(p)}<div class="case-links">${links(p)}</div>${p.private?'<p class="access-note">Acceso privado · requiere las credenciales de HOST</p>':'<p class="access-note">Sitio público · experiencia real del cliente</p>'}</div>
 </article>`;
}
document.getElementById('host-projects').innerHTML=portfolio.systems.filter(p=>hostCases[p.id]).map(renderHost).join('');
const spotlightIds=['publicas','atenea-transferencias'];
document.getElementById('featured').innerHTML=spotlightIds.map(id=>portfolio.systems.find(p=>p.id===id)).filter(Boolean).map(p=>renderCase(p,true)).join('');
document.getElementById('other-systems').innerHTML=portfolio.systems.filter(p=>!hostCases[p.id]&&!spotlightIds.includes(p.id)).map(p=>renderCase(p)).join('');
const games={host:portfolio.host_games,atenea:portfolio.atenea_games,other:portfolio.other_games};let gameType='all';const allGames=Object.values(games).flat();
function renderGames(){const arr=gameType==='all'?Object.entries(games):[[gameType,games[gameType]]];document.getElementById('games').innerHTML=arr.flatMap(([group,items])=>items.map(p=>`<article class="game ${group}"><button type="button" class="game-preview ${p.previewKind==='Arte de campaña'?'campaign-preview':''}" data-gallery="games" data-index="${allGames.indexOf(p)}" aria-label="Ampliar vista previa de ${p.title}"><img src="${p.preview}" alt="${p.title} · ${p.brand}" loading="lazy" decoding="async">${p.previewKind?`<span class="preview-kind">${p.previewKind}</span>`:''}</button><div class="game-top"><span>${p.brand}</span>${p.private?'<span>Proyecto privado</span>':''}</div><h3>${p.title}</h3><p>${p.summary}</p><div class="case-links">${links(p)}</div></article>`)).join('');}
document.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{gameType=b.dataset.game;document.querySelectorAll('[data-game]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});renderGames()}));renderGames();
let galleries={systems:systemShots,games:allGames.map(p=>({src:p.preview,caption:p.title+(p.previewKind?' · '+p.previewKind:''),brand:p.brand}))};
function art(p,i,group){return `<button class="flyer-thumb" type="button" data-gallery="${group}" data-index="${i}" aria-label="Ampliar ${p.caption}" title="${p.caption}"><div class="image-wrap"><img src="${p.src}" loading="lazy" decoding="async" alt="${p.caption}"></div></button>`}
galleries.flyers=portfolio.flyers.flatMap(g=>g.images.map(im=>({...im,brand:g.brand})));
let flyerIndex=0;
document.getElementById('flyer-grid').innerHTML=portfolio.flyers.map(g=>`<article class="flyer-group"><h3>${g.brand}</h3><div class="flyer-thumbs">${g.images.map(im=>art(im,flyerIndex++,'flyers')).join('')}</div></article>`).join('');
const dialog=document.getElementById('gallery-dialog');let currentGallery='flyers',currentIndex=0;
function image(){const arr=galleries[currentGallery],im=arr[currentIndex];const el=document.getElementById('large');el.src=im.src;el.alt=im.caption;document.getElementById('large-caption').textContent=im.caption+' · '+im.brand+' ('+(currentIndex+1)+'/'+arr.length+')'}function advance(n){currentIndex=(currentIndex+n+galleries[currentGallery].length)%galleries[currentGallery].length;image()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-gallery]');if(a){currentGallery=a.dataset.gallery;currentIndex=Number(a.dataset.index);image();dialog.showModal()}});document.querySelector('.close').onclick=()=>dialog.close();document.querySelector('.prev').onclick=()=>advance(-1);document.querySelector('.next').onclick=()=>advance(1);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});document.addEventListener('keydown',e=>{if(dialog.open&&e.key==='ArrowLeft')advance(-1);if(dialog.open&&e.key==='ArrowRight')advance(1)});
const menu=document.querySelector('.mobile-menu'),nav=document.querySelector('header nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'Cerrar':'Menú'};nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menú'}});
