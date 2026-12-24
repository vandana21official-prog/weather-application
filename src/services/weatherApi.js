const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

export async function getWeather(city, signal) {
  if (!API_KEY) {
    throw new Error("Weather API key is missing.");
  }

  const url =
    `https://api.openweathermap.org/data/2.5/weather` +
    `?q=${encodeURIComponent(city)}` +
    `&appid=${API_KEY}&units=metric`;

  const response = await fetch(url, { signal });

  if (response.status === 404) {
    throw new Error("City not found. Please try again.");
  }

  if (response.status === 401) {
    throw new Error("Invalid or inactive API key.");
  }

  if (response.status === 429) {
    throw new Error("API limit reached. Try again later.");
  }

  if (!response.ok) {
    throw new Error("Unable to fetch weather data.");
  }

  const data = await response.json();

  return data;
}