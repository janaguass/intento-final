
 export default function Menu() {
  const hamburger = document.getElementById("hamburger");
  const nav = document.querySelector(".nav");

  // Evita errores en páginas que no incluyan alguno de estos elementos
  if (!hamburger || !nav) return;

  const closeMenu = () => {
    hamburger.classList.remove("active");
    nav.classList.remove("active");
  };

  // Abre o cierra el menú al pulsar la hamburguesa
  hamburger.addEventListener("click", (event) => {
    // Evita que este mismo clic dispare el listener de document
    event.stopPropagation();
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
  });

  // Cierra el menú al seleccionar un enlace de navegación
  const navLinks = nav.querySelectorAll("a");
  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Cierra el menú si se pulsa en cualquier otra parte de la pantalla
  document.addEventListener("click", (event) => {
    const isMenuOpen = nav.classList.contains("active");
    if (!isMenuOpen) return;

    const clickedInsideNav = nav.contains(event.target);
    const clickedHamburger = hamburger.contains(event.target);

    if (!clickedInsideNav && !clickedHamburger) {
      closeMenu();
    }
  });

  // Extra de accesibilidad: cierra también con Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });
}