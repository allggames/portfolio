const links=p=>`${p.link?`<a class="link-btn primary" href="${p.link}" rel="noopener noreferrer" target="_blank">${p.linkLabel||"Ver proyecto"}</a>`:''}`;
const features=p=>`<ul class="features">${p.features.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const tech=p=>`<div class="tech">${p.stack.map(x=>`<span>${x}</span>`).join('')}</div>`;
function renderCase(p,featured=false){const body=`<div class="case-brand">${p.brand} · ${p.kind}</div><h3>${p.title}</h3><p class="summary">${p.summary}</p>${features(p)}${tech(p)}<div class="case-links">${links(p)}</div>`;if(!featured)return `<article class="system-card" id="${p.id}">${body}</article>`;const host=p.id==='host-menu';return `<article class="featured" id="${p.id}"><div class="featured-top ${host?'host':'publicas'}"><strong class="feature-logo">${host?'HOST.':'PÚBLICAS CDF'}</strong><div class="pseudo" aria-label="Esquema funcional del proyecto">${(host?['Catálogo','Carrito y pedido','Puntos y canjes']:['Perfiles','Buscador y contacto','Panel y métricas']).map(x=>`<span>${x}</span>`).join('')}</div></div><div class="case-body">${body}</div></article>`}
const hostCases = {
  "host-menu": {label:"Experiencia para clientes",className:"customer",modules:[["Catálogo","Productos y opcionales"],["Pedido","Carrito y WhatsApp"],["HOST Puntos","Recompensas y canjes"]]},
  "host-admin": {label:"Gestión comercial",className:"menu-admin",modules:[["Productos","Categorías y precios"],["Clientes","Puntos y canjes"],["Promociones","Descuentos y banners"]]},
  "host-games-admin": {label:"Gestión de campañas",className:"game-admin",modules:[["Raspá y Ganá","Códigos y premios"],["Ruleta HOST","Participaciones y control"],["Navidad HOST","Premios por día"]]}
};
function renderHost(p){
 const config=hostCases[p.id];
 return `<article class="host-case ${config.className}" id="${p.id}">
  <div class="host-case-visual"><div class="host-visual-title"><span class="host-logotype">HOST<span>.</span></span><span>${config.label}</span></div>
  <div class="host-modules" aria-label="Módulos del proyecto">${config.modules.map(([t,sub])=>`<div class="host-module"><strong>${t}</strong><small>${sub}</small></div>`).join('')}</div></div>
  <div class="case-body"><div class="case-brand">${p.kind}</div><h3>${p.title}</h3><p class="summary">${p.summary}</p>${features(p)}${tech(p)}<div class="case-links">${links(p)}</div>${p.private?'<p class="access-note">Acceso privado · requiere las credenciales de HOST</p>':'<p class="access-note">Sitio público · experiencia real del cliente</p>'}</div>
 </article>`;
}
document.getElementById('host-projects').innerHTML=portfolio.systems.filter(p=>hostCases[p.id]).map(renderHost).join('');
document.getElementById('featured').innerHTML=portfolio.systems.filter(p=>p.id==='publicas').map(p=>renderCase(p,true)).join('');
document.getElementById('other-systems').innerHTML=portfolio.systems.filter(p=>!hostCases[p.id]&&p.id!=='publicas').map(p=>renderCase(p)).join('');
const games={host:portfolio.host_games,atenea:portfolio.atenea_games,other:portfolio.other_games};let gameType='all';const allGames=Object.values(games).flat();
function renderGames(){const arr=gameType==='all'?Object.entries(games):[[gameType,games[gameType]]];document.getElementById('games').innerHTML=arr.flatMap(([group,items])=>items.map(p=>`<article class="game ${group}"><button type="button" class="game-preview ${p.previewKind==='Arte de campaña'?'campaign-preview':''}" data-gallery="games" data-index="${allGames.indexOf(p)}" aria-label="Ampliar vista previa de ${p.title}"><img src="${p.preview}" alt="${p.title} · ${p.brand}" loading="lazy" decoding="async">${p.previewKind?`<span class="preview-kind">${p.previewKind}</span>`:''}</button><div class="game-top"><span>${p.brand}</span>${p.private?'<span>Proyecto privado</span>':''}</div><h3>${p.title}</h3><p>${p.summary}</p><div class="case-links">${links(p)}</div></article>`)).join('');}
document.querySelectorAll('[data-game]').forEach(b=>b.addEventListener('click',()=>{gameType=b.dataset.game;document.querySelectorAll('[data-game]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',x===b)});renderGames()}));renderGames();
let galleries={games:allGames.map(p=>({src:p.preview,caption:p.title+(p.previewKind?' · '+p.previewKind:''),brand:p.brand}))};
function art(p,i,group){return `<button class="flyer-thumb" type="button" data-gallery="${group}" data-index="${i}" aria-label="Ampliar ${p.caption}" title="${p.caption}"><div class="image-wrap"><img src="${p.src}" loading="lazy" decoding="async" alt="${p.caption}"></div></button>`}
galleries.flyers=portfolio.flyers.flatMap(g=>g.images.map(im=>({...im,brand:g.brand})));
let flyerIndex=0;
document.getElementById('flyer-grid').innerHTML=portfolio.flyers.map(g=>`<article class="flyer-group"><h3>${g.brand}</h3><div class="flyer-thumbs">${g.images.map(im=>art(im,flyerIndex++,'flyers')).join('')}</div></article>`).join('');
const dialog=document.getElementById('gallery-dialog');let currentGallery='flyers',currentIndex=0;
function image(){const arr=galleries[currentGallery],im=arr[currentIndex];const el=document.getElementById('large');el.src=im.src;el.alt=im.caption;document.getElementById('large-caption').textContent=im.caption+' · '+im.brand+' ('+(currentIndex+1)+'/'+arr.length+')'}function advance(n){currentIndex=(currentIndex+n+galleries[currentGallery].length)%galleries[currentGallery].length;image()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-gallery]');if(a){currentGallery=a.dataset.gallery;currentIndex=Number(a.dataset.index);image();dialog.showModal()}});document.querySelector('.close').onclick=()=>dialog.close();document.querySelector('.prev').onclick=()=>advance(-1);document.querySelector('.next').onclick=()=>advance(1);dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});document.addEventListener('keydown',e=>{if(dialog.open&&e.key==='ArrowLeft')advance(-1);if(dialog.open&&e.key==='ArrowRight')advance(1)});
const menu=document.querySelector('.mobile-menu'),nav=document.querySelector('header nav');menu.onclick=()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',open);menu.textContent=open?'Cerrar':'Menú'};nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.textContent='Menú'}});
