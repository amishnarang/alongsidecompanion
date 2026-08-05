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
