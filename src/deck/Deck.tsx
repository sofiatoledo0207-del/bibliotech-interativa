import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize, Menu, Minimize, X } from "lucide-react";

import { SECTIONS, SLIDES } from "./slides";
import { DeckContext } from "./ui";

const TOTAL = SLIDES.length;

export function Deck({ slide, onNavigate }: { slide: number; onNavigate: (n: number) => void }) {
  const index = Math.min(Math.max(Math.trunc(slide) || 1, 1), TOTAL) - 1;
  const current = SLIDES[index];
  const stageRef = useRef<HTMLDivElement>(null);
  const prevIndex = useRef(index);
  const [menuOpen, setMenuOpen] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  const dir = index < prevIndex.current ? "back" : "forward";
  useEffect(() => {
    prevIndex.current = index;
  }, [index]);

  const goTo = useCallback(
    (n: number) => {
      const target = Math.min(Math.max(n, 1), TOTAL);
      if (target !== index + 1) onNavigate(target);
    },
    [index, onNavigate],
  );
  const next = useCallback(() => goTo(index + 2), [goTo, index]);
  const prev = useCallback(() => goTo(index), [goTo, index]);
  const deck = useMemo(() => ({ next, prev }), [next, prev]);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void document.documentElement.requestFullscreen?.().catch(() => {});
  }, []);

  // Fit the 1920x1080 slide to the stage.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const fit = () => {
      el.style.setProperty("--scale", String(Math.min(el.clientWidth / 1920, el.clientHeight / 1080)));
      el.dataset["ready"] = "1";
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  useEffect(() => {
    if (current) document.title = `${index + 1}/${TOTAL} — ${current.title} · BIBLIOTECH`;
    stageRef.current?.scrollTo({ top: 0 });
  }, [index, current]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (menuOpen) {
        if (e.key === "Escape") setMenuOpen(false);
        return;
      }
      const onButton = e.target instanceof HTMLElement && e.target.closest("button, a, input");
      switch (e.key) {
        case "ArrowRight":
        case "PageDown":
          e.preventDefault();
          next();
          break;
        case "ArrowLeft":
        case "PageUp":
          e.preventDefault();
          prev();
          break;
        case " ":
          if (!onButton) {
            e.preventDefault();
            next();
          }
          break;
        case "Home":
          goTo(1);
          break;
        case "End":
          goTo(TOTAL);
          break;
        case "f":
        case "F":
          toggleFullscreen();
          break;
        case "m":
        case "M":
          setMenuOpen(true);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen, next, prev, goTo, toggleFullscreen]);

  // Horizontal swipe changes slide; swipes that start on scrolling code are ignored.
  const touch = useRef<{ x: number; y: number } | null>(null);
  const onTouchStart = (e: React.TouchEvent) => {
    const t = e.touches[0];
    const blocked = e.target instanceof HTMLElement && e.target.closest("[data-noswipe]");
    touch.current = t && !blocked ? { x: t.clientX, y: t.clientY } : null;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    const start = touch.current;
    const t = e.changedTouches[0];
    touch.current = null;
    if (!start || !t) return;
    const dx = t.clientX - start.x;
    const dy = t.clientY - start.y;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) next();
      else prev();
    }
  };

  const section = SECTIONS.find((s) => s.id === current?.section);
  const barButton =
    "inline-flex h-9 items-center gap-1.5 rounded-md px-2.5 text-sm font-medium text-senac-mist transition-colors hover:bg-senac-mist/10 focus-visible:outline-2 focus-visible:outline-senac-orange disabled:opacity-35 disabled:hover:bg-transparent";

  return (
    <DeckContext.Provider value={deck}>
      <div className="flex h-dvh flex-col bg-senac-ink font-sans text-senac-mist">
        <header className="flex h-12 shrink-0 items-center gap-2 border-b border-senac-mist/10 px-2 sm:px-3">
          <button type="button" className={barButton} onClick={() => setMenuOpen(true)} aria-label="Abrir menu de seções">
            <Menu className="size-4.5" aria-hidden />
            <span className="hidden sm:inline">Seções</span>
          </button>
          <span className="font-display text-sm font-bold tracking-wide">
            BIBLIO<span className="text-senac-orange">TECH</span>
          </span>
          <span className="ml-2 min-w-0 flex-1 truncate text-xs text-senac-mist/60 sm:text-sm">
            {section?.label}
          </span>
          <button
            type="button"
            className={barButton}
            onClick={toggleFullscreen}
            aria-label={fullscreen ? "Sair da tela cheia" : "Tela cheia"}
          >
            {fullscreen ? <Minimize className="size-4.5" aria-hidden /> : <Maximize className="size-4.5" aria-hidden />}
            <span className="hidden sm:inline">{fullscreen ? "Sair" : "Tela cheia"}</span>
          </button>
        </header>

        <main
          ref={stageRef}
          className="stage min-h-0 flex-1"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <div className="slide-wrapper">
            <div key={current?.id} className="slide-enter flex min-h-full flex-1 flex-col" data-dir={dir} data-slide={current?.id}>
              {current?.render()}
            </div>
          </div>
        </main>

        <footer className="shrink-0 border-t border-senac-mist/10">
          <div
            className="h-1 bg-senac-mist/10"
            role="progressbar"
            aria-label="Progresso da apresentação"
            aria-valuemin={1}
            aria-valuemax={TOTAL}
            aria-valuenow={index + 1}
          >
            <div
              className="h-full bg-senac-orange transition-[width] duration-300"
              style={{ width: `${((index + 1) / TOTAL) * 100}%` }}
            />
          </div>
          <div className="flex h-12 items-center justify-between gap-2 px-2 sm:px-3">
            <button type="button" className={barButton} onClick={prev} disabled={index === 0} aria-label="Slide anterior">
              <ChevronLeft className="size-4.5" aria-hidden />
              Voltar
            </button>
            <span className="font-mono text-sm tabular-nums" data-testid="contador">
              <span className="font-bold text-senac-orange">{String(index + 1).padStart(2, "0")}</span>
              <span className="text-senac-mist/50"> / {TOTAL}</span>
            </span>
            <button
              type="button"
              className={barButton}
              onClick={next}
              disabled={index === TOTAL - 1}
              aria-label="Próximo slide"
            >
              Avançar
              <ChevronRight className="size-4.5" aria-hidden />
            </button>
          </div>
        </footer>

        {menuOpen && (
          <div className="fixed inset-0 z-50 flex" role="dialog" aria-modal="true" aria-label="Seções da apresentação">
            <nav className="flex h-full w-[min(22rem,88vw)] flex-col border-r border-senac-mist/10 bg-senac-navy shadow-2xl">
              <div className="flex h-12 shrink-0 items-center justify-between border-b border-senac-mist/10 px-3">
                <span className="font-display text-sm font-bold">Seções</span>
                <button type="button" className={barButton} onClick={() => setMenuOpen(false)} aria-label="Fechar menu">
                  <X className="size-4.5" aria-hidden />
                </button>
              </div>
              <ul className="flex-1 overflow-y-auto p-2">
                {SECTIONS.map((s) => {
                  const first = SLIDES.findIndex((sl) => sl.section === s.id);
                  const active = s.id === current?.section;
                  return (
                    <li key={s.id}>
                      <button
                        type="button"
                        onClick={() => {
                          goTo(first + 1);
                          setMenuOpen(false);
                        }}
                        aria-current={active ? "true" : undefined}
                        className={`flex w-full items-center gap-3 rounded-md border-l-4 px-3 py-2.5 text-left transition-colors hover:bg-senac-mist/10 focus-visible:outline-2 focus-visible:outline-senac-orange ${
                          active ? "border-senac-orange bg-senac-mist/10" : "border-transparent"
                        }`}
                      >
                        <span className="w-6 font-mono text-xs text-senac-orange-light tabular-nums">
                          {String(first + 1).padStart(2, "0")}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-sm font-medium">{s.label}</span>
                          <span className="block text-xs text-senac-mist/55">{s.presenter}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="shrink-0 border-t border-senac-mist/10 p-3 text-xs text-senac-mist/55">
                Setas ← → mudam de slide · F tela cheia · M menu
              </p>
            </nav>
            <button
              type="button"
              className="flex-1 bg-senac-ink/70"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              tabIndex={-1}
            />
          </div>
        )}
      </div>
    </DeckContext.Provider>
  );
}
