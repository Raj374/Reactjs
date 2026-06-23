import { useState } from "react";
import axios from "axios";
import WeatherCard from "../components/WeatherCard";
import type { WeatherData } from "../types/weather";

const API_KEY = "YOUR_API_KEY";

const Home = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const fetchWeather = async () => {
    if (!city.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await axios.get<WeatherData>(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
      );

      setWeather(response.data);
    } catch {
      setError("Failed to fetch data");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <h1>Weather Dashboard</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search City"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button onClick={fetchWeather}>Search</button>
      </div>

      <p>Examples: Surat, Ahmedabad, Mumbai, Delhi</p>

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      {weather && (
        <div className="weather-grid">
          <WeatherCard weather={weather} />
        </div>
      )}
    </div>
  );
};

export default Home;