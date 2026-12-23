if(!document.getElementById('acw-root')){const acwScript=document.createElement('script');acwScript.src='/chat-widget.js?v=10';document.body.appendChild(acwScript);}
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
// Shared polish for pricing, plan and area pages (explicit colours, no cache dependence)
const polish=document.createElement('style');polish.textContent=`
.btn-book{display:inline-flex;align-items:center;justify-content:center;background:#a94f38;color:#fff!important;padding:15px 28px;border-radius:999px;font-weight:800;text-decoration:none;border:2px solid #a94f38;cursor:pointer;box-shadow:0 8px 20px rgba(169,79,56,.28)}
.btn-book:hover{background:#8f3f2b}.btn-secondary{display:inline-flex;background:#fff;color:#2f463a!important;padding:14px 24px;border-radius:999px;font-weight:700;text-decoration:none;border:2px solid #2f463a}
.pricing-grid,.plan-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px;margin:30px 0}
.pricing-card,.plan-card{background:#fffdf8;border:1px solid #e4d9c8;border-radius:20px;padding:26px;box-shadow:0 10px 28px rgba(20,32,28,.08);display:flex;flex-direction:column;gap:8px}
.pricing-card h3,.plan-card h3{margin:0;color:#2f463a}.pricing-card .amount{font-size:2rem;font-weight:800;color:#a94f38;margin:0}.pricing-card .btn-book,.plan-card .btn-book{margin-top:auto;text-align:center}
.page-hero{background:linear-gradient(135deg,#fbf6ec,#dfe8d8);padding:64px 0 48px}.page-hero h1{font-size:clamp(2.4rem,6vw,4rem);line-height:1.05;margin:.15em 0;color:#2f463a}
.price-big{font-size:2.5rem;font-weight:800;color:#a94f38}.detail-box{background:#eef2e8;border-radius:20px;padding:30px;margin:32px 0;color:#14201c}
.steps{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:18px;margin:26px 0}.step{background:#fff;border-radius:18px;padding:22px}.step b{font-size:1.5rem;color:#a94f38}
.sticky-book{position:sticky;bottom:0;background:#fffdf8;border-top:2px solid #dfe8d8;padding:14px 0;z-index:20}.sticky-book .shell{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
details{background:#fff;border:1px solid #e4d9c8;border-radius:14px;padding:16px 20px;margin:10px 0}summary{font-weight:700;cursor:pointer}
.area-closing{background:#fbf6ec;border-top:2px solid #dfe8d8;padding:56px 0}.area-closing h2{color:#a94f38;font-family:Georgia,serif;font-size:clamp(1.9rem,4vw,2.7rem)}
`;document.head.appendChild(polish);
// Remove any remaining non-working Call Alongside buttons; point old #schedule links to booking
const base=location.pathname.includes('/north-york')||location.pathname.includes('/scarborough')||location.pathname.includes('/downtown-toronto')||location.pathname.includes('/markham')||location.pathname.includes('/richmond-hill')||location.pathname.includes('/vaughan')?'../':'';
document.querySelectorAll('a').forEach(a=>{if(a.textContent.trim()==='Call Alongside')a.remove();if(a.getAttribute('href')==='#schedule'||a.getAttribute('href')==='/#schedule'||a.getAttribute('href')==='../#schedule')a.href=base+'booking.html'});
// Pricing: heading is just Pricing, attractive cards, no HST/expiry wording upfront
const pricing=document.querySelector('#pricing');
if(pricing){pricing.innerHTML=`<div class="shell"><div class="section-heading"><div><p class="eyebrow">Plans and visits</p><h2>Pricing</h2></div><p>Choose a single visit or a monthly plan. Book online, or start with a free virtual consultation.</p></div><div class="pricing-grid">
<article class="pricing-card"><h3>Quick Trial</h3><p class="amount">$39</p><p>2 hours to meet your companion and try Alongside.</p><a class="btn-book" href="booking.html?plan=trial">Book Quick Trial</a></article>
<article class="pricing-card"><h3>Companion support</h3><p class="amount">$45/hour</p><p>2-hour minimum. Walks, errands, company and help at home.</p><a class="btn-book" href="booking.html">Book companion support</a></article>
<article class="pricing-card"><h3>Medical appointment support</h3><p class="amount">$50/hour</p><p>2-hour minimum. Accompaniment to medical appointments.</p><a class="btn-book" href="booking.html">Book medical support</a></article>
<article class="pricing-card"><h3>Appointment support</h3><p class="amount">$139</p><p>Up to 3 hours of support for an appointment or outing.</p><a class="btn-book" href="booking.html">Book appointment support</a></article>
<article class="pricing-card"><h3>Essentials</h3><p class="amount">$649/month</p><p>8 visits a month. <a href="essentials.html">See plan details</a></p><a class="btn-book" href="booking.html?plan=essentials">Book Essentials</a></article>
<article class="pricing-card"><h3>Plus</h3><p class="amount">$799/month</p><p>10 visits a month. <a href="plus.html">See plan details</a></p><a class="btn-book" href="booking.html?plan=plus">Book Plus</a></article>
<article class="pricing-card"><h3>Complete</h3><p class="amount">$949/month</p><p>12 visits a month. <a href="complete.html">See plan details</a></p><a class="btn-book" href="booking.html?plan=complete">Book Complete</a></article>
</div></div>`}
// Area pages: remove top Services/Pricing/Trust/phone line, call button below pricing/request, list all locations, closing section before footer
const AREAS=[['Downtown Toronto','downtown-toronto'],['North York','north-york'],['Scarborough','scarborough'],['Markham','markham'],['Richmond Hill','richmond-hill'],['Vaughan','vaughan']];
if(base==='../'){
 document.querySelectorAll('nav').forEach(n=>{if(/Services/.test(n.textContent)&&/Trust/.test(n.textContent))n.remove()});
 const main=document.querySelector('main');
 if(main){
  const paras=[...main.querySelectorAll('p')];
  const other=paras.find(p=>/^\s*Other areas:/.test(p.textContent));
  if(other)other.innerHTML='<strong>Areas we serve:</strong> '+AREAS.map(a=>`<a href="../${a[1]}/">${a[0]}</a>`).join(' · ');
  const call=[...main.querySelectorAll('a')].find(a=>/^Call \(647\)/.test(a.textContent.trim()));
  const pricingP=paras.find(p=>/See pricing or request/.test(p.textContent));
  if(call&&pricingP){const p=document.createElement('p');p.appendChild(call);pricingP.after(p)}
  const closing=document.createElement('section');closing.className='area-closing';
  closing.innerHTML=`<div class="shell"><h2>Alongside, more than getting there</h2><p>Getting to an appointment matters — but so does everything around it: a familiar face at the door, unhurried conversation on the way, help settling back in at home, and updates that keep family in the loop. Alongside companions bring patience, warmth and practical help to every visit, so support feels less like a service and more like someone in your corner.</p><p><a class="btn-book" href="../booking.html">Book a visit</a> <a class="btn-secondary" href="${BOOKING_URL}">Book a free consultation</a></p></div>`;
  main.appendChild(closing);
 }
}
// Human tone: no em dashes or double hyphens in visible copy. Use a period and a new sentence.
const fixDashes=s=>s.replace(/\s*(?:—|--)\s*([a-z])/g,(m,c)=>'. '+c.toUpperCase()).replace(/\s*(?:—|--)\s*/g,'. ');
document.title=fixDashes(document.title);
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const textNodes=[];while(walker.nextNode())textNodes.push(walker.currentNode);
textNodes.forEach(n=>{if(/—|--/.test(n.nodeValue))n.nodeValue=fixDashes(n.nodeValue)});
document.querySelectorAll('[placeholder],[aria-label],[title]').forEach(el=>{['placeholder','aria-label','title'].forEach(attr=>{const v=el.getAttribute(attr);if(v&&/—|--/.test(v))el.setAttribute(attr,fixDashes(v))})});
// Final wording and booking polish
const fixStyle=document.createElement('style');fixStyle.textContent='.choice .go{border:0!important;background:transparent!important;box-shadow:none!important;padding:0!important}.booking-form label{text-align:left}.pricing-hst{font-size:.85rem;color:#5a655e;margin-top:6px}';document.head.appendChild(fixStyle);
if(pricing&&!pricing.querySelector('.pricing-hst')){const p=document.createElement('p');p.className='pricing-hst';p.textContent='All prices plus HST.';pricing.querySelector('.shell').appendChild(p)}
document.querySelectorAll('a,button').forEach(el=>{if(/Email consultation/.test(el.textContent))el.textContent='Email consultation'});
// Audit polish: Book button, stray arrow, pricing wording, footer year, spelling.
(()=>{document.querySelectorAll('#year').forEach(el=>{el.textContent=new Date().getFullYear();});const heroBtns=document.querySelectorAll('.hero-actions a');if(heroBtns[1]){heroBtns[1].textContent='Book';heroBtns[1].href='booking.html';heroBtns[1].removeAttribute('target');heroBtns[1].removeAttribute('rel');}document.querySelectorAll('a').forEach(a=>{if(/organization inquiry/i.test(a.textContent))a.textContent=a.textContent.replace(/\s*>\s*$/,'').trim();if(a.textContent.trim()==='Booking')a.textContent='Book';});document.querySelectorAll('h1,h2,h3,p,li').forEach(el=>{if(el.children.length)return;let t=el.textContent;if(/Clear pricing, no surprises/.test(t))t='Pricing';t=t.replace(/Monthly plan visits are up to 2 hours each\. Unused visits expire at the end of each calendar month and do not roll over\. All prices are plus HST\./,'Monthly plan visits are up to 2 hours each. All prices are plus HST.');t=t.replace(/With the client permission/g,"With the client's permission");if(t!==el.textContent)el.textContent=t;if(/All prices are plus HST/.test(el.textContent)&&el.tagName==='P')el.innerHTML='<small>'+el.textContent+'</small>';});})();
// Audit polish v2: exact text nodes and buttons.
(()=>{document.querySelectorAll('#year').forEach(el=>{el.textContent=' '+new Date().getFullYear()+' ';});document.querySelectorAll('a,button').forEach(el=>{const t=el.textContent.trim();if(t==='Meet first virtually'){el.textContent='Book';el.href='booking.html';el.removeAttribute('target');el.removeAttribute('rel');}if(t==='Booking')el.textContent='Book';});const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){if(n.nodeValue.trim()==='>')n.nodeValue='';n.nodeValue=n.nodeValue.replace(/With the client permission/g,"With the client's permission");}})();
(()=>{document.querySelectorAll('a,button').forEach(el=>{if(el.textContent.trim().startsWith('Meet first virtually')){el.textContent='Book';el.href='booking.html';el.removeAttribute('target');el.removeAttribute('rel');}});})();
(()=>{const fix=()=>{document.querySelectorAll('#year').forEach(el=>{el.textContent='\u00a0'+new Date().getFullYear()+'\u00a0';});document.querySelectorAll('a,button,span').forEach(el=>{if(el.children.length===0&&el.textContent.trim()==='Booking')el.textContent='Book';});};fix();setTimeout(fix,300);})();

// alongside-homepage-pwa: one script tag on homepage/about
if (['/', '/index.html', '/about.html'].includes(location.pathname)) {
  if ('serviceWorker' in navigator) { window.addEventListener('load', () => navigator.serviceWorker.register('/service-worker.js?v=10').catch(() => {})); }
/*Alongsideappnavigationandoffline.*/
(function () {
if (window.__alongsidePwa) return;
window.__alongsidePwa = true;
function ensureHead() {
var metas = [
['theme-color', '#f8f2e8'],
['mobile-web-app-capable', 'yes'],
['apple-mobile-web-app-capable', 'yes'],
['apple-mobile-web-app-status-bar-style', 'default'],
['apple-mobile-web-app-title', 'Alongside']
];
metas.forEach(function (pair) {
if (!document.querySelector('meta[name="' + pair[0] + '"]')) {
var meta = document.createElement('meta');
meta.name = pair[0];
meta.content = pair[1];
document.head.appendChild(meta);
}
});
if (!document.querySelector('link[rel="apple-touch-icon"]')) {
var icon = document.createElement('link');
icon.rel = 'apple-touch-icon';
icon.href = '/images/alongside-logo-final.jpg?v=10';
document.head.appendChild(icon);
}
}
ensureHead();
if ('serviceWorker' in navigator) {
window.addEventListener('load', function () {
navigator.serviceWorker.register('/service-worker.js?v=10').catch(function () {});
});
}
var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
var css = [
'#acw-pwa-nav{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:none;background:#142c3e;padding:8px 4px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -8px 28px rgba(20,44,62,.35)}',
'#acw-pwa-nav nav{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;max-width:760px;margin:0 auto}',
'#acw-pwa-nav button{background:transparent;border:0;color:#dce5d5;font:inherit;font-size:12px;font-weight:700;padding:7px 1px;border-radius:999px;cursor:pointer}',
'#acw-pwa-nav button:hover,#acw-pwa-nav button:focus{background:#a94f38;color:#fffdf8}',
'@media (max-width:860px){#acw-pwa-nav{display:block}body{padding-bottom:76px}#acw-root{bottom:88px!important}}',
'body.acw-standalone #acw-pwa-nav{display:block}',
'body.acw-standalone{padding-bottom:76px}',
'body.acw-standalone #acw-root{bottom:88px!important}',
'#acw-offline{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:10000;display:none;background:#142c3e;color:#f8f2e8;border-radius:999px;padding:9px 15px;font-weight:700}',
'#acw-offline.show{display:block}'
].join('');
var style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);
if (standalone) document.body.classList.add('acw-standalone');
function go(id) {
var el = document.getElementById(id);
if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
else window.scrollTo({ top: 0, behavior: 'smooth' });
}
function openChat() {
var btn = document.getElementById('acw-open');
var panel = document.getElementById('acw-panel');
if (btn && panel && !panel.classList.contains('open')) btn.click();
else if (btn) btn.focus();
}
var nav = document.createElement('div');
nav.id = 'acw-pwa-nav';
nav.setAttribute('aria-label', 'Alongside app');
nav.innerHTML = '<nav>' +
'<button type="button" data-go="top">Home</button>' +
'<button type="button" data-go="services">Services</button>' +
'<button type="button" data-go="pricing">Pricing</button>' +
'<button type="button" data-chat="1">Chat</button>' +
'<button type="button" data-go="book">Booking</button>' +
'<button type="button" data-go="contact">Contact</button></nav>';
document.body.appendChild(nav);
nav.addEventListener('click', function (e) {
var b = e.target.closest('button');
if (!b) return;
if (b.dataset.chat) openChat();
else go(b.dataset.go);
});
var offline = document.createElement('div');
offline.id = 'acw-offline';
offline.textContent = 'You are offline - showing saved Alongside pages.';
document.body.appendChild(offline);
function setOnline() { offline.classList.toggle('show', !navigator.onLine); }
window.addEventListener('online', setOnline);
window.addEventListener('offline', setOnline);
setOnline();
if (location.hash === '#chat') setTimeout(openChat, 600);
})();
/* Keep install banner clear of the chat button, exact website theme. */
(function () {
var s = document.createElement('style');
if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('/service-worker.js?v=10').catch(function () {});
}
(function () {
var apple = document.querySelector('link[rel="apple-touch-icon"]');
if (apple) apple.href = '/images/apple-touch-icon.png?v=10';
})();
})();
/* Install dialogue removed until launch: suppress the browser install prompt. */
window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); });
(function () {
  var s = document.createElement('style');
  s.textContent = '#acw-pwa-nav{background:#f8f2e8;border-top:1px solid rgba(169,79,56,.28)}'
    + '#acw-pwa-nav button{color:#20211f}'
    + '#acw-pwa-nav button:hover,#acw-pwa-nav button:focus-visible{background:#a94f38;color:#fffdf8}';
  document.head.appendChild(s);
})();

}
document.querySelectorAll('.btn-book').forEach(a=>{if(/Quick Trial|Book companion support|Book medical appointment support/.test(a.textContent)){a.href=BOOKING_URL;a.removeAttribute('target');}});
document.getElementById('trust-safety')?.remove();document.querySelectorAll('a[href*="#trust-safety"]').forEach(a=>a.remove());const areasServed=document.getElementById('areas'),simpleArrange=document.querySelector('.process-section');if(areasServed&&simpleArrange&&(areasServed.compareDocumentPosition(simpleArrange)&Node.DOCUMENT_POSITION_PRECEDING))areasServed.after(simpleArrange);
document.querySelectorAll('.btn-book').forEach(a=>{if(/Quick Trial|Book companion|Book medical/.test(a.textContent)){a.href=BOOKING_URL;a.removeAttribute('target');}});


// Client forms: AJAX submit (no redirect), exact thank-you popup.
// Web3Forms delivers every named field to info@alongsidecompanion.com
// (access-key recipient); replyto is set to the client's email below.
(function(){
  function showPopup(message){
    var old=document.getElementById('alongside-form-popup');
    if(old)old.remove();
    var overlay=document.createElement('div');
    overlay.id='alongside-form-popup';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label',message);
    overlay.style.cssText='position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(20,40,50,.55);padding:20px';
    var box=document.createElement('div');
    box.style.cssText='background:#fff;color:#17323f;max-width:440px;width:100%;border-radius:16px;padding:32px 28px;text-align:center;box-shadow:0 18px 50px rgba(0,0,0,.25);font-family:inherit';
    var text=document.createElement('p');
    text.textContent=message;
    text.style.cssText='font-size:1.15rem;line-height:1.5;margin:0 0 22px';
    var close=document.createElement('button');
    close.type='button';
    close.textContent='Close';
    close.style.cssText='background:#17323f;color:#fff;border:0;border-radius:999px;padding:12px 34px;font-size:1rem;cursor:pointer';
    function dismiss(){overlay.remove();document.removeEventListener('keydown',onKey);}
    function onKey(e){if(e.key==='Escape')dismiss();}
    close.addEventListener('click',dismiss);
    overlay.addEventListener('click',function(e){if(e.target===overlay)dismiss();});
    document.addEventListener('keydown',onKey);
    box.appendChild(text);
    box.appendChild(close);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    close.focus();
  }
  document.querySelectorAll('form[action="https://api.web3forms.com/submit"]').forEach(function(form){
    form.addEventListener('submit',function(event){
      event.preventDefault();
      var button=form.querySelector('button[type="submit"],input[type="submit"]');
      var original=button?(button.tagName==='INPUT'?button.value:button.textContent):'';
      if(button){button.disabled=true;if(button.tagName==='INPUT'){button.value='Sending...';}else{button.textContent='Sending...';}}
      var data=new FormData(form);
      data.delete('redirect');
      var emailField=form.querySelector('[name="email"]');
      if(emailField&&emailField.value)data.set('replyto',emailField.value.trim());
      data.set('from_name','Alongside website');
      data.set('Form page',window.location.href);
      fetch('https://api.web3forms.com/submit',{method:'POST',body:data,headers:{'Accept':'application/json'}})
        .then(function(response){return response.json().catch(function(){return{};}).then(function(result){return{ok:response.ok,result:result};});})
        .then(function(outcome){
          if(outcome.ok&&outcome.result.success){
            form.reset();
            showPopup('Thank you for choosing Alongside. Your request has been submitted.');
          }else{
            showPopup('Sorry, your request could not be sent. Please email info@alongsidecompanion.com or call (437) 553-5513.');
          }
        })
        .catch(function(){
          showPopup('Sorry, your request could not be sent. Please email info@alongsidecompanion.com or call (437) 553-5513.');
        })
        .finally(function(){
          if(button){button.disabled=false;if(button.tagName==='INPUT'){button.value=original;}else{button.textContent=original;}}
        });
    });
  });
})();
// Calendly booking links open in a new tab sitewide.
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('a[href*="calendly.com"],#booking-button').forEach(a=>{a.href=BOOKING_URL;a.target='_blank';a.rel='noopener noreferrer';});});
