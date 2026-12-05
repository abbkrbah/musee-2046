export default function TimelineFilter({
  rooms,
  selectedRoom,
  onRoomChange,
  yearRange,
  onYearRangeChange,
  search,
  onSearchChange,
  sortOrder,
  onSortChange,
}) {
  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-night-600/60 bg-night-800/60 p-4">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par salle">
        <button
          type="button"
          onClick={() => onRoomChange("all")}
          aria-pressed={selectedRoom === "all"}
          className={[
            "rounded-full px-3 py-1 text-xs transition",
            selectedRoom === "all"
              ? "bg-glow-500 text-night-900 font-semibold"
              : "bg-night-700 text-slate-300 hover:text-white",
          ].join(" ")}
        >
          Toutes les salles
        </button>
        {rooms.map((room) => (
          <button
            key={room.id}
            type="button"
            onClick={() => onRoomChange(room.id)}
            aria-pressed={selectedRoom === room.id}
            className={[
              "rounded-full px-3 py-1 text-xs transition",
              selectedRoom === room.id
                ? "font-semibold text-night-900"
                : "bg-night-700 text-slate-300 hover:text-white",
            ].join(" ")}
            style={selectedRoom === room.id ? { backgroundColor: room.color } : undefined}
          >
            {room.name}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-xs text-slate-400">
          <span>De</span>
          <input
            type="number"
            min={2006}
            max={2046}
            value={yearRange[0]}
            onChange={(e) =>
              onYearRangeChange([Math.min(Number(e.target.value), yearRange[1]), yearRange[1]])
            }
            className="w-20 rounded-lg border border-night-600 bg-night-700 px-2 py-1 text-slate-100"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-slate-400">
          <span>À</span>
          <input
            type="number"
            min={2006}
            max={2046}
            value={yearRange[1]}
            onChange={(e) =>
              onYearRangeChange([yearRange[0], Math.max(Number(e.target.value), yearRange[0])])
            }
            className="w-20 rounded-lg border border-night-600 bg-night-700 px-2 py-1 text-slate-100"
          />
        </label>

        <label className="flex flex-1 items-center gap-2 text-xs text-slate-400">
          <span>Recherche</span>
          <input
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Titre, tag…"
            className="w-full min-w-32 rounded-lg border border-night-600 bg-night-700 px-2 py-1 text-slate-100 placeholder:text-slate-500"
          />
        </label>

        <label className="flex items-center gap-2 text-xs text-slate-400">
          <span>Tri</span>
          <select
            value={sortOrder}
            onChange={(e) => onSortChange(e.target.value)}
            className="rounded-lg border border-night-600 bg-night-700 px-2 py-1 text-slate-100"
          >
            <option value="asc">Année croissante</option>
            <option value="desc">Année décroissante</option>
            <option value="title">Titre (A–Z)</option>
          </select>
        </label>
      </div>
    </div>
  );
}