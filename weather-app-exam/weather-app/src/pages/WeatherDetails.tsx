import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import type { WeatherData } from "../types/weather";
const API_KEY = "YOUR_API_KEY";

const WeatherDetails = () => {
  const { city } = useParams();

  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get<WeatherData>(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}`
        );

        setWeather(response.data);
      } catch {
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [city]);

  if (loading) return <h2>Loading...</h2>;
  if (error) return <h2>{error}</h2>;
  if (!weather) return null;

  return (
    <div className="details-container">
      <h1>{weather.name}</h1>
      <h3>{weather.sys.country}</h3>

      <p>
        Temperature: {(weather.main.temp - 273.15).toFixed(1)}°C
      </p>

      <p>
        Feels Like: {(weather.main.feels_like - 273.15).toFixed(1)}°C
      </p>

      <p>
        Min Temp: {(weather.main.temp_min - 273.15).toFixed(1)}°C
      </p>

      <p>
        Max Temp: {(weather.main.temp_max - 273.15).toFixed(1)}°C
      </p>

      <p>Humidity: {weather.main.humidity}%</p>

      <p>Pressure: {weather.main.pressure} hPa</p>

      <p>Wind Speed: {weather.wind.speed} m/s</p>

      <p>
        Sunrise:{" "}
        {new Date(weather.sys.sunrise * 1000).toLocaleTimeString()}
      </p>

      <p>
        Sunset:{" "}
        {new Date(weather.sys.sunset * 1000).toLocaleTimeString()}
      </p>
    </div>
  );
};

export default WeatherDetails;