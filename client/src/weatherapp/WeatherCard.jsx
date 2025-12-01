export default function WeatherCard({ city, weather }) {
  if (!weather) return null;

  return (
    <div className="bg-white/30 p-6 rounded-xl text-center shadow-lg w-72 mb-6">
      <h2 className="text-2xl font-bold mb-2">{city}</h2>

      <p className="text-xl font-semibold">{weather.temp}°C</p>
      <p className="capitalize">{weather.description}</p>
      <p className="mt-2">Humidity: {weather.humidity}%</p>
    </div>
  );
}
