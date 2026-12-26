const API_KEY = "551c4e3dee114000ac4114709261212";

export default function getWeather() {
  const widget = document.getElementById("weather-widget");
  if (!widget) return;

  if (!navigator.geolocation) {
    renderWeather(widget, {
      city: "Barcelona",
      temp: "--",
      icon: "",
      alt: "Clima"
    });
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const { latitude, longitude } = position.coords;
      await fetchAndRender(widget, `${latitude},${longitude}`);
    },
    async () => {
      // Si el usuario deniega el permiso de ubicación, usamos una ciudad por defecto
      await fetchAndRender(widget, "Barcelona");
    }
  );
}

async function fetchAndRender(widget, query) {
  try {
    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodeURIComponent(query)}&aqi=no`;
    const response = await fetch(url);
    if (!response.ok) throw new Error("Error al consultar WeatherAPI");

    const data = await response.json();
    renderWeather(widget, {
      city: data.location.name,
      temp: Math.round(data.current.temp_c),
      icon: data.current.condition.icon.startsWith("//")
        ? `https:${data.current.condition.icon}`
        : data.current.condition.icon,
      alt: data.current.condition.text
    });
  } catch (error) {
    console.error("Error en el widget del clima:", error);
    widget.innerHTML = `<span class="weather-error">Clima no disponible</span>`;
  }
}

function renderWeather(widget, { city, temp, icon, alt }) {
  widget.innerHTML = `
    <div class="weather-top">
      ${icon ? `<img src="${icon}" alt="${alt}" class="weather-icon" width="28" height="28" />` : ""}
      <span class="weather-temp">${temp}°C</span>
    </div>
    <span class="weather-city">${city}</span>
  `;
}