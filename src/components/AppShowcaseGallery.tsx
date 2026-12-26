import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useLeatherTheme } from "../context/ThemeContext";
import { hexToRgba } from "../theme/finishes";
import { Icon } from "./Icon";
import { DarkLeatherSurface, LightLeatherSurface } from "./LeatherSurface";

type ShowcaseItem = {
  id: string;
  title: string;
  caption: string;
  screen: string;
  poster: string;
};

const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: "home",
    title: "Home Wallet",
    caption: "Cash, e-wallets, and bank cards stacked inside one stitched leather pocket.",
    screen: "/assets/screens/01_home.png",
    poster: "/assets/posters/01_hero_wallet.png",
  },
  {
    id: "ai",
    title: "AI Quick Log",
    caption: "Type English or Taglish phrases and review structured drafts in one tap.",
    screen: "/assets/screens/02_ai_quick_log.png",
    poster: "/assets/posters/02_ai_quick_log.png",
  },
  {
    id: "wallets",
    title: "Wallets & Pockets",
    caption: "Organize GCash, Maya, BPI, GoTyme, and 25+ local banks cleanly by group.",
    screen: "/assets/screens/03_wallets.png",
    poster: "/assets/posters/03_wallets_pockets.png",
  },
  {
    id: "widgets",
    title: "Home Widgets",
    caption: "Pin stitched 4×2 and 2×2 widgets for balances, budgets, and instant logging.",
    screen: "/assets/screens/04_widgets_guide.png",
    poster: "/assets/posters/04_home_widgets.png",
  },
  {
    id: "insights",
    title: "Overview & Budgets",
    caption: "Monthly income vs. expenses, category breakdown, and budget progress bars.",
    screen: "/assets/screens/05_overview_insights.png",
    poster: "/assets/posters/05_insights_budgets.png",
  },
  {
    id: "activity",
    title: "Activity Timeline",
    caption: "Searchable history across expenses, income, transfers, and receipt photos.",
    screen: "/assets/screens/06_activity_timeline.png",
    poster: "/assets/posters/06_activity_timeline.png",
  },
  {
    id: "paylater",
    title: "PayLater & Bills",
    caption: "Track SPayLater, BillEase, Atome, GGives, and recurring due dates.",
    screen: "/assets/screens/07_paylater_bills.png",
    poster: "/assets/posters/07_paylater_schedules.png",
  },
  {
    id: "settings",
    title: "Finishes & Privacy",
    caption: "Switch across 9 leather finishes with on-device SQLite, PIN lock, and backups.",
    screen: "/assets/screens/08_settings_finishes.png",
    poster: "/assets/posters/08_finishes_privacy.png",
  },
];

export function AppShowcaseGallery() {
  const { finish } = useLeatherTheme();
  const [mode, setMode] = useState<"screens" | "posters">("posters");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);
  const prevItem = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx - 1 + SHOWCASE_ITEMS.length) % SHOWCASE_ITEMS.length));
  }, []);
  const nextItem = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % SHOWCASE_ITEMS.length));
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") prevItem();
      else if (e.key === "ArrowRight") nextItem();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeIndex, closeLightbox, nextItem, prevItem]);

  const activeItem = activeIndex !== null ? SHOWCASE_ITEMS[activeIndex] : null;

  return (
    <section className="mx-auto max-w-[1180px] overflow-x-clip px-5 py-16 sm:px-8 sm:py-20">
      {/* Header + stitched mode toggle */}
      <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:items-end md:text-left">
        <div className="max-w-[600px]">
          <h2
            className="text-[30px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[40px]"
            style={{ color: "var(--pitaka-ink)" }}
          >
            See Pitaka in action.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.68]" style={{ color: "var(--pitaka-muted)" }}>
            Real screenshots and Play Store previews straight from the Android app. Tap any
            screen to zoom in.
          </p>
        </div>

        {/* Stitched Leather Mode Toggle: Posters | App Screens */}
        <div
          className="pitaka-shadow-card relative grid w-[256px] shrink-0 grid-cols-2 items-center overflow-hidden rounded-full border p-[5px]"
          style={{
            borderColor: hexToRgba(finish.accent, 0.24),
            backgroundColor: "#ffffff",
          }}
          role="tablist"
          aria-label="Gallery view"
        >
          <LightLeatherSurface radius={999} doubleStitch={false} insetOuter={2.5} />
          <div aria-hidden="true" className="pointer-events-none absolute inset-[5px] z-[1]">
            <div
              className="pitaka-shadow-soft relative h-full w-1/2 overflow-hidden rounded-full border"
              style={{
                borderColor: finish.edge,
                backgroundColor: finish.colors[1],
                transform: `translate3d(${mode === "screens" ? 100 : 0}%, 0, 0)`,
                transition: "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <DarkLeatherSurface radius={999} doubleStitch={false} insetOuter={2.5} />
            </div>
          </div>
          {(
            [
              { id: "posters", label: "Posters" },
              { id: "screens", label: "App Screens" },
            ] as const
          ).map((tab, idx) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`relative z-10 row-start-1 inline-flex h-[36px] items-center justify-center rounded-full border-0 bg-transparent px-3 text-[12.5px] font-semibold transition-colors duration-200 ${
                  idx === 0 ? "col-start-1" : "col-start-2"
                }`}
                style={{
                  color: active ? "#ffffff" : "var(--pitaka-ink)",
                  opacity: active ? 1 : 0.7,
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Horizontal snap strip on mobile, clean 4x2 grid on desktop */}
      <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
        {SHOWCASE_ITEMS.map((item, idx) => {
          const src = mode === "posters" ? item.poster : item.screen;
          return (
            <button
              key={`${mode}-${item.id}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group flex w-[72vw] max-w-[268px] shrink-0 snap-center flex-col gap-3 border-0 bg-transparent p-0 text-left sm:w-auto sm:max-w-none"
            >
              <div
                className={`pitaka-shadow-card relative w-full overflow-hidden border transition-transform duration-250 group-hover:-translate-y-1 ${
                  mode === "posters" ? "rounded-[22px]" : "rounded-[28px] p-[7px]"
                }`}
                style={{
                  borderColor:
                    mode === "posters" ? hexToRgba(finish.accent, 0.2) : finish.edge,
                  backgroundColor: mode === "posters" ? "#141618" : finish.colors[1],
                }}
              >
                {mode === "screens" && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[3px] rounded-[25px] border border-dashed"
                    style={{ borderColor: hexToRgba(finish.thread, 0.42) }}
                  />
                )}
                <img
                  src={src}
                  alt={`${item.title} — ${item.caption}`}
                  loading="lazy"
                  className={`relative z-10 block h-auto w-full object-contain ${
                    mode === "posters"
                      ? "aspect-[1/2] rounded-[21px]"
                      : "aspect-[1344/2992] rounded-[22px]"
                  }`}
                />
              </div>

              <div className="px-1">
                <p
                  className="text-[14.5px] font-bold leading-snug"
                  style={{ color: "var(--pitaka-ink)" }}
                >
                  {item.title}
                </p>
                <p
                  className="mt-0.5 text-[12.5px] leading-relaxed"
                  style={{ color: "var(--pitaka-muted)" }}
                >
                  {item.caption}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Lightbox Modal (portaled to body so Reveal's transform never traps position: fixed) */}
      {activeItem &&
        activeIndex !== null &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/82 p-4 backdrop-blur-sm sm:p-8"
            onClick={closeLightbox}
          >
            <div
              className="relative flex max-h-[92vh] w-full max-w-[460px] flex-col items-center gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls */}
              <div className="flex w-full items-center justify-between gap-3">
                <div className="min-w-0 text-white">
                  <p className="truncate text-[15px] font-bold leading-tight">{activeItem.title}</p>
                  <p className="text-[11.5px] text-white/65">
                    {activeIndex + 1} / {SHOWCASE_ITEMS.length} ·{" "}
                    {mode === "posters" ? "Play Store Poster" : "App Screenshot"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close preview"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <Icon name="close" size={18} color="#ffffff" strokeWidth={2.2} />
                </button>
              </div>

              {/* Image + Prev/Next */}
              <div className="relative flex w-full items-center justify-center">
                <button
                  type="button"
                  onClick={prevItem}
                  aria-label="Previous image"
                  className="absolute left-2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:bg-black/80 sm:-left-14"
                >
                  <Icon
                    name="chevron"
                    size={18}
                    color="#ffffff"
                    strokeWidth={2.3}
                    className="rotate-180"
                  />
                </button>

                <img
                  src={mode === "posters" ? activeItem.poster : activeItem.screen}
                  alt={activeItem.title}
                  className="max-h-[72vh] w-auto max-w-full rounded-[24px] border border-white/15 object-contain shadow-2xl"
                />

                <button
                  type="button"
                  onClick={nextItem}
                  aria-label="Next image"
                  className="absolute right-2 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white transition-colors hover:bg-black/80 sm:-right-14"
                >
                  <Icon name="chevron" size={18} color="#ffffff" strokeWidth={2.3} />
                </button>
              </div>

              <p className="max-w-[380px] text-center text-[13px] leading-relaxed text-white/80">
                {activeItem.caption}
              </p>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
