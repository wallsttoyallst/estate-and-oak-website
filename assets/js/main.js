/* Estate & Oak — site behavior */

/* ------------------------------------------------------------------
   BOOKING LINK — placeholder.
   When the Aryeo landing page is live, replace the URL below and every
   "Book Now" button across the site updates automatically.
------------------------------------------------------------------- */
const ARYEO_BOOKING_URL = "https://booking.estateandoak.com"; // TODO: replace with real Aryeo URL

document.querySelectorAll("[data-book]").forEach((el) => {
  el.setAttribute("href", ARYEO_BOOKING_URL);
  el.setAttribute("target", "_blank");
  el.setAttribute("rel", "noopener");
});

/* Sticky header */
const header = document.querySelector(".site-header");
const onScroll = () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Mobile nav */
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.classList.remove("open");
    })
  );
}

/* Reveal on scroll */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

/* Current year */
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});
