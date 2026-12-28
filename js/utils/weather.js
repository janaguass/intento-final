// Clave de acceso al servicio del tiempo (WeatherAPI) para pedir los datos actuales
const API_KEY = "551c4e3dee114000ac4114709261212";

// Función principal que prepara y arranca el widget del clima en la cabecera
export default function getWeather() {
  // Busca el hueco donde se va a pintar el tiempo
  const widget = document.getElementById("weather-widget");
  if (!widget) return; // Si esta página no tiene el widget, no hace nada

  // Si el navegador no soporta ubicación, muestra Barcelona sin temperatura real
  if (!navigator.geolocation) {
    renderWeather(widget, {
      city: "Barcelona",
      temp: "--",
      icon: "",
      alt: "Clima"
    });
    return;
  }

  // Pide permiso para usar tu ubicación actual
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      // Si aceptas, toma latitud y longitud y consulta el tiempo de tu zona
      const { latitude, longitude } = position.coords;
      await fetchAndRender(widget, `${latitude},${longitude}`);
    },
    async () => {
      // Si rechazas el permiso o falla, usa Barcelona como respaldo
      await fetchAndRender(widget, "Barcelona");
    }
  );
}

// Pide los datos del tiempo a internet y llama a la función que los dibuja
async function fetchAndRender(widget, query) {
  try {
    // Monta la dirección de consulta y protege el texto de la ciudad/coordenadas
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=no`;
    const response = await fetch(url); // Espera la respuesta del servidor
    if (!response.ok) throw new Error("Error al consultar WeatherAPI");

    const data = await response.json(); // Convierte la respuesta en datos usables

    // Ajusta el icono por si viene sin "https:" al principio
    renderWeather(widget, {
      city: data.location.name,
      temp: Math.round(data.current.temp_c), // Redondea los grados para no ver decimales
      icon: data.current.condition.icon.startsWith("//")
        ? `https:${data.current.condition.icon}`
        : data.current.condition.icon,
      alt: data.current.condition.text
    });
  } catch (error) {
    // Si no hay internet o falla el servicio, avisa en consola y en el widget
    console.error("Error en el widget del clima:", error);
    widget.innerHTML = `<span class="weather-error">Clima no disponible</span>`;
  }
}

// Pinta dentro del widget la temperatura, el icono y el nombre de la ciudad
function renderWeather(widget, { city, temp, icon, alt }) {
  widget.innerHTML = `
    <div class="weather-top">
      ${icon ? `<img src="${icon}" alt="${alt}" class="weather-icon" width="28" height="28" />` : ""}
      <span class="weather-temp">${temp}°C</span>
    </div>
    <span class="weather-city">${city}</span>
  `;
}