const noteButton = document.querySelector("#physics-note-button");
const physicsNote = document.querySelector("#physics-note");

noteButton.addEventListener("click", function () {
  const isHidden = physicsNote.classList.toggle("is-hidden");

  noteButton.textContent = isHidden
    ? "show the physics connection"
    : "hide the physics connection";
  noteButton.setAttribute("aria-expanded", String(!isHidden));
});
