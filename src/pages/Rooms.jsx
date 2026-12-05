import { useMemo, useState } from "react";
import TimelineFilter from "../components/museum/TimelineFilter.jsx";
import ExhibitionCard from "../components/museum/ExhibitionCard.jsx";
import ExhibitionModal from "../components/museum/ExhibitionModal.jsx";
import MemoryGauge from "../components/museum/MemoryGauge.jsx";

export default function Rooms({
  exhibitions,
  rooms,
  restoredIds,
  fadeLevel,
  decayPaused,
  onRestore,
}) {
  const [selectedRoom, setSelectedRoom] = useState("all");
  const [yearRange, setYearRange] = useState([2006, 2046]);
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");
  const [activeExhibition, setActiveExhibition] = useState(null);

  const roomById = useMemo(() => {
    const map = {};
    rooms.forEach((room) => {
      map[room.id] = room;
    });
    return map;
  }, [rooms]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = exhibitions.filter((exp) => {
      if (selectedRoom !== "all" && exp.roomId !== selectedRoom) return false;
      if (exp.year < yearRange[0] || exp.year > yearRange[1]) return false;
      if (term) {
        const haystack = `${exp.title} ${exp.description} ${exp.tags.join(" ")}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    return list.sort((a, b) => {
      if (sortOrder === "title") return a.title.localeCompare(b.title, "fr");
      if (sortOrder === "desc") return b.year - a.year;
      return a.year - b.year;
    });
  }, [exhibitions, selectedRoom, yearRange, search, sortOrder]);

  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">Les salles du musée</h1>
        <p className="mt-1 text-sm text-slate-400">
          Filtrez par salle, par chronologie ou recherchez un souvenir. Chaque fiche peut être
          ancrée pour résister à l'effacement.
        </p>
      </div>

      <MemoryGauge
        fadeLevel={fadeLevel}
        decayPaused={decayPaused}
        restoredCount={restoredIds.size}
      />

      <TimelineFilter
        rooms={rooms}
        selectedRoom={selectedRoom}
        onRoomChange={setSelectedRoom}
        yearRange={yearRange}
        onYearRangeChange={setYearRange}
        search={search}
        onSearchChange={setSearch}
        sortOrder={sortOrder}
        onSortChange={setSortOrder}
      />

      <p className="text-xs text-slate-500" aria-live="polite">
        {filtered.length} souvenir{filtered.length > 1 ? "s" : ""} affiché
        {filtered.length > 1 ? "s" : ""}
      </p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((exhibition) => (
          <ExhibitionCard
            key={exhibition.id}
            exhibition={exhibition}
            room={roomById[exhibition.roomId]}
            restored={restoredIds.has(exhibition.id)}
            onOpen={setActiveExhibition}
            onRestore={onRestore}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="rounded-2xl border border-night-600/60 bg-night-800/60 p-6 text-center text-sm text-slate-400">
          Aucun souvenir ne correspond à vos filtres.
        </p>
      )}

      {activeExhibition && (
        <ExhibitionModal
          exhibition={activeExhibition}
          room={roomById[activeExhibition.roomId]}
          restored={restoredIds.has(activeExhibition.id)}
          onClose={() => setActiveExhibition(null)}
          onRestore={onRestore}
        />
      )}
    </section>
  );
}