"use strict";

// Mobile navigation with accessible state.
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
  menuToggle.setAttribute("aria-label", expanded ? "Open navigation" : "Close navigation");
  navLinks.classList.toggle("is-open", !expanded);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

// Typing effect. Reduced-motion users receive a static title.
const titleElement = document.getElementById("typed-title");
const titles = ["Full-Stack Software Developer", "Python Backend Developer", "Web Application Developer"];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!reduceMotion) {
  let titleIndex = 0;
  let characterIndex = titles[0].length;
  let deleting = true;

  function typeTitle() {
    const current = titles[titleIndex];
    if (deleting) {
      characterIndex--;
      titleElement.textContent = current.slice(0, Math.max(0, characterIndex));
      if (characterIndex <= 0) {
        deleting = false;
        titleIndex = (titleIndex + 1) % titles.length;
        window.setTimeout(typeTitle, 350);
        return;
      }
    } else {
      const next = titles[titleIndex];
      characterIndex++;
      titleElement.textContent = next.slice(0, characterIndex);
      if (characterIndex >= next.length) {
        deleting = true;
        window.setTimeout(typeTitle, 1700);
        return;
      }
    }
    window.setTimeout(typeTitle, deleting ? 38 : 65);
  }
  window.setTimeout(typeTitle, 1800);
}

// Footer year.
document.getElementById("current-year").textContent = new Date().getFullYear();
