import { useCallback, useEffect, useMemo, useState } from "react";
import Navbar from "./components/layout/Navbar.jsx";
import Footer from "./components/layout/Footer.jsx";
import Home from "./pages/Home.jsx";
import Rooms from "./pages/Rooms.jsx";
import GuidedTour from "./pages/GuidedTour.jsx";
import { exhibitions, rooms, guidedTours } from "./data/exhibitions.js";
import GuideCompanion from "./components/museum/GuideCompanion.jsx";

const FADE_TICK = 0.004;
const FADE_INTERVAL_MS = 1000;

export default function App() {
  const [currentView, setCurrentView] = useState("home");
  const [restoredIds, setRestoredIds] = useState(() => new Set());
  const [fadeLevel, setFadeLevel] = useState(0);
  const [decayPaused, setDecayPaused] = useState(false);

  useEffect(() => {
    if (decayPaused) return undefined;
    const interval = setInterval(() => {
      setFadeLevel((prev) => Math.min(1, prev + FADE_TICK));
    }, FADE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [decayPaused]);

  const restoreExhibition = useCallback((id) => {
    setRestoredIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    setFadeLevel((prev) => Math.max(0, prev - 0.15));
  }, []);

  const resetMemories = useCallback(() => {
    setRestoredIds(new Set());
    setFadeLevel(0);
    setDecayPaused(false);
  }, []);

  const restoredCount = restoredIds.size;

  const content = useMemo(() => {
    if (currentView === "rooms") {
      return (
        <Rooms
          exhibitions={exhibitions}
          rooms={rooms}
          restoredIds={restoredIds}
          fadeLevel={fadeLevel}
          decayPaused={decayPaused}
          onRestore={restoreExhibition}
        />
      );
    }
    if (currentView === "tour") {
      return (
        <GuidedTour
          guidedTours={guidedTours}
          exhibitions={exhibitions}
          rooms={rooms}
          restoredIds={restoredIds}
          fadeLevel={fadeLevel}
          decayPaused={decayPaused}
          onRestore={restoreExhibition}
        />
      );
    }
    return (
      <Home
        fadeLevel={fadeLevel}
        decayPaused={decayPaused}
        restoredCount={restoredCount}
        onNavigate={setCurrentView}
        onToggleDecay={() => setDecayPaused((p) => !p)}
      />
    );
  }, [currentView, restoredIds, fadeLevel, decayPaused, restoredCount, restoreExhibition]);

  return (
    <div className="flex min-h-screen flex-col bg-night-900">
      <Navbar
        currentView={currentView}
        onNavigate={setCurrentView}
        decayPaused={decayPaused}
        onToggleDecay={() => setDecayPaused((p) => !p)}
      />
      <div className="mx-auto w-full max-w-6xl px-4 pt-4">
        <GuideCompanion activePage={currentView} decayPaused={decayPaused} />
      </div>
      <main className="flex-1">{content}</main>
      <Footer restoredCount={restoredCount} onReset={resetMemories} />
    </div>
  );
}
