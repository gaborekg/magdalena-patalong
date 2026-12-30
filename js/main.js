// 1. Mobile menu: the button toggles a class on <html>, CSS does the rest
const root = document.documentElement;
const menuButton = document.querySelector(".menu-button");

function setMenu(open) {
  if (!menuButton) return; // Impressum and Datenschutz have no header
  root.classList.toggle("menu-open", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Menü schließen" : "Menü öffnen");
}
menuButton?.addEventListener("click", () => setMenu(!root.classList.contains("menu-open")));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});
// Close the menu when the window becomes wide enough for the desktop layout
matchMedia("(min-width: 768px)").addEventListener("change", () => setMenu(false));

// 2. Accordion: opening one item closes the others
document.querySelectorAll(".accordion").forEach((accordion) => {
  const items = accordion.querySelectorAll("details");
  items.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) items.forEach((other) => { if (other !== item) other.open = false; });
    });
  });
});

// 3. Testimonial slider: only the slide with "is-active" is shown
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(step) {
  slides[current].classList.remove("is-active");
  current = (current + step + slides.length) % slides.length;
  slides[current].classList.add("is-active");
}
document.querySelector(".arrow.prev")?.addEventListener("click", () => showSlide(-1));
document.querySelector(".arrow.next")?.addEventListener("click", () => showSlide(1));

// 4. Contact form: opens the visitor's email app with the message filled in.
//    A static website has no server that could send the message itself.
document.querySelector(".contact-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.target;
  const data = new FormData(form);
  const name = `${data.get("vorname")} ${data.get("nachname")}`;
  const subject = encodeURIComponent(`Nachricht von ${name}`);
  const body = encodeURIComponent(`${data.get("nachricht")}\n\n${name}\n${data.get("email")}`);
  window.location.href = `mailto:${form.dataset.mailto}?subject=${subject}&body=${body}`;
});

// 5. Fade content in when it scrolls into view
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll("main .text, main img, main h2").forEach((element) => {
  element.classList.add("fade");
  observer.observe(element);
});
