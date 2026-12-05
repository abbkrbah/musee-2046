import MuseumScene from "../three/MuseumScene.jsx";
import MemoryGauge from "../components/museum/MemoryGauge.jsx";

export default function Home({
  fadeLevel,
  decayPaused,
  restoredCount,
  onNavigate,
  onToggleDecay,
}) {
  return (
    <section className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-8">
      <div className="grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-glow-400">
            Nuit de l'Info 2026
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-slate-100 md:text-4xl">
            Musée des Réussites de l'Humanité
            <span className="block text-glow-400">2006 – 2046</span>
          </h1>
          <p className="mt-4 text-slate-400">
            Vous revenez d'un bref voyage en 2046. Les souvenirs s'effacent progressivement.
            Parcourez les salles, ancrez les réussites qui comptent et préservez la mémoire
            commune.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate("rooms")}
              className="rounded-full bg-glow-500 px-5 py-2 text-sm font-semibold text-night-900 transition hover:bg-glow-400"
            >
              Explorer les salles
            </button>
            <button
              type="button"
              onClick={() => onNavigate("tour")}
              className="rounded-full border border-slate-600 px-5 py-2 text-sm text-slate-200 transition hover:border-glow-400 hover:text-glow-400"
            >
              Démarrer la visite guidée
            </button>
            <button
              type="button"
              onClick={onToggleDecay}
              aria-pressed={decayPaused}
              className={[
                "rounded-full border px-5 py-2 text-sm transition",
                decayPaused
                  ? "border-amber-memory text-amber-memory"
                  : "border-slate-600 text-slate-300 hover:border-glow-400 hover:text-glow-400",
              ].join(" ")}
            >
              {decayPaused ? "Reprendre l'effacement" : "Pause de l'effacement"}
            </button>
          </div>
        </div>
        <MuseumScene restoredCount={restoredCount} />
      </div>

      <MemoryGauge
        fadeLevel={fadeLevel}
        decayPaused={decayPaused}
        restoredCount={restoredCount}
      />
    </section>
  );
}