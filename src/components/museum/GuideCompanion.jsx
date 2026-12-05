import { useEffect, useState } from "react";

const PAGE_GUIDE_MESSAGES = {
  home: {
    badge: "Éclaireur 2046 • Accueil",
    title: "Bienvenue dans la mémoire fragile de 2046",
    text: "Ici, tu vois l'anneau temporel et l'état global de tes souvenirs. Observe comment l'effacement progresse, mets en pause si besoin, puis ancre tes premiers souvenirs.",
  },
  rooms: {
    badge: "Éclaireur 2046 • Salles",
    title: "Explore les salles thématiques (2006–2046)",
    text: "Chaque salle rassemble des réussites de l'humanité. Filtre par thème ou par décennie, ouvre une fiche pour lire les détails, et clique sur « Ancrer le souvenir » avant qu'il ne s'estompe.",
  },
  tour: {
    badge: "Éclaireur 2046 • Visite guidée",
    title: "Suis le récit étape par étape",
    text: "Je t'accompagne sur un parcours narratif guidé. Avance ou recule entre les étapes et ancre chaque souvenir clé pour reconstruire l'histoire complète.",
  },
};

export default function GuideCompanion({
  activePage,
  guideImageSrc = "/images/guide-2046.png",
  decayPaused = false,
}) {
  const [animKey, setAnimKey] = useState(0);
  const [imgError, setImgError] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const message = PAGE_GUIDE_MESSAGES[activePage] || PAGE_GUIDE_MESSAGES.home;

  useEffect(() => {
    setAnimKey((prev) => prev + 1);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  }, [activePage]);

  const handleToggleSpeech = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(`${message.title}. ${message.text}`);
    utterance.lang = "fr-FR";
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  return (
    <aside
      key={animKey}
      aria-label="Guide animé de la page"
      className="animate-[fadeInUp_0.35s_ease-out] rounded-2xl border border-cyan-500/30 bg-slate-900/90 p-4 text-slate-100 shadow-lg"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        {/* Personnage animé */}
        <div className="relative mx-auto flex h-20 w-20 shrink-0 items-center justify-center sm:mx-0">
          <div
            className={`flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl border border-cyan-400/40 bg-slate-950 ${
              decayPaused ? "" : "animate-bounce"
            }`}
            style={{ animationDuration: "2.8s" }}
          >
            {!imgError ? (
              <img
                src={guideImageSrc}
                alt="Guide de 2046"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-2xl font-bold text-cyan-300" aria-hidden="true">
                2046
              </span>
            )}
          </div>
          <span
            className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-2 border-slate-900 bg-emerald-400"
            title="Guide actif"
          />
        </div>

        {/* Explication contextuelle de la page */}
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-block rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
              {message.badge}
            </span>
            <button
              type="button"
              onClick={handleToggleSpeech}
              aria-pressed={speaking}
              className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-slate-200 transition hover:border-cyan-400 hover:text-cyan-200"
            >
              {speaking ? "Arrêter la voix" : "Lire l'explication"}
            </button>
          </div>

          <h2 className="text-base font-semibold text-white">{message.title}</h2>
          <p className="text-sm leading-relaxed text-slate-300">{message.text}</p>
        </div>
      </div>
    </aside>
  );
}