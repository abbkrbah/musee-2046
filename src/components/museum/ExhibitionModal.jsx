import { useEffect, useRef } from "react";

export default function ExhibitionModal({ exhibition, room, restored, onClose, onRestore }) {
  const closeRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    closeRef.current?.focus();
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!exhibition) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-night-900/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exhibition-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-night-600 bg-night-800 p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <span
              className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-night-900"
              style={{ backgroundColor: room?.color ?? "#38bdf8" }}
            >
              {room?.name ?? "Salle inconnue"}
            </span>
            <h2 id="exhibition-modal-title" className="mt-2 text-2xl font-semibold text-slate-100">
              {exhibition.title}
            </h2>
            <p className="text-sm text-glow-400">{exhibition.year}</p>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche"
            className="rounded-full border border-slate-600 px-3 py-1 text-sm text-slate-300 transition hover:border-glow-400 hover:text-glow-400"
          >
            ✕
          </button>
        </div>

        <p className="text-sm text-slate-300">{exhibition.description}</p>

        <div className="mt-4 rounded-xl border border-amber-memory/40 bg-amber-memory/10 p-3">
          <p className="text-xs uppercase tracking-widest text-amber-memory">Souvenir</p>
          <p className="mt-1 text-sm text-slate-200">{exhibition.restoredMemory}</p>
        </div>

        <div className="mt-4 flex flex-wrap gap-1">
          {exhibition.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-night-700 px-2 py-0.5 text-[11px] text-slate-400">
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-600 px-4 py-2 text-sm text-slate-300 transition hover:border-glow-400 hover:text-glow-400"
          >
            Fermer
          </button>
          <button
            type="button"
            onClick={() => onRestore(exhibition.id)}
            disabled={restored}
            className={[
              "rounded-full px-4 py-2 text-sm font-semibold transition",
              restored
                ? "bg-amber-memory/20 text-amber-memory cursor-default"
                : "bg-glow-500 text-night-900 hover:bg-glow-400",
            ].join(" ")}
          >
            {restored ? "Souvenir ancré ✓" : "Ancrer le souvenir"}
          </button>
        </div>
      </div>
    </div>
  );
}