import { useState, useEffect } from "react";
import WeatherCard from "./WeatherCard";
import Favorites from "./Favorites";

function WeatherDashboard() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites") || "[]")
  );
  const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

  const fetchWeather = async (cityName) => {
    if (!cityName) return;
    const normalizedCity = cityName.includes(",")
      ? cityName
      : `${cityName},IN`;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${normalizedCity}&units=metric&appid=${apiKey}`
      );

      const data = await res.json();
      console.log("API Data:", data);

      if (data.cod === 200) {
        setWeather({
          city: data.name,
          temp: data.main.temp,
          humidity: data.main.humidity,
          description: data.weather[0].description,
        });
      } else {
        setWeather(null);
        alert("City not found!");
      }
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  const handleSearch = () => {
    if (!city.trim()) return;
    fetchWeather(city);
  };

  const addFavorite = () => {
    if (city && !favorites.includes(city)) {
      const newFav = [...favorites, city];
      setFavorites(newFav);
      localStorage.setItem("favorites", JSON.stringify(newFav));
    }
  };

  const removeFavorite = (cityName) => {
    const newFav = favorites.filter((c) => c !== cityName);
    setFavorites(newFav);
    localStorage.setItem("favorites", JSON.stringify(newFav));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (weather) fetchWeather(city);
    }, 10 * 60 * 1000);

    return () => clearInterval(interval);
  }, [weather, city]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 p-6 flex flex-col items-center text-white">
      <h1 className="text-3xl font-bold mb-6">Realtime Weather Dashboard</h1>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city"
          className="p-2 rounded-lg text-black"
        />
        <button
          onClick={handleSearch}
          className="bg-white/30 px-4 py-2 rounded-lg hover:bg-white/40 transition"
        >
          Search
        </button>
        <button
          onClick={addFavorite}
          className="bg-green-400 px-4 py-2 rounded-lg hover:bg-green-500 transition"
        >
          Add Favorite
        </button>
      </div>

      <WeatherCard city={weather?.city} weather={weather} />

      <Favorites
        favorites={favorites}
        onSelect={(c) => {
          setCity(c);
          fetchWeather(c);
        }}
        onRemove={removeFavorite}
      />
    </div>
  );
}
export default WeatherDashboard;