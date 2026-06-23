import { Link } from "react-router-dom";
import type { WeatherData } from "../types/weather";

interface Props {
  weather: WeatherData;
}

const WeatherCard = ({ weather }: Props) => {
  return (
    <Link
      to={`/weather/${weather.name}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >
      <div className="card">
        <img
          src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
          alt={weather.weather[0].main}
        />

        <h2>{weather.name}</h2>
        <h4>{weather.sys.country}</h4>

        <p>
          Temperature: {(weather.main.temp - 273.15).toFixed(1)}°C
        </p>

        <p>{weather.weather[0].main}</p>

        <p>Humidity: {weather.main.humidity}%</p>

        <p>Wind: {weather.wind.speed} m/s</p>
      </div>
    </Link>
  );
};

export default WeatherCard;