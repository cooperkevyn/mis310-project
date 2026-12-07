const menuButton = document.querySelector(".menu-toggle");
const cornerMenu = document.querySelector(".corner-menu");

function setMenuOpen(isOpen) {
  if (!menuButton || !cornerMenu) return;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close site menu" : "Open site menu");
  cornerMenu.setAttribute("aria-hidden", String(!isOpen));
  cornerMenu.inert = !isOpen;
}

if (menuButton && cornerMenu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  cornerMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setMenuOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuButton.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (
      menuButton.getAttribute("aria-expanded") === "true" &&
      !cornerMenu.contains(event.target) &&
      !menuButton.contains(event.target)
    ) setMenuOpen(false);
  });
}

const noteButton = document.querySelector("#physics-note-button");
const physicsNote = document.querySelector("#physics-note");

if (noteButton && physicsNote) {
  noteButton.addEventListener("click", () => {
    const isHidden = physicsNote.classList.toggle("is-hidden");
    noteButton.textContent = isHidden
      ? "show the physics connection"
      : "hide the physics connection";
    noteButton.setAttribute("aria-expanded", String(!isHidden));
  });
}
