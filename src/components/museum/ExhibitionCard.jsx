export default function ExhibitionCard({ exhibition, room, restored, onOpen, onRestore }) {
  return (
    <article className="flex flex-col rounded-2xl border border-night-600/60 bg-night-800/70 p-4 transition hover:border-glow-400/60">
      <div className="mb-2 flex items-start justify-between gap-2">
        <span
          className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-night-900"
          style={{ backgroundColor: room?.color ?? "#38bdf8" }}
        >
          {room?.name ?? "Salle inconnue"}
        </span>
        <span className="text-sm font-semibold text-glow-400">{exhibition.year}</span>
      </div>

      <h3 className="text-lg font-semibold text-slate-100">{exhibition.title}</h3>
      <p className="mt-1 flex-1 text-sm text-slate-400">{exhibition.description}</p>

      <div className="mt-3 flex flex-wrap gap-1">
        {exhibition.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-night-700 px-2 py-0.5 text-[11px] text-slate-400"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-4 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onOpen(exhibition)}
          className="flex-1 rounded-full border border-slate-600 px-3 py-1.5 text-sm text-slate-200 transition hover:border-glow-400 hover:text-glow-400"
        >
          Voir la fiche
        </button>
        <button
          type="button"
          onClick={() => onRestore(exhibition.id)}
          disabled={restored}
          className={[
            "flex-1 rounded-full px-3 py-1.5 text-sm font-semibold transition",
            restored
              ? "bg-amber-memory/20 text-amber-memory cursor-default"
              : "bg-glow-500 text-night-900 hover:bg-glow-400",
          ].join(" ")}
        >
          {restored ? "Ancré ✓" : "Ancrer"}
        </button>
      </div>
    </article>
  );
}