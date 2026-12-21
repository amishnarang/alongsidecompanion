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

// Pricing, hours, areas, trust wording, and booking updates (2026-12-21).
(function () {
  var pricing = document.createElement('section');
  pricing.id = 'pricing';
  pricing.className = 'section shell';
  pricing.innerHTML =
    '<div class="section-heading"><p class="eyebrow">Pricing</p>' +
    '<h2>Clear pricing, no surprises</h2>' +
    '<p>Start with a trial visit, book support as needed, or choose a monthly membership.</p></div>' +
    '<div class="service-grid">' +
    '<article class="service-card"><p class="option-label">Trial visit</p><h3>2 hours \u2014 $79 + HST</h3><p>A first visit to meet your companion and see how Alongside fits.</p></article>' +
    '<article class="service-card"><p class="option-label">Companion and errands with car</p><h3>$45/hour</h3><p>Companion support and errands with car. 2-hour minimum.</p></article>' +
    '<article class="service-card"><p class="option-label">Medical / hospital accompaniment</p><h3>$50/hour</h3><p>Medical and hospital accompaniment, including waiting time. 2-hour minimum.</p></article>' +
    '<article class="service-card"><p class="option-label">Appointment package</p><h3>Up to 3 hours \u2014 $139 + HST</h3><p>For longer appointments. Extra time is $25 per 30 minutes.</p></article>' +
    '</div>' +
    '<p class="membership-note"><strong>Hours:</strong> Weekdays after 5:00 PM, with full coverage on weekends. Other times may be flexible by arrangement, and a companion may be assigned.</p>' +
    '<p class="membership-note"><strong>Areas:</strong> Toronto and the GTA, including Downtown, within an 80 km radius of our North York home base.</p>' +
    '<p class="membership-note">Alongside provides non-medical companion support only \u2014 not nursing, PSW, or personal care. We offer door-to-door presence, help with walkers and belongings, and family updates with permission.</p>';
  var memberships = document.querySelector('#memberships, .membership-section, #membership');
  if (memberships && memberships.parentNode) {
    memberships.parentNode.insertBefore(pricing, memberships);
  } else if (document.querySelector('main')) {
    document.querySelector('main').appendChild(pricing);
  }
  var scheduleLink = document.querySelector('header nav a[href="#schedule"], .site-nav a[href="#schedule"]');
  if (scheduleLink && !document.querySelector('header nav a[href="#pricing"]')) {
    var pricingLink = document.createElement('a');
    pricingLink.href = '#pricing';
    pricingLink.textContent = 'Pricing';
    scheduleLink.parentNode.insertBefore(pricingLink, scheduleLink);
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
  document.querySelectorAll('.membership-note').forEach(function (note) {
    if (note.textContent.indexOf('Unused visits expire') !== -1 && note.textContent.indexOf('up to 2 hours') === -1) {
      note.textContent += ' Each membership visit is up to 2 hours, and unused visits expire monthly.';
    }
  });
  document.querySelectorAll('p').forEach(function (p) {
    if (p.textContent.indexOf('Other GTA locations may be available') !== -1) {
      p.textContent = 'Toronto and the GTA, including Downtown Toronto, within an 80 km radius of our North York home base. Other locations within that radius may be available by appointment.';
    }
  });
  var operatingNote = document.querySelector('.operating-note');
  if (operatingNote) {
    operatingNote.innerHTML = '<strong>Hours:</strong> Weekdays after 5:00 PM, with full coverage on weekends. Other times may be flexible by arrangement, and a companion may be assigned. Advance scheduling is preferred.';
  }
  document.querySelectorAll('h3, p').forEach(function (el) {
    if (el.textContent.trim() === 'Choose an Available Time') el.textContent = 'Book by Request Form, Phone, or Email';
    if (el.textContent.indexOf('View the calendar and select a time') !== -1) {
      el.textContent = 'Send the request form below, call us, or email us. We will follow up personally to confirm availability.';
    }
  });
  var calendarEmbed = document.querySelector('#calendar-embed');
  if (calendarEmbed) {
    calendarEmbed.innerHTML = '<p><strong>Book by request form, call, or email</strong></p><p>Send the request form below, call (647) 806-3180, or email info@alongsidecompanion.com and we will follow up to confirm.</p>';
  }
  var bookingButton = document.querySelector('#booking-button');
  if (bookingButton) {
    bookingButton.textContent = 'Send a Request';
    bookingButton.setAttribute('href', '#request-form');
  }
})();
