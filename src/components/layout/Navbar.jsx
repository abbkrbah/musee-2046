const VIEWS = [
  { id: "home", label: "Accueil" },
  { id: "rooms", label: "Salles" },
  { id: "tour", label: "Visite guidée" },
];

export default function Navbar({ currentView, onNavigate, decayPaused, onToggleDecay }) {
  return (
    <header className="sticky top-0 z-40 border-b border-night-600/60 bg-night-900/80 backdrop-blur">
      <nav
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3"
        aria-label="Navigation principale"
      >
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 text-left"
        >
          <span
            aria-hidden="true"
            className="inline-block h-3 w-3 rounded-full bg-glow-400 animate-pulse-glow"
          />
          <span className="text-sm font-semibold uppercase tracking-widest text-glow-400">
            Musée 2046
          </span>
        </button>

        <ul className="flex items-center gap-1">
          {VIEWS.map((view) => {
            const active = currentView === view.id;
            return (
              <li key={view.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(view.id)}
                  aria-current={active ? "page" : undefined}
                  className={[
                    "rounded-full px-4 py-1.5 text-sm transition",
                    active
                      ? "bg-glow-500 text-night-900 font-semibold"
                      : "text-slate-300 hover:bg-night-600 hover:text-white",
                  ].join(" ")}
                >
                  {view.label}
                </button>
              </li>
            );
          })}
        </ul>

        <button
          type="button"
          onClick={onToggleDecay}
          aria-pressed={decayPaused}
          className={[
            "rounded-full border px-3 py-1.5 text-xs font-medium transition",
            decayPaused
              ? "border-amber-memory text-amber-memory bg-amber-memory/10"
              : "border-slate-600 text-slate-300 hover:border-glow-400 hover:text-glow-400",
          ].join(" ")}
        >
          {decayPaused ? "Effacement en pause" : "Pause de l'effacement"}
        </button>
      </nav>
    </header>
  );
}