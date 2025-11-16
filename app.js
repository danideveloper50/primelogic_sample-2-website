// --------------- MOBILE NAV -----------------

const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.getElementById("nav-links");

if (navToggle && navLinks) {
  navToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  // Close nav when clicking a link (on mobile)
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
    });
  });
}

// --------------- FOOTER YEAR -----------------

const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// --------------- ACTIVE NAV LINK -------------

(function setActiveNavLink() {
  const nav = document.getElementById("nav-links");
  if (!nav) return;

  const links = nav.querySelectorAll("a");
  if (!links.length) return;

  const currentPath = window.location.pathname.split("/").pop() || "index.html";

  links.forEach(link => {
    const href = link.getAttribute("href");
    if (!href) return;

    const hrefFile = href.split("/").pop();
    if (hrefFile === currentPath) {
      link.style.color = "#ffffff";
      link.style.fontWeight = "600";
    }
  });
})();

// --------------- FORM HANDLER ----------------

function handleFormSubmit(e) {
  e.preventDefault();

  // You can later replace this with real AJAX or API call
  alert("Thank you! Your message has been sent to PrimeLogic. We will contact you shortly.");

  // Reset the form after submission
  if (e.target && typeof e.target.reset === "function") {
    e.target.reset();
  }
}

// Make handleFormSubmit available globally (for inline onsubmit)
window.handleFormSubmit = handleFormSubmit;
