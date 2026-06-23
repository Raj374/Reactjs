import { useEffect, useState } from "react";

interface WeatherData {
  name: string;
  main: {
    temp: number;
    humidity: number;
    feels_like: number;
    temp_max: number;
    temp_min: number;
  };
  weather: {
    main: string;
    description: string;
    icon: string;
  }[];
  wind: {
    speed: number;
  };
}

function App() {
  const [city, setCity] = useState("Surat");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error(data.message);
      }

      setWeather(data);
    } catch (error) {
      setError("City not found!");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, []);

  const getBackground = () => {
    if (!weather)
      return "from-slate-900 via-blue-900 to-slate-950";

    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes("clear"))
      return "from-orange-400 via-yellow-500 to-orange-600";

    if (condition.includes("cloud"))
      return "from-slate-500 via-slate-700 to-slate-900";

    if (condition.includes("rain"))
      return "from-blue-700 via-slate-800 to-slate-950";

    if (condition.includes("thunder"))
      return "from-purple-700 via-slate-900 to-black";

    return "from-cyan-600 via-blue-800 to-slate-950";
  };

  return (
    <div
      className={`min-h-screen bg-gradient-to-br ${getBackground()} transition-all duration-700`}
    >
      <div className="container mx-auto px-4 py-10">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-5xl md:text-6xl font-bold text-white">
            Weather Dashboard
          </h1>
          <p className="text-white/80 mt-3 text-lg">
            Real Time Weather Forecast
          </p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-10">
          <div className="flex gap-3 bg-white/10 backdrop-blur-xl p-3 rounded-2xl border border-white/20">
            <input
              type="text"
              placeholder="Search city..."
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  fetchWeather();
                }
              }}
              className="flex-1 bg-transparent outline-none text-white placeholder-white/70 px-4"
            />

            <button
              onClick={fetchWeather}
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl text-white font-semibold transition"
            >
              Search
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex justify-center py-10">
            <div className="w-14 h-14 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="max-w-xl mx-auto bg-red-500/20 border border-red-400 rounded-xl p-4 text-center text-white">
            {error}
          </div>
        )}

        {/* Weather */}
        {weather && !loading && (
          <div className="max-w-6xl mx-auto grid lg:grid-cols-3 gap-6">

            {/* Main Card */}
            <div className="lg:col-span-2 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

              <div className="flex flex-col md:flex-row items-center justify-between">

                <div>
                  <h2 className="text-4xl font-bold text-white">
                    {weather.name}
                  </h2>

                  <p className="text-white/70 text-lg capitalize mt-2">
                    {weather.weather[0].description}
                  </p>

                  <h3 className="text-8xl font-bold text-white mt-6">
                    {Math.round(weather.main.temp)}°
                  </h3>

                  <p className="text-white/80 mt-2">
                    Feels Like {Math.round(weather.main.feels_like)}°
                  </p>
                </div>

                <img
                  src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`}
                  alt="weather"
                  className="w-56 h-56 drop-shadow-2xl"
                />
              </div>
            </div>

            {/* Summary */}
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl">

              <h3 className="text-2xl font-bold text-white mb-6">
                Today's Summary
              </h3>

              <div className="space-y-5 text-white">

                <div className="flex justify-between">
                  <span>Humidity</span>
                  <span>{weather.main.humidity}%</span>
                </div>

                <div className="flex justify-between">
                  <span>Wind Speed</span>
                  <span>{weather.wind.speed} m/s</span>
                </div>

                <div className="flex justify-between">
                  <span>Max Temp</span>
                  <span>{weather.main.temp_max}°C</span>
                </div>

                <div className="flex justify-between">
                  <span>Min Temp</span>
                  <span>{weather.main.temp_min}°C</span>
                </div>

              </div>
            </div>

            {/* Bottom Cards */}
            <div className="bg-cyan-500 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="text-lg">Humidity</h4>
              <p className="text-5xl font-bold mt-3">
                {weather.main.humidity}%
              </p>
            </div>

            <div className="bg-purple-500 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="text-lg">Wind Speed</h4>
              <p className="text-5xl font-bold mt-3">
                {weather.wind.speed}
              </p>
            </div>

            <div className="bg-orange-500 rounded-3xl p-6 text-white shadow-xl">
              <h4 className="text-lg">Feels Like</h4>
              <p className="text-5xl font-bold mt-3">
                {Math.round(weather.main.feels_like)}°
              </p>
            </div>

          </div>
        )}

        <div className="text-center mt-10 text-white/70">
          Powered by OpenWeather API
        </div>
      </div>
    </div>
  );
}

export default App;