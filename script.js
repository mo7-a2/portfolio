// Mobile navigation menu
// On phones the nav links are hidden by CSS (display: none). Adding the class "open"
// to the menu makes the CSS show them again; removing it hides them.

const menuButton = document.querySelector(".menu-toggle"); // the hamburger <button>
const navLinks = document.querySelector(".nav-links"); // the container that holds the links

// One place that opens/closes the menu, so every trigger behaves the same way.
// classList.toggle(name, force): force = true adds the class, false removes it.
// aria-expanded tells screen readers whether the menu is currently open.
function setMenu(open) {
  navLinks.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
}

// Clicking the hamburger flips the menu: open it if it is closed, close it if it is open.
menuButton.addEventListener("click", () => {
  setMenu(!navLinks.classList.contains("open"));
});

// Close the menu after a link is chosen, so it does not cover the section the visitor just picked.
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => setMenu(false));
});

// Keyboard support: Esc closes an open menu and gives focus back to the button.
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
