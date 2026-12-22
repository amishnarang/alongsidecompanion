/* Alongside Companion PWA: install prompt, app navigation, offline. */
(function () {
if (window.__alongsidePwa) return;
window.__alongsidePwa = true;
function ensureHead() {
if (!document.querySelector('link[rel="manifest"]')) {
var m = document.createElement('link');
m.rel = 'manifest';
m.href = '/manifest.webmanifest';
document.head.appendChild(m);
}
var metas = [
['theme-color', '#142c3e'],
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
icon.href = '/images/alongside-logo-final.jpg';
document.head.appendChild(icon);
}
}
ensureHead();
if ('serviceWorker' in navigator) {
window.addEventListener('load', function () {
navigator.serviceWorker.register('/service-worker.js').catch(function () {});
});
}
var standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
var isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
var deferredPrompt = null;
var css = [
'#acw-pwa-nav{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:none;background:#142c3e;padding:8px 4px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -8px 28px rgba(20,44,62,.35)}',
'#acw-pwa-nav nav{display:grid;grid-template-columns:repeat(6,1fr);gap:2px;max-width:760px;margin:0 auto}',
'#acw-pwa-nav button{background:transparent;border:0;color:#dce5d5;font:inherit;font-size:12px;font-weight:700;padding:7px 1px;border-radius:999px;cursor:pointer}',
'#acw-pwa-nav button:hover,#acw-pwa-nav button:focus{background:#a94f38;color:#fffdf8}',
'@media (max-width:860px){#acw-pwa-nav{display:block}body{padding-bottom:76px}#acw-root{bottom:88px!important}}',
'body.acw-standalone #acw-pwa-nav{display:block}',
'body.acw-standalone{padding-bottom:76px}',
'body.acw-standalone #acw-root{bottom:88px!important}',
'#acw-install{position:fixed;left:14px;right:14px;bottom:88px;z-index:9997;display:none;max-width:520px;margin:0 auto;background:#fffdf8;color:#24333a;border:2px solid #142c3e;border-radius:18px;padding:14px 16px;box-shadow:0 16px 44px rgba(20,44,62,.35);font-family:"Atkinson Hyperlegible",Arial,sans-serif}',
'#acw-install.show{display:block}',
'#acw-install strong{font-family:"DM Serif Display",Georgia,serif;font-size:21px;color:#142c3e}',
'#acw-install p{margin:6px 0 10px;line-height:1.4}',
'#acw-install .row{display:flex;gap:8px}',
'#acw-install button{flex:1;border-radius:999px;padding:10px;font:inherit;font-weight:700;cursor:pointer}',
'#acw-install-yes{background:#a94f38;color:#fffdf8;border:0}',
'#acw-install-no{background:#dce5d5;color:#142c3e;border:1px solid #3c5a4d}',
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
var banner = document.createElement('div');
banner.id = 'acw-install';
banner.setAttribute('role', 'dialog');
banner.setAttribute('aria-label', 'Install Alongside app');
banner.innerHTML = '<strong>Install the Alongside app</strong>' +
'<p id="acw-install-text">Add Alongside to your home screen for one-tap chat, booking, pricing, and contact - no app store, no payment.</p>' +
'<div class="row"><button id="acw-install-yes" type="button">Install app</button>' +
'<button id="acw-install-no" type="button">Not now</button></div>';
document.body.appendChild(banner);
var installText = document.getElementById('acw-install-text');
function instructions() {
if (isIos) return 'On iPhone/iPad: tap the Share button in Safari, then tap Add to Home Screen, then Add. Alongside will appear on your home screen like an app.';
return 'On Android: tap Install app, or open the Chrome menu (three dots) and tap Install app / Add to Home screen. On desktop Chrome/Edge, use the install icon in the address bar.';
}
function maybeShow() {
if (standalone) return;
try { if (sessionStorage.getItem('acw-install-dismissed')) return; } catch (e) {}
banner.classList.add('show');
}
window.addEventListener('beforeinstallprompt', function (e) {
e.preventDefault();
deferredPrompt = e;
maybeShow();
});
window.addEventListener('appinstalled', function () {
banner.classList.remove('show');
deferredPrompt = null;
});
document.getElementById('acw-install-no').addEventListener('click', function () {
banner.classList.remove('show');
try { sessionStorage.setItem('acw-install-dismissed', '1'); } catch (e) {}
});
document.getElementById('acw-install-yes').addEventListener('click', function () {
if (deferredPrompt) {
deferredPrompt.prompt();
deferredPrompt.userChoice.then(function () {
deferredPrompt = null;
banner.classList.remove('show');
});
} else {
installText.textContent = instructions();
}
});
setTimeout(maybeShow, 3500);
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
s.textContent = '#acw-install{bottom:152px;background:#fffdf8;border-color:#142c3e}' +
'#acw-install strong{color:#142c3e}' +
'#acw-install-yes{background:#a94f38;color:#fffdf8}' +
'#acw-install-no{background:#dce5d5;color:#142c3e;border-color:#3c5a4d}' +
'#acw-pwa-nav{background:#142c3e}' +
'#acw-pwa-nav button{color:#dce5d5}' +
'#acw-pwa-nav button:hover{background:#a94f38;color:#fffdf8}';
document.head.appendChild(s);
})();
/* Register immediately so installability checks detect the SW. */
if ('serviceWorker' in navigator) {
navigator.serviceWorker.register('/service-worker.js').catch(function () {});
}
(function () {
var apple = document.querySelector('link[rel="apple-touch-icon"]');
if (apple) apple.href = '/images/apple-touch-icon.png';
})();
