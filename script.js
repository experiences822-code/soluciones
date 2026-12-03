const entryScreen=document.getElementById('entry-screen');
const siteShell=document.getElementById('site-shell');
const enterSite=document.getElementById('enter-site');
enterSite.addEventListener('click',()=>{
 entryScreen.classList.add('entry-leave');
 siteShell.removeAttribute('inert');siteShell.classList.add('site-visible');
 document.body.classList.add('site-entered');
 window.setTimeout(()=>{entryScreen.hidden=true;document.getElementById('inicio').scrollIntoView({behavior:'smooth'});},850);
});
const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');
toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',open?'true':'false');toggle.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.textContent='☰'}));
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.project-card').forEach(card=>{card.hidden=!(f==='todos'||card.dataset.category===f)})}));
const lightbox=document.getElementById('lightbox');document.querySelectorAll('.project-image').forEach(btn=>btn.addEventListener('click',()=>{lightbox.querySelector('img').src=btn.dataset.image;lightbox.querySelector('img').alt=btn.dataset.title;lightbox.querySelector('p').textContent=btn.dataset.title;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false')}));
function closeLightbox(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true')}lightbox.querySelector('.lightbox-close').addEventListener('click',closeLightbox);lightbox.addEventListener('click',e=>{if(e.target===lightbox)closeLightbox()});document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox()});

document.getElementById('year').textContent=new Date().getFullYear();
// ADAPTA.TRONIC: editable starter rates, illustrative only (COP)
(()=>{
 const form=document.getElementById('tron-form'); if(!form)return;
 const $=id=>document.getElementById(id);
 const rates={
  stand:{name:'Stand / punto de venta',base:650000,area:1250000},
  reception:{name:'Recepción / mostrador',base:420000,area:1050000},
  furniture:{name:'Mobiliario comercial',base:220000,area:720000},
  kitchen:{name:'Cocina / mobiliario residencial',base:550000,area:1450000},
  remodel:{name:'Remodelación / adecuación',base:380000,area:980000},
  finish:{name:'Acabados / revestimientos',base:150000,area:420000}
 };
 let latest=null;
 const money=n=>new Intl.NumberFormat('es-CO',{style:'currency',currency:'COP',maximumFractionDigits:0}).format(n);
 function calculate(){
  const type=$('tron-type').value, w=Number($('tron-width').value), h=Number($('tron-height').value), d=Number($('tron-depth').value), qty=Math.max(1,Number($('tron-quantity').value)||1);
  if(![w,h,d].every(n=>Number.isFinite(n)&&n>0)){ $('tron-range').textContent='Revisa las medidas'; return null; }
  const area=(w/100)*(h/100)+(w/100)*(d/100)*.65+(h/100)*(d/100)*.35;
  const rate=rates[type], material=Number($('tron-material').value), finish=Number($('tron-finish').value);
  const base=(rate.base+area*rate.area)*material*finish;
  const lighting=$('tron-light').checked?Math.max(180000,area*185000):0;
  const installation=$('tron-install').checked?base*.12:0;
  const subtotal=(base+lighting+installation)*qty;
  const low=Math.round(subtotal*.88/10000)*10000, high=Math.round(subtotal*1.18/10000)*10000;
  latest={type:rate.name,w,h,d,qty,area,material,finish,lighting,installation,low,high};
  $('tron-range').textContent=money(low)+' – '+money(high);
  $('tron-explanation').textContent=`Estimación para ${qty} unidad(es) de ${rate.name.toLowerCase()}, con un área de cálculo aproximada de ${area.toFixed(2)} m².`;
  $('tron-breakdown').innerHTML=`<div><span>Fabricación y estructura</span><strong>${money(base*qty)}</strong></div><div><span>Iluminación</span><strong>${money(lighting*qty)}</strong></div><div><span>Instalación y montaje</span><strong>${money(installation*qty)}</strong></div><div><span>Rango de variación aplicado</span><strong>−12% / +18%</strong></div>`;
  return latest;
 }
 form.addEventListener('submit',e=>{e.preventDefault();calculate()});
 form.querySelectorAll('input,select').forEach(el=>el.addEventListener('change',calculate));
 $('tron-whatsapp').addEventListener('click',()=>{
  const q=latest||calculate(); if(!q)return;
  const material=$('tron-material').selectedOptions[0].text, finish=$('tron-finish').selectedOptions[0].text;
  const msg=`Hola, ADAPTA SOLUCIONES. Quiero revisar esta simulación de ADAPTA.TRONIC:%0A%0AProyecto: ${encodeURIComponent(q.type)}%0AMedidas: ${q.w} x ${q.h} x ${q.d} cm%0AMaterial: ${encodeURIComponent(material)}%0AAcabado: ${encodeURIComponent(finish)}%0ACantidad: ${q.qty}%0AIluminación: ${q.lighting?'Sí':'No'}%0AInstalación: ${q.installation?'Sí':'No'}%0ARango preliminar: ${encodeURIComponent(money(q.low)+' a '+money(q.high))}%0A%0AEntiendo que es una estimación y solicito una cotización formal.`;
  window.open('https://wa.me/573132944212?text='+msg,'_blank','noopener');
 });
 calculate();
})();
