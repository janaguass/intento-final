// Trae la lista de cheatsheets (nombre, icono y enlace) desde la carpeta de datos
import { cheatsheets } from '../data/cheatsheets.js';

// Esta función se encarga de "dibujar" las tarjetas de las cheatsheets en el HTML
export default function CheatsheetsList() {
  // Busca en la página el sitio donde van las tarjetas (el elemento con id="cheatsheets")
  const container = document.getElementById("cheatsheets");

  // Si estamos en una página que no tiene esa sección (por ejemplo, Contacto),
  // se detiene aquí para que no salte ningún error
  if (!container) return;

  // Recorre cada elemento de la lista, lo convierte en el HTML de una tarjeta
  // y al final lo junta todo en un solo bloque para meterlo dentro del contenedor
  container.innerHTML = cheatsheets
    .map((sheet) => {
      return `
        <a href="${sheet.link}" class="cheatsheet-card">
          <img src="${sheet.icon}" alt="${sheet.name}" />
          <span>${sheet.name}</span>
        </a>
      `;
    })
    .join(""); // Quita las comas que saldrían entre tarjeta y tarjeta al unirlas
}