// OWNER: Alongside Calendly page. Update here if the public scheduling link changes.
const BOOKING_URL = "https://calendly.com/alongsidecompanion-info/alongside-support";

const menuButton = document.querySelector(".menu-button");
const mainNav = document.querySelector(".main-nav");
const bookingButton = document.querySelector("#booking-button");
const calendarEmbed = document.querySelector("#calendar-embed");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  mainNav.classList.toggle("open", !isOpen);
});

mainNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    mainNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

const hasBookingLink = BOOKING_URL.startsWith("https://");
if (hasBookingLink) {
  bookingButton.href = BOOKING_URL;
  bookingButton.target = "_blank";
  bookingButton.rel = "noopener";

  const scheduler = document.createElement("iframe");
  scheduler.src = BOOKING_URL;
  scheduler.title = "Alongside scheduling calendar";
  scheduler.loading = "lazy";
  calendarEmbed.replaceChildren(scheduler);
} else {
  bookingButton.addEventListener("click", (event) => {
    event.preventDefault();
    calendarEmbed.focus();
    calendarEmbed.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  calendarEmbed.tabIndex = -1;
}

document.querySelector("#year").textContent = new Date().getFullYear();

if (window.location.hash === "#thanks") {
  document.querySelector("#thanks").focus();
}

// Pricing only.
(function () {
  var pricing = document.createElement('section');
  pricing.id = 'pricing';
  pricing.className = 'section shell';
  pricing.innerHTML =
    '<div class="section-heading"><p class="eyebrow">Pricing</p>' +
    '<h2>Pricing</h2></div>' +
    '<div class="service-grid">' +
    '<article class="service-card"><p class="option-label">Quick Trial (first-time)</p><h3>2 hours \u2014 $39 + HST</h3><p>First 10 km are included. Just 75¢ per km beyond that.</p></article>' +
    '<article class="service-card"><p class="option-label">Companion and errands with car</p><h3>$45/hour</h3></article>' +
    '<article class="service-card"><p class="option-label">Medical / hospital accompaniment</p><h3>$50/hour</h3></article>' +
    '<article class="service-card"><p class="option-label">Appointment package</p><h3>Up to 3 hours \u2014 $139 + HST</h3></article>' +
    '</div>';
  var memberships = document.querySelector('#memberships, .membership-section, #membership');
  if (memberships && memberships.parentNode) {
    memberships.parentNode.insertBefore(pricing, memberships);
  }
  var prices = { Essentials: '$649 + HST/month', Plus: '$799 + HST/month', Complete: '$949 + HST/month' };
  document.querySelectorAll('.membership-card').forEach(function (card) {
    Object.keys(prices).forEach(function (name) {
      if (card.textContent.indexOf(name) !== -1 && card.textContent.indexOf(prices[name]) === -1) {
        var p = document.createElement('p');
        p.className = 'plan-visits';
        p.innerHTML = '<strong>' + prices[name] + '</strong>';
        card.appendChild(p);
      }
    });
  });
})();

// Prepared chat + booking widget (free Calendly + Web3Forms).
// Branch only: do not merge/publish until Amish gives final approval in chat.
const alongsideChatWidget = document.createElement("script");
alongsideChatWidget.src = "chat-widget.js";
alongsideChatWidget.defer = true;
document.body.appendChild(alongsideChatWidget);

// Alongside PWA: install prompt, app navigation, service worker.
const alongsidePwa = document.createElement("script");
alongsidePwa.src = "pwa.js";
alongsidePwa.defer = true;
document.body.appendChild(alongsidePwa);
