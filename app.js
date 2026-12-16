const products=[...document.querySelectorAll('.product-card')];
const toast=document.querySelector('.toast');
function notify(message){toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2300)}
function filterProducts(value,mode='audience'){
  let shown=0;
  products.forEach(card=>{const haystack=mode==='search'?card.dataset.search:card.dataset.audience;const visible=value==='todos'||haystack.toLowerCase().includes(value.toLowerCase());card.hidden=!visible;if(visible)shown++});
  document.querySelector('#empty-state').hidden=shown!==0;
  document.querySelector('#catalogo').scrollIntoView({behavior:'smooth'});
}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(x=>x.classList.remove('active'));btn.classList.add('active');filterProducts(btn.dataset.filter)}));
document.querySelectorAll('[data-audience]').forEach(btn=>{if(btn.classList.contains('product-card'))return;btn.addEventListener('click',()=>{const match=document.querySelector(`[data-filter="${btn.dataset.audience}"]`);match?.click()})});
document.querySelectorAll('[data-category]').forEach(btn=>btn.addEventListener('click',()=>filterProducts(btn.dataset.category,'search')));
document.querySelector('#hero-search').addEventListener('submit',e=>{e.preventDefault();const q=document.querySelector('#search-input').value.trim();if(!q){notify('Contanos qué necesitás resolver');return}filterProducts(q,'search')});
document.querySelectorAll('[data-query]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelector('#search-input').value=btn.dataset.query;filterProducts(btn.dataset.query,'search')}));
document.querySelectorAll('.product-card-head button').forEach(btn=>btn.addEventListener('click',()=>{btn.textContent=btn.textContent==='♥'?'♡':'♥';notify(btn.textContent==='♥'?'Solución guardada':'Solución eliminada')}));
document.querySelectorAll('.buy-button').forEach(btn=>btn.addEventListener('click',()=>notify(`${btn.dataset.product}: selección agregada`)));
document.querySelectorAll('.demo-clip').forEach(clip=>clip.addEventListener('click',()=>{clip.classList.remove('playing');void clip.offsetWidth;clip.classList.add('playing');notify('Reproduciendo demostración');setTimeout(()=>clip.classList.remove('playing'),4200)}));
document.querySelector('.light-button').addEventListener('click',()=>notify('Te conectaremos con un especialista'));
document.querySelector('.menu-button').addEventListener('click',e=>{const open=e.currentTarget.getAttribute('aria-expanded')==='true';e.currentTarget.setAttribute('aria-expanded',String(!open));document.querySelector('.desktop-nav').classList.toggle('mobile-open',!open)});

