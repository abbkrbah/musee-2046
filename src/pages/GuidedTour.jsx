import { useMemo, useState } from "react";
import MemoryGauge from "../components/museum/MemoryGauge.jsx";

export default function GuidedTour({
  guidedTours,
  exhibitions,
  rooms,
  restoredIds,
  fadeLevel,
  decayPaused,
  onRestore,
}) {
  const tour = guidedTours[0];
  const [stepIndex, setStepIndex] = useState(0);

  const exhibitionById = useMemo(() => {
    const map = {};
    exhibitions.forEach((exp) => {
      map[exp.id] = exp;
    });
    return map;
  }, [exhibitions]);

  const roomById = useMemo(() => {
    const map = {};
    rooms.forEach((room) => {
      map[room.id] = room;
    });
    return map;
  }, [rooms]);

  if (!tour) {
    return (
      <section className="mx-auto max-w-6xl px-4 py-8">
        <p className="text-sm text-slate-400">Aucune visite guidée disponible.</p>
      </section>
    );
  }

  const step = tour.steps[stepIndex];
  const exhibition = exhibitionById[step.exhibitionId];
  const room = exhibition ? roomById[exhibition.roomId] : null;
  const restored = exhibition ? restoredIds.has(exhibition.id) : false;
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === tour.steps.length - 1;

  return (
    <section className="mx-auto flex max-w-4xl flex-col gap-5 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-100">{tour.title}</h1>
        <p className="mt-1 text-sm text-slate-400">{tour.description}</p>
      </div>

      <MemoryGauge
        fadeLevel={fadeLevel}
        decayPaused={decayPaused}
        restoredCount={restoredIds.size}
      />

      <div className="rounded-2xl border border-night-600/60 bg-night-800/70 p-6">
        <p className="text-xs uppercase tracking-widest text-glow-400">
          Étape {stepIndex + 1} / {tour.steps.length}
        </p>
        <h2 className="mt-2 text-xl font-semibold text-slate-100">{step.title}</h2>
        <p className="mt-2 text-sm text-slate-400">{step.narration}</p>

        {exhibition && (
          <div className="mt-4 rounded-xl border border-night-600 bg-night-900/60 p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <span
                  className="rounded-full px-2 py-0.5 text-[11px] font-semibold text-night-900"
                  style={{ backgroundColor: room?.color ?? "#38bdf8" }}
                >
                  {room?.name ?? "Salle inconnue"}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-slate-100">{exhibition.title}</h3>
                <p className="text-sm text-glow-400">{exhibition.year}</p>
              </div>
            </div>
            <p className="mt-2 text-sm text-slate-400">{exhibition.description}</p>
            <button
              type="button"
              onClick={() => onRestore(exhibition.id)}
              disabled={restored}
              className={[
                "mt-4 rounded-full px-4 py-2 text-sm font-semibold transition",
                restored
                  ? "bg-amber-memory/20 text-amber-memory cursor-default"
                  : "bg-glow-500 text-night-900 hover:bg-glow-400",
              ].join(" ")}
            >
              {restored ? "Souvenir ancré ✓" : "Ancrer ce souvenir"}
            </button>
          </div>
        )}

        <div className="mt-6 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={isFirst}
            className="rounded-full border border-slate-600 px-4 py-2 text-sm text-slate-300 transition hover:border-glow-400 hover:text-glow-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            ← Précédent
          </button>
          <div className="flex gap-1" aria-hidden="true">
            {tour.steps.map((s, i) => (
              <span
                key={s.id}
                className={[
                  "h-1.5 w-6 rounded-full transition",
                  i === stepIndex ? "bg-glow-400" : "bg-night-600",
                ].join(" ")}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(tour.steps.length - 1, i + 1))}
            disabled={isLast}
            className="rounded-full bg-glow-500 px-4 py-2 text-sm font-semibold text-night-900 transition hover:bg-glow-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Suivant →
          </button>
        </div>
      </div>
    </section>
  );
}