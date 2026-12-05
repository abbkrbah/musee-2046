export default function MemoryGauge({ fadeLevel, decayPaused, restoredCount }) {
  const stability = Math.max(0, Math.min(100, Math.round((1 - fadeLevel) * 100)));
  const lowMemory = fadeLevel > 0.6;

  return (
    <div className="rounded-2xl border border-night-600/60 bg-night-800/60 p-4">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-medium text-slate-200">Stabilité des souvenirs</span>
        <span
          className={lowMemory ? "text-red-400 font-semibold" : "text-glow-400 font-semibold"}
        >
          {stability}%
        </span>
      </div>
      <div
        className="h-3 w-full overflow-hidden rounded-full bg-night-700"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={stability}
        aria-label="Niveau de stabilité des souvenirs"
      >
        <div
          className={[
            "h-full rounded-full transition-all duration-700",
            lowMemory ? "bg-red-500" : "bg-glow-500",
          ].join(" ")}
          style={{ width: `${stability}%` }}
        />
      </div>
      <div className="mt-3 flex items-center justify-between text-xs text-slate-400">
        <span>
          Effacement {decayPaused ? "en pause" : "en cours"} · {restoredCount} ancré(s)
        </span>
        {lowMemory && (
          <span className="text-red-400">
            Attention : la mémoire s'efface vite, ancrez des souvenirs !
          </span>
        )}
      </div>
    </div>
  );
}