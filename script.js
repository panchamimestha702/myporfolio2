// Mobile navigation menu
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", () => {
  const isOpen = navbar.classList.toggle("open");
  menuBtn.textContent = isOpen ? "✕" : "☰";
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu after choosing a section
document.querySelectorAll("#navbar a").forEach((link) => {
  link.addEventListener("click", () => {
    navbar.classList.remove("open");
    menuBtn.textContent = "☰";
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Update footer year automatically
document.getElementById("year").textContent = new Date().getFullYear();

// Highlight the navigation item and right-side dot for the visible section
const pageSections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#navbar a");
const dots = document.querySelectorAll(".side-dots a");

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const currentId = entry.target.id;

    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${currentId}`);
    });

    dots.forEach((dot) => {
      dot.classList.toggle("active", dot.getAttribute("href") === `#${currentId}`);
    });
  });
}, { threshold: 0.45 });

pageSections.forEach((section) => sectionObserver.observe(section));
