const WA='5491139452209';
document.querySelectorAll('[data-wa]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();window.open(`https://wa.me/${WA}?text=${encodeURIComponent(b.dataset.wa)}`,'_blank');}));

const ham=document.getElementById('ham'),links=document.getElementById('links');
ham.addEventListener('click',()=>{links.classList.toggle('open');});
links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));

const HOMBRERAS=[{n:'Hombrera Nike Pro Combat',t:'M',p:75000},{n:'Hombrera Nike Pro Combat',t:'L',p:75000},{n:'Hombrera Nike Pro Combat',t:'S',p:70000},{n:'Hombrera Nike Pro Combat',t:'XL',p:78000}];
const CASCOS=[{n:'Casco Under Armour',t:'Único',p:65000},{n:'Casco Rugby Pro',t:'Único',p:60000},{n:'Casco Rugby Pro',t:'Único',p:60000},{n:'Casco Under Armour',t:'Único',p:65000}];

const render=(arr,el)=>{el.innerHTML=arr.map(p=>`<div class="card reveal"><div class="ph">📷 Foto</div><div class="info"><b>${p.n} — Talle ${p.t}</b><span>$${p.p.toLocaleString('es-AR')}</span></div></div>`).join('');};
render(HOMBRERAS,document.getElementById('gridHombreras'));
render(CASCOS,document.getElementById('gridCascos'));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}}),{threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

document.getElementById('yr').textContent=new Date().getFullYear();
