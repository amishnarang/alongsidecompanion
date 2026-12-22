/* Alongside Companion website chat + booking widget (prepared, not live).
Free services only:
- Calendly: https://calendly.com/alongsidecompanion-info/alongside-support
  Alongside Support Request, 1 hr 30 min, in-person, availability
  00:00-23:45 daily Eastern (start times 12:00 a.m.-10:00 p.m.).
  Free Calendly has one minimum-notice field per event and only one
  active event type, so it cannot enforce different notice by time:
  minimum notice is 4 hours, and copy states daytime (9 a.m.-9 p.m.)
  requires 4 hours while night (9 p.m.-9 a.m.) requires 24 hours and
  night requests under 24 hours will be rescheduled or declined.
  A prepared night clone (24-hour notice) exists in Calendly but is
  OFF because turning it on requires a paid upgrade.
  No manual-approval toggle was available, so copy also says a request
  is not confirmed until Alongside contacts the requester.
- Web3Forms free endpoint: https://api.web3forms.com/submit
  Alongside Companion Website Chat -> info@alongsidecompanion.com
Do not merge/publish until Amish gives final approval in chat. */
(function () {
var CALENDLY_URL = 'https://calendly.com/alongsidecompanion-info/alongside-support';
var WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
var WEB3FORMS_ACCESS_KEY = '09566525-f05a-4972-befe-824cb316bdd7';
if (document.getElementById('alongside-chat-widget')) return;
var style = document.createElement('style');
style.textContent =
'#alongside-chat-widget{position:fixed;right:18px;bottom:18px;z-index:9999;font-family:inherit}' +
'#alongside-chat-button{background:#1f4d3a;color:#fff;border:0;border-radius:999px;padding:14px 20px;font-size:16px;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.25)}' +
'#alongside-chat-panel{display:none;width:min(360px,calc(100vw - 36px));max-height:calc(100vh - 110px);overflow:auto;background:#fff;color:#17352a;border-radius:16px;box-shadow:0 16px 44px rgba(0,0,0,.28);padding:20px;margin-bottom:12px}' +
'#alongside-chat-panel.open{display:block}' +
'#alongside-chat-panel h2{margin:0 0 8px;font-size:22px}' +
'#alongside-chat-panel p{line-height:1.45}' +
'#alongside-chat-panel label{display:block;margin:12px 0 4px;font-weight:600}' +
'#alongside-chat-panel input,#alongside-chat-panel textarea{width:100%;box-sizing:border-box;padding:10px;border:1px solid #b9c8c0;border-radius:8px;font:inherit}' +
'.alongside-chat-book{display:block;text-align:center;background:#1f4d3a;color:#fff!important;text-decoration:none;border-radius:10px;padding:12px;margin:14px 0;font-weight:700}' +
'.alongside-chat-send{width:100%;background:#e8f1ec;color:#17352a;border:0;border-radius:10px;padding:12px;margin-top:14px;font-weight:700;cursor:pointer}' +
'#alongside-chat-status{margin-top:10px;font-weight:600}';
document.head.appendChild(style);
var root = document.createElement('div');
root.id = 'alongside-chat-widget';
root.innerHTML =
'<section id="alongside-chat-panel" aria-label="Chat and booking">' +
'<h2>Chat or book support</h2>' +
'<p>Support requests are available 24/7 (1 hour 30 minutes, in-person). Daytime requests starting 9:00 a.m.-9:00 p.m. Eastern require at least 4 hours notice. Night requests starting 9:00 p.m.-9:00 a.m. Eastern require at least 24 hours advance notice; night requests made with less than 24 hours notice will be rescheduled or declined. Your request is not confirmed until we contact you to review the details.</p>' +
'<a class="alongside-chat-book" href="' + CALENDLY_URL + '" target="_blank" rel="noopener">Book a time</a>' +
'<p>Prefer to message first? Send this form and we will reply by email or phone.</p>' +
'<form id="alongside-chat-form">' +
'<label for="alongside-chat-name">Your name</label><input id="alongside-chat-name" name="name" autocomplete="name" required>' +
'<label for="alongside-chat-email">Email</label><input id="alongside-chat-email" name="email" type="email" autocomplete="email" required>' +
'<label for="alongside-chat-phone">Phone (optional)</label><input id="alongside-chat-phone" name="phone" type="tel" autocomplete="tel">' +
'<label for="alongside-chat-message">How can we help?</label><textarea id="alongside-chat-message" name="message" rows="4" required></textarea>' +
'<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" style="display:none">' +
'<button class="alongside-chat-send" type="submit">Send message</button>' +
'<p id="alongside-chat-status" role="status" aria-live="polite"></p></form></section>' +
'<button id="alongside-chat-button" type="button" aria-expanded="false">Chat / Book</button>';
document.body.appendChild(root);
var panel = document.getElementById('alongside-chat-panel');
var button = document.getElementById('alongside-chat-button');
button.addEventListener('click', function () {
var open = panel.classList.toggle('open');
button.setAttribute('aria-expanded', String(open));
button.textContent = open ? 'Close' : 'Chat / Book';
});
document.getElementById('alongside-chat-form').addEventListener('submit', function (event) {
event.preventDefault();
var form = event.target;
var status = document.getElementById('alongside-chat-status');
var data = new FormData(form);
data.append('access_key', WEB3FORMS_ACCESS_KEY);
data.append('subject', 'New Alongside Companion website chat / booking request');
data.append('from_name', 'Alongside Companion Website');
data.append('source', 'Website chat widget');
status.textContent = 'Sending...';
fetch(WEB3FORMS_ENDPOINT, { method: 'POST', body: data })
.then(function (response) { return response.json(); })
.then(function (result) {
if (!result.success) throw new Error(result.message || 'Send failed');
form.reset();
status.textContent = 'Thank you. Your message was sent. We will contact you to confirm next steps.';
})
.catch(function () {
status.textContent = 'Sorry, that did not send. Please email info@alongsidecompanion.com or call 416-800-2032.';
});
});
})();
