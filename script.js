// Seleccionamos los elementos
const hamburger = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobile");

// Escuchar click en el botón
hamburger.addEventListener("click", () => {
  // Alternar visibilidad del menú
  mobileMenu.classList.toggle("hidden");

  // Actualizar el aria-expanded para accesibilidad
  const isExpanded = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !isExpanded);
});



document.querySelectorAll("#mobile a").forEach(link => {
  link.addEventListener("click", () => {
    mobileMenu.classList.add("hidden");
    hamburger.setAttribute("aria-expanded", "false");
  });
});


