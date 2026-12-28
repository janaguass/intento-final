// Trae la lista de recursos agrupados por categoría (Documentación, Aprendizaje, etc.)
import { resources } from '../data/resources.js';

// Crea las pestañas y las tarjetas de recursos en la página de Recursos,
// y hace que al pulsar una pestaña cambie el contenido visible.
export default function resourcesGenerator() {
  // Busca los dos huecos del HTML donde irán las pestañas y los paneles
  const tabsContainer = document.getElementById("resources-tabs");
  const panelsContainer = document.getElementById("resources-panels");

  // Si estamos en otra página sin esos huecos o la lista está vacía, sale sin dar error
  if (!tabsContainer || !panelsContainer || !Array.isArray(resources) || resources.length === 0) {
    return;
  }

  // 1. Pinta los botones de pestañas (el primero empieza marcado como activo)
  tabsContainer.innerHTML = resources
    .map((group, index) => {
      const isActive = index === 0;
      return `
        <button
          type="button"
          class="resource-tab ${isActive ? "active" : ""}"
          role="tab"
          aria-selected="${isActive}"
          data-index="${index}"
        >
          ${group.category}
        </button>
      `;
    })
    .join("");

  // 2. Pinta el contenido de cada pestaña con sus tarjetas de enlaces
  panelsContainer.innerHTML = resources
    .map((group, index) => {
      const isActive = index === 0;
      const cardsHtml = group.items
        .map(
          (item) => `
            <article class="resource-card">
              <h3>${item.title}</h3>
              <p>${item.note}</p>
              <!-- target="_blank" abre en pestaña nueva; rel=... protege al abrir enlaces externos -->
              <a href="${item.url}" target="_blank" rel="noopener noreferrer">
                Visitar recurso →
              </a>
            </article>
          `
        )
        .join("");

      return `
        <div
          class="resource-panel ${isActive ? "active" : ""}"
          role="tabpanel"
          data-index="${index}"
          ${isActive ? "" : "hidden"}
        >
          <div class="resources-grid">
            ${cardsHtml}
          </div>
        </div>
      `;
    })
    .join("");

  // 3. Activa el comportamiento de clic para cambiar de pestaña
  const tabs = tabsContainer.querySelectorAll(".resource-tab");
  const panels = panelsContainer.querySelectorAll(".resource-panel");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetIndex = tab.dataset.index; // Número de la pestaña pulsada

      // Marca solo la pestaña elegida como activa (y actualiza su estado para accesibilidad)
      tabs.forEach((btn) => {
        const selected = btn.dataset.index === targetIndex;
        btn.classList.toggle("active", selected);
        btn.setAttribute("aria-selected", String(selected));
      });

      // Muestra solo el panel que corresponde a esa pestaña y oculta el resto
      panels.forEach((panel) => {
        const isTarget = panel.dataset.index === targetIndex;
        panel.classList.toggle("active", isTarget);
        panel.hidden = !isTarget;
      });
    });
  });
}