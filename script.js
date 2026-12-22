// Alongside site script. Calendly always opens in the same tab.
const BOOKING_URL="https://calendly.com/alongsidecompanion-info/alongside-support";
const menuButton=document.querySelector('.menu-button'),mainNav=document.querySelector('.main-nav');
if(menuButton&&mainNav){menuButton.addEventListener('click',()=>{const o=menuButton.getAttribute('aria-expanded')==='true';menuButton.setAttribute('aria-expanded',String(!o));mainNav.classList.toggle('open',!o)});mainNav.addEventListener('click',e=>{if(e.target.matches('a')){mainNav.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}})}
document.querySelectorAll('a[href*="calendly.com"],#booking-button').forEach(a=>{a.href=BOOKING_URL;a.removeAttribute('target');a.removeAttribute('rel')});
const form=document.querySelector('#booking-form');
if(form){
 const plan=new URLSearchParams(location.search).get('plan');
 if(plan){const r=form.querySelector('[data-plan="'+plan+'"]');if(r)r.checked=true}
 const date=form.querySelector('#date');if(date)date.min=new Date().toISOString().split('T')[0];
 const update=()=>{
  const type=form.querySelector('[name=request_type]:checked');
  const service=form.querySelector('[name=service]:checked');
  const title=document.querySelector('#summary-title'),svc=document.querySelector('#summary-service'),when=document.querySelector('#summary-when');
  if(title&&type)title.textContent=type.value;
  if(svc)svc.textContent=service?service.value:'Choose a type of support to see it here.';
  const d=form.querySelector('#date').value,t=form.querySelector('#time').value;
  if(when)when.textContent=(d||t)?('Preferred: '+(d||'')+(t?' at '+t:'')):'Add a preferred date and time, if you have one.';
  const fields=[...form.querySelectorAll('[required]')];
  const done=fields.filter(f=>f.value.trim()).length+(service?1:0);
  const total=fields.length+1,pct=Math.max(8,Math.round(done/total*100));
  const bar=document.querySelector('#form-progress'),label=document.querySelector('#progress-label');
  if(bar)bar.style.width=pct+'%';
  if(label)label.textContent=pct>=100?'Ready to send — we will confirm availability with you.':'Your request is '+pct+'% complete.';
 };
 form.addEventListener('input',update);form.addEventListener('change',update);update();
}
