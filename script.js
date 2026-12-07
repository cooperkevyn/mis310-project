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

const sky = document.querySelector(".sky-map .hero-art");
const map = document.querySelector(".sky-map .map");

if (sky && map) {
  const preview = new Image();
  preview.src = "images/micro.webp";
  let overlay;

  map.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.ctrlKey || event.metaKey || event.shiftKey || event.altKey ||
        matchMedia("(prefers-reduced-motion: reduce)").matches || !sky.naturalWidth) return;
    if (overlay) {
      event.preventDefault();
      return;
    }

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const width = canvas.width = Math.min(1000, sky.clientWidth);
    const height = canvas.height = Math.round(width * sky.naturalHeight / sky.naturalWidth);
    if (!width || !height) return;
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;top:0;left:0;width:100%;height:auto;pointer-events:none";
    map.before(canvas);
    overlay = canvas;
    event.preventDefault();

    const reveal = link.getAttribute("href") === "research.html" && preview.naturalWidth > 0;
    const start = performance.now();
    function draw(now) {
      if (!canvas.isConnected) return;
      const progress = Math.min(1, (now - start) / 720);
      ctx.drawImage(sky, 0, 0, width, height);
      if (reveal) {
        const scale = Math.max(width / preview.naturalWidth, height / preview.naturalHeight);
        const w = preview.naturalWidth * scale;
        const h = preview.naturalHeight * scale;
        ctx.globalAlpha = progress;
        ctx.drawImage(preview, (width - w) / 2, (height - h) / 2, w, h);
        ctx.globalAlpha = 1;
      }
      // Drag strips of the current frame sideways, then let the detail settle.
      const strength = Math.min(1, progress / .2, (1 - progress) / .32);
      const bandHeight = Math.max(8, Math.round(height / 20));
      for (let row = 0; row < height; row += bandHeight) {
        const offset = Math.round(width * .22 * strength * Math.sin(row / bandHeight * 1.9 + progress * 4));
        const strip = Math.min(bandHeight, height - row);
        if (offset) ctx.drawImage(canvas, 0, row, width, strip, offset, row, width, strip);
      }
      if (progress < 1) requestAnimationFrame(draw);
      else location.assign(link.href);
    }
    requestAnimationFrame(draw);
  });

  window.addEventListener("pageshow", () => {
    overlay?.remove();
    overlay = undefined;
  });
}
