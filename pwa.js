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
