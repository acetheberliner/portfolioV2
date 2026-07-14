const header=document.querySelector('#header');
const menu=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
const progress=document.querySelector('.progress span');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

function closeMenu(){menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Apri menu');nav.classList.remove('open');document.body.classList.remove('menu-open')}
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Chiudi menu':'Apri menu');nav.classList.toggle('open',open);document.body.classList.toggle('menu-open',open)});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeMenu()});

let ticking=false;
function updateScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.transform=`scaleX(${max?scrollY/max:0})`;header.classList.toggle('scrolled',scrollY>24);ticking=false}
addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true}},{passive:true});updateScroll();

const sections=[...document.querySelectorAll('main section[id]')];
const links=[...nav.querySelectorAll('a[href^="#"]')];
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)links.forEach(link=>link.toggleAttribute('aria-current',link.hash===`#${entry.target.id}`))}),{rootMargin:'-35% 0px -60%'});
sections.forEach(section=>sectionObserver.observe(section));

if(!reduced){const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');revealObserver.unobserve(entry.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element))}
else document.querySelectorAll('.reveal').forEach(element=>element.classList.add('visible'));

document.querySelector('#year').textContent=new Date().getFullYear();
