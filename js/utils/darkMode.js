// Controla el cambio entre modo claro y modo oscuro, y recuerda tu elección
export default function DarkMode() {
  // Busca el botón del tema en la cabecera
  const darkModeBtn = document.getElementById("dark-mode-btn");

  // Si la página no tiene ese botón, no hace nada y evita errores
  if (!darkModeBtn) return;

  // Al cargar la página, revisa si antes habías guardado el modo oscuro
  if (localStorage.getItem("darkMode") === "enabled") {
    document.body.classList.add("dark-mode"); // Activa los colores oscuros en el CSS
    darkModeBtn.textContent = "☀️"; // Cambia el icono para indicar que puedes volver a claro
  } else if (localStorage.getItem("darkMode") === "disabled") {
    darkModeBtn.textContent = "🌙"; // Mantiene la luna si habías dejado el modo claro
  }

  // Cada vez que haces clic en el botón, alterna entre claro y oscuro
  darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // Guarda la preferencia en el navegador para que se mantenga al cambiar de página
    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("darkMode", "enabled");
      darkModeBtn.textContent = "☀️";
    } else {
      localStorage.setItem("darkMode", "disabled");
      darkModeBtn.textContent = "🌙";
    }
  });
}