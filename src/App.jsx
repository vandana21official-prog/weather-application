import { useState, useEffect } from "react";

import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import Loading from "./components/Loading";
import ErrorMessage from "./components/ErrorMessage";

import { getWeather } from "./services/weatherApi";

import "./App.css";

function App() {
  const [city, setCity] = useState("Bengaluru");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      setLoading(true);
      setError("");
      setWeather(null);

      try {
        const data = await getWeather(
          city,
          controller.signal
        );

        setWeather(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => controller.abort();
  }, [city]);

  return (
    <main className="app">
      <div className="weather-container">
        <header className="header">
          <h1>🌤️ WeatherNow</h1>
          <p>Discover the weather in your city</p>
        </header>

        <SearchBar onSearch={setCity} />

        {loading && <Loading />}

        {!loading && error && (
          <ErrorMessage message={error} />
        )}

        {!loading && weather && !error && (
          <WeatherCard weather={weather} />
        )}

        <footer>
          Powered by OpenWeather API
        </footer>
      </div>
    </main>
  );
}

export default App;