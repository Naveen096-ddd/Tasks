function FavoritesCitys({ favorites, onSelect, onRemove }) {
  if (favorites.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {favorites.map((city) => (
        <div
          key={city}
          className="bg-white/20 backdrop-blur-lg text-white px-3 py-1 rounded flex items-center gap-2"
        >
          <span className="cursor-pointer" onClick={() => onSelect(city)}>
            {city}
          </span>
          <button
            className="text-red-400 font-bold"
            onClick={() => onRemove(city)}
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
export default  FavoritesCitys;