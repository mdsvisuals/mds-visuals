// EDIT THESE SETTINGS BEFORE PUBLISHING.
const config = {email: '', instagram: '', facebook: ''}; // Use a business email and full social profile URLs.
const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function setMenu(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.querySelector('[aria-hidden]').textContent=open?'×':'☰';}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){setMenu(false);menu.focus();}});
document.addEventListener('pointerdown',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))setMenu(false);});
const mobile=matchMedia('(max-width: 700px)');mobile.addEventListener('change',()=>setMenu(false));
if('IntersectionObserver' in window){const bar=document.querySelector('.mobile-book');const observer=new IntersectionObserver(([entry])=>{bar.classList.toggle('away',entry.isIntersecting);bar.inert=entry.isIntersecting;},{threshold:0});observer.observe(document.querySelector('#book'));}
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter);}));
document.querySelectorAll('[data-image]').forEach(el=>{const img=new Image();img.onload=()=>{el.style.backgroundImage=`url('${el.dataset.image}')`;el.classList.add('loaded');};img.src=el.dataset.image;});
const heroImage=new Image();heroImage.onload=()=>{document.querySelector('.hero').classList.add('has-photo');document.querySelector('.hero').style.backgroundImage="linear-gradient(90deg,#101112e8,#10111255),url('images/hero.jpg')";};heroImage.src='images/hero.jpg';
document.querySelectorAll('.choose').forEach(a=>a.addEventListener('click',()=>document.querySelector('#service').value=a.dataset.service));
for(const [label,url] of [['Instagram',config.instagram],['Facebook',config.facebook]]){if(url&&/^https:\/\//.test(url)){const a=document.createElement('a');a.href=url;a.textContent=label+' ↗';a.target='_blank';a.rel='noopener noreferrer';document.querySelector('#socials').append(a);}}
document.querySelector('#year').textContent=new Date().getFullYear();
const bookingForm=document.querySelector('#booking-form');
bookingForm.addEventListener('submit', async event=>{
  event.preventDefault();
  const status=document.querySelector('#status');
  const button=bookingForm.querySelector('button[type="submit"]');
  const data=new FormData(bookingForm);
  button.disabled=true; button.textContent='Sending…'; status.textContent='Sending your inquiry…';
  try {
    const response=await fetch(bookingForm.action,{method:'POST',body:data,headers:{Accept:'application/json'}});
    if(!response.ok) throw new Error('Submission failed');
    bookingForm.reset(); status.textContent='Thank you! Your inquiry was submitted. Your booking is not confirmed until we respond.';
  } catch(error) {
    status.textContent='We could not confirm your submission. Please check your connection and try again if necessary.';
  } finally {button.disabled=false;button.textContent='Send booking inquiry ↗';}
});
