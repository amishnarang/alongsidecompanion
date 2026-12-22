/* Alongside Companion chat agent - approved to publish, free services only.
Calendly: https://calendly.com/alongsidecompanion-info/alongside-support
Web3Forms: https://api.web3forms.com/submit -> info@alongsidecompanion.com
Rules: 24/7 requests; daytime 9 a.m.-9 p.m. Eastern needs 4 hours notice;
night 9 p.m.-9 a.m. Eastern needs 24 hours notice. No auto-confirmation:
Alongside manually reviews and contacts the requester to confirm.
Response promise: booking within 24 hours -> team reaches out within
4 hours; booking after 24 hours -> team reaches out within 24 hours. */
(function () {
if (document.getElementById('acw-root')) return;
var CALENDLY = 'https://calendly.com/alongsidecompanion-info/alongside-support';
var ENDPOINT = 'https://api.web3forms.com/submit';
var ACCESS_KEY = '09566525-f05a-4972-befe-824cb316bdd7';
var PHONE = '(647) 806-3180';
var EMAIL = 'info@alongsidecompanion.com';
var PROMISE = "If your booking is within 24 hours, our team will reach out within 4 hours. If your booking is after 24 hours, our team will reach out within 24 hours.";
var css = [
'#acw-root{position:fixed;right:18px;bottom:18px;z-index:9999;font-family:"Atkinson Hyperlegible",Arial,sans-serif;color:#24333a}',
'#acw-open{background:#a94f38;color:#fffdf8;border:2px solid #142c3e;border-radius:999px;padding:14px 20px;font-size:17px;font-weight:700;cursor:pointer;box-shadow:0 10px 28px rgba(20,44,62,.35)}',
'#acw-open:hover{background:#142c3e}',
'#acw-panel{display:none;width:min(390px,calc(100vw - 28px));height:min(640px,calc(100vh - 104px));background:#f8f2e8;border:2px solid #142c3e;border-radius:22px;overflow:hidden;box-shadow:0 20px 52px rgba(20,44,62,.38);margin-bottom:12px;flex-direction:column}',
'#acw-panel.open{display:flex}',
'#acw-head{background:#142c3e;color:#f8f2e8;padding:16px 18px}',
'#acw-head h2{font-family:"DM Serif Display",Georgia,serif;font-weight:400;font-size:26px;margin:0}',
'#acw-head p{margin:4px 0 0;color:#dce5d5;line-height:1.35}',
'#acw-actions{display:flex;gap:8px;padding:10px 12px;background:#dce5d5}',
'#acw-actions a{flex:1;text-align:center;background:#a94f38;color:#fffdf8;text-decoration:none;font-weight:700;border-radius:999px;padding:9px 6px}',
'#acw-actions a:last-child{background:#fffdf8;color:#142c3e;border:1px solid #3c5a4d}',
'#acw-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:9px}',
'.acw-msg{max-width:88%;padding:10px 13px;border-radius:16px;line-height:1.45;white-space:pre-line}',
'.acw-bot{background:#fffdf8;border:1px solid #c7c7b8;border-bottom-left-radius:4px;align-self:flex-start}',
'.acw-user{background:#3c5a4d;color:#fffdf8;border-bottom-right-radius:4px;align-self:flex-end}',
'#acw-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 12px 10px}',
'.acw-chip{background:#dce5d5;color:#142c3e;border:1px solid #3c5a4d;border-radius:999px;padding:7px 11px;cursor:pointer;font:inherit;font-size:14px;font-weight:700}',
'.acw-chip:hover{background:#a94f38;color:#fffdf8}',
'#acw-form{display:flex;gap:8px;padding:12px;background:#fffdf8;border-top:1px solid #c7c7b8}',
'#acw-input{flex:1;min-width:0;padding:11px;border:1px solid #3c5a4d;border-radius:999px;font:inherit}',
'#acw-send{background:#142c3e;color:#f8f2e8;border:0;border-radius:999px;padding:11px 16px;font-weight:700;cursor:pointer}',
'#acw-note{padding:0 14px 10px;background:#fffdf8;font-size:12px;color:#5b6b72;margin:0}'
].join('');
var style = document.createElement('style');
style.textContent = css;
document.head.appendChild(style);
var root = document.createElement('div');
root.id = 'acw-root';
root.innerHTML =
'<section id="acw-panel" aria-label="Alongside chat agent">' +
'<div id="acw-head"><h2>Chat with Alongside</h2>' +
'<p>Warm, white-glove companion support in Toronto &amp; the GTA - 24/7 requests welcome.</p></div>' +
'<div id="acw-actions"><a href="' + CALENDLY + '" target="_blank" rel="noopener">Book on Calendly</a>' +
'<a href="tel:+16478063180">Call ' + PHONE + '</a></div>' +
'<div id="acw-log" aria-live="polite"></div>' +
'<div id="acw-chips" aria-label="Quick questions"></div>' +
'<form id="acw-form"><label for="acw-input" style="position:absolute;left:-9999px">Type your message</label>' +
'<input id="acw-input" autocomplete="off" placeholder="Type a question... e.g. pricing">' +
'<button id="acw-send" type="submit">Send</button></form>' +
'<p id="acw-note">Enquiries are reviewed personally. Nothing is auto-confirmed.</p></section>' +
'<button id="acw-open" type="button" aria-expanded="false">Chat</button>';
document.body.appendChild(root);
var panel = document.getElementById('acw-panel');
var openBtn = document.getElementById('acw-open');
var log = document.getElementById('acw-log');
var chipsBox = document.getElementById('acw-chips');
var form = document.getElementById('acw-form');
var input = document.getElementById('acw-input');
var started = false;
var flow = null;
var enquiry = {};
function addMsg(text, who) {
var d = document.createElement('div');
d.className = 'acw-msg ' + (who === 'user' ? 'acw-user' : 'acw-bot');
d.textContent = text;
log.appendChild(d);
log.scrollTop = log.scrollHeight;
return d;
}
function setChips(labels) {
chipsBox.innerHTML = '';
labels.forEach(function (label) {
var b = document.createElement('button');
b.type = 'button';
b.className = 'acw-chip';
b.textContent = label;
b.addEventListener('click', function () { handle(label); });
chipsBox.appendChild(b);
});
}
function mainChips() {
setChips(['Pricing', 'Services', 'Book / enquire', '24/7 & notice', 'White-glove', 'Contact']);
}
var REPLIES = {
pricing: "Here is our current pricing (plus HST where noted):\n- Quick Trial (first-time): $39 + HST for up to 2 hours. First 10 km are included. Just 75¢ per km beyond that.\n- Companion & errands by car: $45/hour\n- Medical appointment support: $50/hour\n- Appointment package: $139 + HST for up to 3 hours\n- Monthly memberships: $649, $799, or $949\nFinal pricing depends on time, distance, and support needs, and is confirmed personally before anything is booked. Want me to start a booking enquiry?",
services: "We can help with:\n- Companionship and social visits\n- Errands, groceries, and shopping\n- Medical and other appointments\n- Pickups, drop-offs, and accompanied outings by car\n- Everyday support at home and in the community\nTell me what you need, or tap Book / enquire and I will gather the details.",
contact: "You can reach Alongside at " + PHONE + " or " + EMAIL + ". We serve Toronto & the GTA. You can also book a time on Calendly using the button above, or send an enquiry here. " + PROMISE,
hours: "Requests are welcome 24/7.\n- Daytime (starting 9:00 a.m.-9:00 p.m. Eastern): please give at least 4 hours notice.\n- Night (starting 9:00 p.m.-9:00 a.m. Eastern): please give at least 24 hours advance notice. Night requests with less than 24 hours notice may be rescheduled or declined.\n" + PROMISE + "\nEvery request is reviewed manually - nothing is auto-confirmed.",
glove: "White-glove means one trusted companion who knows the plan, arrives prepared, helps door-to-door, communicates clearly with family, and follows up after. No rushed handoffs, no call-centre runaround - just calm, personal support.",
area: "We support seniors and families across Toronto & the GTA. Share the pickup area in a booking enquiry and we will confirm availability and any travel details personally.",
pickup: "Yes - accompanied pickups and outings by car are a core part of Alongside. In the enquiry, tell us the pickup need and starting area, and we will confirm the plan personally before booking.",
hello: "Hello, and welcome to Alongside. Ask me about pricing, services, 24/7 notice, white-glove support, or tap Book / enquire to start a request."
};
function replyFor(q) {
q = q.toLowerCase();
if (/price|pricing|cost|rate|fee|charge|trial|membership|package/.test(q)) return REPLIES.pricing;
if (/white|glove|trusted|quality/.test(q)) return REPLIES.glove;
if (/respond|response|reach out|how soon|how long|24|hour|night|notice|urgent|when|available|availability/.test(q)) return REPLIES.hours;
if (/contact|phone|email|call|reach|number/.test(q)) return REPLIES.contact;
if (/pickup|drive|car|transport|ride|drop/.test(q)) return REPLIES.pickup;
if (/where|area|toronto|gta|location|serve/.test(q)) return REPLIES.area;
if (/service|help|errand|medical|appointment|shopping|grocer|companion|visit|support/.test(q)) return REPLIES.services;
if (/^(hi|hello|hey|good)/.test(q)) return REPLIES.hello;
if (/thank/.test(q)) return "You are very welcome. Anything else - pricing, services, or a booking enquiry?";
return "I can help with pricing, services, contact details, 24/7 notice rules, white-glove support, and booking enquiries. Try a quick chip below, or call " + PHONE + " / email " + EMAIL + " and a person will help.";
}
var STEPS = [
{ key: 'name', prompt: "Lovely - let us start your booking enquiry. What is your name?" },
{ key: 'phone', prompt: "Thanks. What is the best phone number for Alongside to contact you?" },
{ key: 'email', prompt: "And your email address?" },
{ key: 'service', prompt: "What service do you need? Tap one or type your own.", chips: ['Companionship visit', 'Errands / shopping', 'Medical appointment', 'Pickup / outing by car', 'Quick Trial (first-time)', 'Something else'] },
{ key: 'datetime', prompt: "What date and time would you prefer (Eastern)? For example: 2026-12-24 10:00 a.m. Daytime 9-9 needs 4 hours notice; night 9-9 needs 24 hours." },
{ key: 'pickup', prompt: "Do you need pickup by car? Tap one, or type pickup details.", chips: ['Yes - pickup needed', 'No pickup needed', 'Not sure yet'] },
{ key: 'details', prompt: "Anything else we should know - starting area, accessibility needs, or who the support is for? Type it here, or type none." }
];
function startFlow() {
flow = 0;
enquiry = {};
addMsg(STEPS[0].prompt, 'bot');
setChips(['Cancel enquiry']);
input.focus();
}
function parseWhen(text) {
var m = text.match(/(\d{4})-(\d{1,2})-(\d{1,2})/);
var t = text.match(/(\d{1,2})(?::(\d{2}))?\s*(a\.?m\.?|p\.?m\.?)/i);
if (!m || !t) return null;
var hour = parseInt(t[1], 10) % 12;
if (/p/i.test(t[3])) hour += 12;
return { date: new Date(+m[1], +m[2] - 1, +m[3], hour, +(t[2] || 0)), hour: hour };
}
function responsePromise(text) {
var parsed = parseWhen(text || '');
if (!parsed) return PROMISE;
var hours = (parsed.date - new Date()) / 3600000;
if (hours <= 24) return "Because your booking is within 24 hours, our team will reach out within 4 hours.";
return "Because your booking is after 24 hours, our team will reach out within 24 hours.";
}
function noticeWarning(text) {
var parsed = parseWhen(text);
if (!parsed) return '';
var hours = (parsed.date - new Date()) / 3600000;
var night = parsed.hour >= 21 || parsed.hour < 9;
if (night && hours < 24) return "Heads-up: that is a night request (9 p.m.-9 a.m.) with less than 24 hours notice, so Alongside may need to reschedule or decline it. You can still send the enquiry and we will contact you.";
if (!night && hours < 4) return "Heads-up: that is less than the 4 hours notice we ask for daytime requests, so Alongside may need to reschedule it. You can still send the enquiry and we will contact you.";
return '';
}
function finishFlow() {
flow = null;
var summary = "Name: " + enquiry.name + "\nPhone: " + enquiry.phone + "\nEmail: " + enquiry.email + "\nService: " + enquiry.service + "\nPreferred date/time (Eastern): " + enquiry.datetime + "\nPickup need: " + enquiry.pickup + "\nDetails: " + enquiry.details;
addMsg("Here is your enquiry:\n" + summary + "\n\nThis is not a confirmed booking. Alongside will review it personally (manual approval) and contact you to confirm details, pricing, and availability. " + responsePromise(enquiry.datetime) + " For anything urgent, call " + PHONE + ".", 'bot');
setChips(['Send enquiry', 'Start again', 'Pricing', 'Contact']);
enquiry.summary = summary;
}
function sendEnquiry() {
if (!enquiry.summary) { addMsg('Please complete the booking enquiry first.', 'bot'); return; }
addMsg('Sending your enquiry...', 'bot');
var data = new FormData();
data.append('access_key', ACCESS_KEY);
data.append('subject', 'New Alongside Companion website chat / booking request');
data.append('from_name', 'Alongside Companion Website');
data.append('source', 'Website chat agent');
data.append('name', enquiry.name);
data.append('phone', enquiry.phone);
data.append('email', enquiry.email);data.append('replyto', enquiry.email);
data.append('service', enquiry.service);
data.append('preferred_date_time', enquiry.datetime);
data.append('pickup_need', enquiry.pickup);
data.append('message', enquiry.summary);
data.append('botcheck', '');
fetch(ENDPOINT, { method: 'POST', body: data })
.then(function (r) { return r.json(); })
.then(function (result) {
if (!result.success) throw new Error(result.message || 'Send failed');
addMsg("Thank you for choosing Alongside. Your request has been submitted. Your enquiry was sent to " + EMAIL + ". This is not auto-confirmed: Alongside will review it personally and contact you to confirm. " + responsePromise(enquiry.datetime) + " For anything urgent, call " + PHONE + ". You can also pick a time on Calendly with the button above.", 'bot');
mainChips();
})
.catch(function () {
addMsg("Sorry, that did not send. Please email " + EMAIL + " or call " + PHONE + ", or use the Calendly button above.", 'bot');
mainChips();
});
}
function handle(raw) {
var text = (raw || '').trim();
if (!text) return;
addMsg(text, 'user');
var low = text.toLowerCase();
if (low === 'cancel enquiry') { flow = null; addMsg('No problem - enquiry cancelled. Ask me anything, or tap a chip.', 'bot'); mainChips(); return; }
if (flow !== null) {
var step = STEPS[flow];
if (step.key === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text)) { addMsg('That email looks incomplete - please check it and try again.', 'bot'); return; }
if (step.key === 'phone' && text.replace(/\D/g, '').length < 7) { addMsg('That phone number looks too short - please check it and try again.', 'bot'); return; }
enquiry[step.key] = text;
if (step.key === 'datetime') { var w = noticeWarning(text); if (w) addMsg(w, 'bot'); }
flow += 1;
if (flow >= STEPS.length) { finishFlow(); return; }
addMsg(STEPS[flow].prompt, 'bot');
setChips((STEPS[flow].chips || []).concat(['Cancel enquiry']));
return;
}
if (low === 'send enquiry') { sendEnquiry(); return; }
if (low === 'start again' || /book|enquire|enquiry|schedule|request/.test(low)) { startFlow(); return; }
addMsg(replyFor(text), 'bot');
mainChips();
}
openBtn.addEventListener('click', function () {
var open = panel.classList.toggle('open');
openBtn.setAttribute('aria-expanded', String(open));
openBtn.textContent = open ? 'Close chat' : 'Chat';
if (open && !started) {
started = true;
addMsg("Hello, I am the Alongside chat agent. I can answer pricing and service questions, explain our 24/7 notice rules, and start a booking enquiry. Nothing is auto-confirmed - Alongside reviews every request personally and contacts you to confirm. " + PROMISE, 'bot');
mainChips();
}
if (open) input.focus();
});
form.addEventListener('submit', function (e) {
e.preventDefault();
var v = input.value;
input.value = '';
handle(v);
});
})();
