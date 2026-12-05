export default function Footer({ restoredCount, onReset }) {
  return (
    <footer className="mt-auto border-t border-night-600/60 bg-night-800/60">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <p>
          <span className="text-glow-400 font-semibold">Nuit de l'Info 2026</span> — Musée des
          Réussites de l'Humanité (2006–2046).
        </p>
        <p className="text-slate-500">
          Accessibilité : pause de l'effacement, navigation clavier, contrastes soignés.
        </p>
        <div className="flex items-center gap-3">
          <span className="text-slate-300">
            Souvenirs ancrés : <strong className="text-amber-memory">{restoredCount}</strong>
          </span>
          <button
            type="button"
            onClick={onReset}
            className="rounded-full border border-slate-600 px-3 py-1 text-xs text-slate-300 transition hover:border-glow-400 hover:text-glow-400"
          >
            Réinitialiser les souvenirs
          </button>
        </div>
      </div>
    </footer>
  );
}