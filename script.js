document.documentElement.classList.add('js');
const menu=document.getElementById('menu'),mb=document.getElementById('mb');
mb.onclick=()=>mb.setAttribute('aria-expanded',menu.classList.toggle('open'));
function show(){
let h=location.hash.slice(1);if(!['services','about','contact'].includes(h))h='home';
document.querySelectorAll('[data-p]').forEach(e=>e.hidden=e.dataset.p!==h);
menu.querySelectorAll('a').forEach(a=>a.hash==='#'+h?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
menu.classList.remove('open');mb.setAttribute('aria-expanded','false');scrollTo(0,0)}
addEventListener('hashchange',show);show();
