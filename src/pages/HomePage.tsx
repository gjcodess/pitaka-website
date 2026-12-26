import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  MockupAiQuickLog,
  MockupBudgetsTreemap,
  MockupDailyLog,
  MockupFlashCard,
  MockupPayLater,
  MockupSecurityBackup,
  MockupWalletsGrid,
  MockupWidgetsPreview,
} from "../components/FeatureMockups";
import { Icon } from "../components/Icon";
import {
  DarkLeatherCard,
  DarkLeatherSurface,
  LightLeatherCard,
  LightLeatherSurface,
  SaffianoSurface,
} from "../components/LeatherSurface";
import { PhysicalWalletHero } from "../components/PhysicalWalletHero";
import { Reveal } from "../components/Reveal";
import { DownloadCtaGroup } from "../components/StoreButtons";
import { useLeatherTheme } from "../context/ThemeContext";
import { hexToRgba, LEATHER_FINISHES } from "../theme/finishes";

const TIMELINE_FEATURES: {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  visual: React.ReactNode;
}[] = [
  {
    id: "presets",
    title: "25 PH bank & e-wallet card presets",
    description:
      "Add GCash, Maya, ShopeePay, GrabPay, GoTyme, MariBank, BPI, BDO, UnionBank, Wise, PayPal, Cash, and more—each styled with crisp card art and white wordmarks.",
    highlights: ["E-wallets, digital & traditional banks", "Custom names & card ordering", "Hide sensitive accounts anytime"],
    visual: <MockupWalletsGrid />,
  },
  {
    id: "peek",
    title: "Hold-to-peek Flash Cards",
    description:
      "Press and hold any stacked card in your leather wallet pocket to pop out a clean balance preview with that month's earned and spent cashflow.",
    highlights: ["Instant balance & flow summary", "One-tap privacy eye toggle", "Tactile spring lift animation"],
    visual: <MockupFlashCard />,
  },
  {
    id: "logging",
    title: "Effortless daily logging & receipts",
    description:
      "Record expenses, income, wallet-to-wallet transfers, and balance adjustments in seconds across 45 editable categories—with receipt photo attachments stored locally.",
    highlights: ["45 pre-built + custom categories", "Safe delete with reassignment", "Attach camera or gallery receipts"],
    visual: <MockupDailyLog />,
  },
  {
    id: "ai",
    title: "Optional AI Quick Log",
    description:
      "Type it the way you say it. Parse single or batch entries, dates, and transfers in plain language—then review every draft before saving. Works fully offline whenever you skip AI.",
    highlights: ["Parses natural phrases & batches", "Detects your custom categories", "Balances & receipts are never sent"],
    visual: <MockupAiQuickLog />,
  },
  {
    id: "budgets",
    title: "Budgets, treemaps & monthly insights",
    description:
      "See where every peso goes with month-switcher filtering, visual category treemaps, wallet share breakdowns, and per-category spending limits.",
    highlights: ["Monthly & category budget caps", "Visual spending treemap", "Month-by-month cashflow view"],
    visual: <MockupBudgetsTreemap />,
  },
  {
    id: "paylater",
    title: "Bills, paydays & 8 PayLater providers",
    description:
      "Stay ahead of due dates with recurring bill schedules, local reminders, and branded trackers for SPayLater, LazPayLater, TikTok PayLater, Atome, GGives, BillEase, Luvit, and Salmon.",
    highlights: ["Installment progress tracking", "30-day upcoming due summary", "Mark paid directly from a wallet"],
    visual: <MockupPayLater />,
  },
  {
    id: "widgets",
    title: "5 stitched Android home-screen widgets",
    description:
      "Pin Quick Log, Monthly Pulse, or Wallets Stack in 4×2 and compact 2×2 sizes—each with an independent balance eye toggle and built-in setup guide.",
    highlights: ["Quick Log 4×2 & 2×2", "Monthly Pulse 4×2 & 2×2", "Wallets Stack 4×2"],
    visual: <MockupWidgetsPreview />,
  },
  {
    id: "privacy",
    title: "Offline-first security & JSON backups",
    description:
      "Everything lives in an on-device SQLite database—zero required accounts, zero ads, and zero trackers. Lock with a 6-digit PIN or biometrics and back up to JSON anytime.",
    highlights: ["6-digit PIN & biometric unlock", "One-tap JSON export & restore", "Erase all local data anytime"],
    visual: <MockupSecurityBackup />,
  },
];

export function HomePage() {
  const { finish, finishId, setFinishId } = useLeatherTheme();
  const location = useLocation();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Mobile hero slider state (0 = Overview, 1 = Wallet) with live continuous scroll progress
  const [heroSlide, setHeroSlide] = useState<0 | 1>(0);
  const [heroProgress, setHeroProgress] = useState(0);
  const [isDraggingSlider, setIsDraggingSlider] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, []);

  const goToHeroSlide = useCallback((idx: 0 | 1) => {
    setIsDraggingSlider(false);
    setHeroSlide(idx);
    const el = sliderRef.current;
    if (el) {
      el.scrollTo({ left: idx * el.clientWidth, behavior: "smooth" });
    }
  }, []);

  const handleSliderScroll = useCallback(() => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const el = sliderRef.current;
      if (!el || el.clientWidth === 0) return;
      const progress = Math.max(0, Math.min(1, el.scrollLeft / el.clientWidth));
      setHeroProgress(progress);
      const nextIdx: 0 | 1 = progress >= 0.5 ? 1 : 0;
      setHeroSlide((prev) => (prev === nextIdx ? prev : nextIdx));
    });
  }, []);

  useEffect(() => {
    if (location.hash === "#contact") {
      const target = document.getElementById("contact");
      if (target) {
        setTimeout(() => target.scrollIntoView({ behavior: "smooth" }), 80);
      }
    }
  }, [location.hash]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Pitaka Website Inquiry from ${name.trim() || "Visitor"}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\nLeather Finish: ${finish.label}\n\n${message.trim()}`
    );
    window.location.href = `mailto:gjcodes@example.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <main className="pitaka-canvas-pattern">
      {/* HERO SECTION */}
      <section className="mx-auto flex min-h-[calc(100svh-74px)] max-w-[1180px] items-center overflow-x-clip px-5 py-6 sm:px-8 sm:py-10 lg:py-12">
        {isDesktop ? (
          <div className="grid w-full min-w-0 items-center gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            {/* Left Copy Column */}
            <div className="pitaka-hero-enter min-w-0">
              <h1
                className="text-[clamp(2.1rem,9.5vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.035em]"
                style={{ color: "var(--pitaka-ink)" }}
              >
                Every peso,
                <br />
                neatly pocketed.
              </h1>
              <p
                className="mt-5 max-w-[520px] text-[16px] leading-[1.68] sm:text-[17.5px]"
                style={{ color: "var(--pitaka-muted)" }}
              >
                Pitaka is a handcrafted, offline-first leather wallet for Android. Group your cash,
                GCash, Maya, bank cards, budgets, bills, and PayLater inside tactile stitched
                pockets—stored privately on your device.
              </p>

              <div className="mt-8">
                <DownloadCtaGroup />
                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] font-semibold">
                  <Link
                    to="/how-it-works"
                    className="inline-flex items-center gap-1.5 no-underline transition-opacity hover:opacity-80"
                    style={{ color: finish.accent }}
                  >
                    See how it works
                    <Icon name="arrow-right" size={15} color={finish.accent} strokeWidth={2.2} />
                  </Link>
                </div>
              </div>

              {/* Live 9-Leather-Finish Swatch Bar */}
              <div className="mt-9">
                <div className="mb-2.5 flex items-center gap-2 text-[12.5px] font-semibold">
                  <Icon name="palette" size={14} color={finish.accent} />
                  <span style={{ color: "var(--pitaka-ink)" }}>Try the 9 leather finishes:</span>
                  <span style={{ color: finish.accent }}>{finish.label}</span>
                </div>
                <div
                  className="flex flex-wrap items-center gap-2"
                  role="radiogroup"
                  aria-label="Choose leather finish"
                >
                  {LEATHER_FINISHES.map((item) => {
                    const active = item.id === finishId;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        aria-label={`${item.label} leather finish`}
                        title={item.label}
                        onClick={() => setFinishId(item.id)}
                        className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 transition-transform duration-150 hover:scale-105 active:scale-95"
                        style={{
                          borderColor: active ? item.accent : "transparent",
                          padding: 2,
                        }}
                      >
                        <span
                          className="flex h-full w-full items-center justify-center rounded-full border"
                          style={{
                            background: `linear-gradient(140deg, ${item.colors[0]}, ${item.colors[1]}, ${item.colors[2]})`,
                            borderColor: item.edge,
                            boxShadow: `inset 0 0 0 1.5px ${hexToRgba(item.thread, 0.55)}`,
                          }}
                        >
                          {active && <Icon name="check" size={12} color="#ffffff" strokeWidth={3} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <p className="mt-2 text-[12.5px]" style={{ color: "var(--pitaka-muted)" }}>
                  {finish.tagline}
                </p>
              </div>
            </div>

            {/* Right Interactive Stitched Leather Wallet */}
            <div className="pitaka-hero-enter min-w-0" style={{ animationDelay: "120ms" }}>
              <PhysicalWalletHero />
            </div>
          </div>
        ) : (
          /* Mobile / Tablet Swipeable Hero Slider (starts on Overview) + Pinned 9 Leather Finishes */
          <div className="flex w-full min-w-0 flex-col">
            {/* Stitched Leather Segmented Control with Live Sliding Thumb */}
            <div
              className="pitaka-shadow-card relative mx-auto mb-4 grid w-[244px] grid-cols-2 items-center overflow-hidden rounded-full border p-[5px]"
              style={{
                borderColor: hexToRgba(finish.accent, 0.24),
                backgroundColor: "#ffffff",
              }}
              role="tablist"
              aria-label="Hero view"
            >
              <LightLeatherSurface radius={999} doubleStitch={false} insetOuter={2.5} />

              {/* Sliding dark stitched leather thumb synced 1:1 with swipe progress */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[5px] z-[1]"
              >
                <div
                  className="pitaka-shadow-soft relative h-full w-1/2 overflow-hidden rounded-full border"
                  style={{
                    borderColor: finish.edge,
                    backgroundColor: finish.colors[1],
                    transform: `translate3d(${heroProgress * 100}%, 0, 0)`,
                    transition: isDraggingSlider
                      ? "none"
                      : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <DarkLeatherSurface radius={999} doubleStitch={false} insetOuter={2.5} />
                </div>
              </div>

              {(
                [
                  { label: "Overview", icon: "home" },
                  { label: "Wallet", icon: "leather-wallet" },
                ] as const
              ).map((tab, idx) => {
                const active = heroSlide === idx;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => goToHeroSlide(idx as 0 | 1)}
                    className={`relative z-10 row-start-1 inline-flex h-[38px] items-center justify-center gap-1.5 rounded-full border-0 bg-transparent px-3 text-[13px] font-semibold transition-colors duration-200 ${
                      idx === 0 ? "col-start-1" : "col-start-2"
                    }`}
                    style={{
                      color: active ? "#ffffff" : "var(--pitaka-ink)",
                      opacity: active ? 1 : 0.68,
                    }}
                  >
                    <Icon
                      name={tab.icon}
                      size={14}
                      color={active ? "#ffffff" : finish.accent}
                      strokeWidth={2.1}
                    />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Horizontal Swipe Carousel (edge-to-edge on mobile, smooth depth parallax) */}
            <div
              ref={sliderRef}
              onScroll={handleSliderScroll}
              onTouchStart={() => setIsDraggingSlider(true)}
              onTouchEnd={() => setIsDraggingSlider(false)}
              onPointerDown={() => setIsDraggingSlider(true)}
              onPointerUp={() => setIsDraggingSlider(false)}
              className="no-scrollbar -mx-5 flex w-[calc(100%+2.5rem)] snap-x snap-mandatory overflow-x-auto scroll-smooth sm:-mx-8 sm:w-[calc(100%+4rem)]"
            >
              {/* Slide 1: Overview */}
              <div className="flex w-full shrink-0 snap-center flex-col items-center justify-center px-5 text-center sm:px-8">
                <div
                  className="pitaka-hero-enter flex w-full min-w-0 flex-col items-center"
                  style={{
                    opacity: Math.max(0.35, 1 - heroProgress * 0.72),
                    transform: `scale(${1 - heroProgress * 0.045})`,
                    transition: isDraggingSlider
                      ? "none"
                      : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
                  }}
                >
                  <h1
                    className="text-[clamp(2.1rem,9.5vw,3.3rem)] font-extrabold leading-[1.05] tracking-[-0.035em]"
                    style={{ color: "var(--pitaka-ink)" }}
                  >
                    Every peso,
                    <br />
                    neatly pocketed.
                  </h1>
                  <p
                    className="mx-auto mt-3.5 max-w-[460px] text-[15px] leading-[1.64] sm:text-[15.5px]"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Pitaka is a handcrafted, offline-first leather wallet for Android. Group your
                    cash, GCash, Maya, bank cards, budgets, bills, and PayLater inside tactile
                    stitched pockets—stored privately on your device.
                  </p>

                  <div className="mt-5 flex w-full flex-col items-center">
                    <DownloadCtaGroup centered />
                    <div className="mt-3.5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13.5px] font-semibold">
                      <Link
                        to="/how-it-works"
                        className="inline-flex items-center gap-1.5 no-underline transition-opacity hover:opacity-80"
                        style={{ color: finish.accent }}
                      >
                        See how it works
                        <Icon name="arrow-right" size={15} color={finish.accent} strokeWidth={2.2} />
                      </Link>
                      <button
                        type="button"
                        onClick={() => goToHeroSlide(1)}
                        className="inline-flex items-center gap-1.5 border-0 bg-transparent p-0 text-[13.5px] font-semibold"
                        style={{ color: "var(--pitaka-muted)" }}
                      >
                        Try the wallet
                        <Icon name="arrow-right" size={14} color={finish.accent} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Slide 2: Interactive Wallet (pb-6 pt-3 keeps card shadow fully unclipped; overflow-hidden isolates left edge) */}
              <div className="flex w-full shrink-0 snap-center flex-col items-center justify-center overflow-hidden px-6 pb-6 pt-3 sm:px-8">
                <div
                  className="w-full"
                  style={{
                    opacity: Math.max(0.35, 0.28 + heroProgress * 0.72),
                    transform: `scale(${0.955 + heroProgress * 0.045})`,
                    transition: isDraggingSlider
                      ? "none"
                      : "transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 240ms ease",
                  }}
                >
                  <PhysicalWalletHero />
                </div>
              </div>
            </div>

            {/* Live Progress Indicator Dots */}
            <div className="mt-0 flex items-center justify-center gap-2" aria-hidden="true">
              {[0, 1].map((idx) => {
                const factor = idx === 0 ? 1 - heroProgress : heroProgress;
                return (
                  <button
                    key={idx}
                    type="button"
                    tabIndex={-1}
                    onClick={() => goToHeroSlide(idx as 0 | 1)}
                    className="h-2 rounded-full border-0 p-0"
                    style={{
                      width: 8 + factor * 16,
                      backgroundColor:
                        factor >= 0.5 ? finish.colors[1] : hexToRgba(finish.accent, 0.24),
                      transition: isDraggingSlider
                        ? "none"
                        : "width 240ms cubic-bezier(0.22, 1, 0.36, 1), background-color 200ms ease",
                    }}
                  />
                );
              })}
            </div>

            {/* Pinned 9 Leather Finish Swatch Bar (shared across both slides!) */}
            <div
              className="mt-3.5 border-t border-dashed pb-1 pt-3"
              style={{ borderColor: hexToRgba(finish.accent, 0.18) }}
            >
              <div className="mb-2 flex items-center justify-between gap-2 text-[12px] font-semibold">
                <span className="inline-flex items-center gap-1.5" style={{ color: "var(--pitaka-ink)" }}>
                  <Icon name="palette" size={13} color={finish.accent} />
                  Leather finish
                </span>
                <span style={{ color: finish.accent }}>{finish.label}</span>
              </div>
              <div
                className="flex items-center justify-between gap-1"
                role="radiogroup"
                aria-label="Choose leather finish"
              >
                {LEATHER_FINISHES.map((item) => {
                  const active = item.id === finishId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      aria-label={`${item.label} leather finish`}
                      title={item.label}
                      onClick={() => setFinishId(item.id)}
                      className="relative flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-full border-2 transition-transform duration-150 active:scale-95"
                      style={{
                        borderColor: active ? item.accent : "transparent",
                        padding: 2,
                      }}
                    >
                      <span
                        className="flex h-full w-full items-center justify-center rounded-full border"
                        style={{
                          background: `linear-gradient(140deg, ${item.colors[0]}, ${item.colors[1]}, ${item.colors[2]})`,
                          borderColor: item.edge,
                          boxShadow: `inset 0 0 0 1.5px ${hexToRgba(item.thread, 0.55)}`,
                        }}
                      >
                        {active && <Icon name="check" size={11} color="#ffffff" strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-[11.5px]" style={{ color: "var(--pitaka-muted)" }}>
                {finish.tagline}
              </p>
            </div>
          </div>
        )}
      </section>

      {/* "WHAT DOES 'PITAKA' MEAN?" INTRO BAND (Abono-inspired 2-column format) */}
      <section className="mx-auto max-w-[1180px] overflow-x-clip px-5 py-14 sm:px-8 sm:py-20">
        <Reveal>
          <div className="grid min-w-0 items-center gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:gap-12">
            <DarkLeatherCard radius={28} className="p-7 sm:p-9">
              <p className="text-[12px] font-semibold tracking-wider text-white/65 uppercase">
                pi·ta·ka · noun (Filipino)
              </p>
              <h2 className="mt-2 text-[28px] font-extrabold leading-[1.12] tracking-[-0.025em] text-white sm:text-[32px]">
                What does “Pitaka” mean?
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-white/85">
                A <strong className="font-semibold text-white">pitaka</strong> is the everyday
                Filipino word for a pocket wallet or purse—the one place you keep folded bills,
                loose coins, and essential cards within reach.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {["Cash on hand", "E-Wallets", "Bank Cards", "PayLater"].map((chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/18 bg-white/10 px-3 py-1 text-[12px] font-semibold text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </DarkLeatherCard>

            <div>
              <h2
                className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[38px]"
                style={{ color: "var(--pitaka-ink)" }}
              >
                Built for how you actually carry money.
              </h2>
              <p
                className="mt-4 text-[16px] leading-[1.72]"
                style={{ color: "var(--pitaka-muted)" }}
              >
                Most people don’t keep everything in one bank. Salary lands in BPI, groceries go
                through GCash, savings earn daily interest in Maya or GoTyme, bills ride on
                PayLater, and coffee is still paid in cash.
              </p>
              <p
                className="mt-4 text-[16px] leading-[1.72]"
                style={{ color: "var(--pitaka-muted)" }}
              >
                Pitaka brings every account into one calm, stitched leather wallet that works
                completely offline—no bank linking, no subscription traps, and no cluttered
                dashboards selling ads.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-t border-dashed pt-6" style={{ borderColor: hexToRgba(finish.accent, 0.2) }}>
                <div>
                  <p className="tabular-nums text-[26px] font-extrabold leading-none" style={{ color: finish.accent }}>
                    25
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
                    PH bank presets
                  </p>
                </div>
                <div>
                  <p className="tabular-nums text-[26px] font-extrabold leading-none" style={{ color: finish.accent }}>
                    9
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
                    Leather finishes
                  </p>
                </div>
                <div>
                  <p className="tabular-nums text-[26px] font-extrabold leading-none" style={{ color: finish.accent }}>
                    5
                  </p>
                  <p className="mt-1 text-[12.5px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
                    Android widgets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ALTERNATING FEATURE TIMELINE (Abono-inspired vertical spine) */}
      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="mx-auto max-w-[660px] text-center">
            <h2
              className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[42px]"
              style={{ color: "var(--pitaka-ink)" }}
            >
              Everything inside your pocket.
            </h2>
            <p className="mt-3.5 text-[16px] leading-[1.68]" style={{ color: "var(--pitaka-muted)" }}>
              Thoughtful details crafted to feel as dependable and tactile as the real wallet you
              keep in your bag.
            </p>
          </div>
        </Reveal>

        <div className="relative mt-16 sm:mt-20">
          {/* Center vertical stitched spine on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-6 left-1/2 top-6 hidden -translate-x-1/2 border-l-2 border-dashed lg:block"
            style={{ borderColor: hexToRgba(finish.accent, 0.2) }}
          />

          <div className="flex flex-col gap-14 lg:gap-24">
            {TIMELINE_FEATURES.map((feat, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={feat.id}>
                  <div className="relative grid min-w-0 items-center gap-8 lg:grid-cols-2 lg:gap-20">
                    {/* Spine Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-1/2 top-1/2 z-10 hidden h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 lg:block"
                      style={{
                        backgroundColor: finish.colors[1],
                        borderColor: finish.page,
                        boxShadow: `0 0 0 2px ${hexToRgba(finish.accent, 0.3)}`,
                      }}
                    />

                    {/* Text Side */}
                    <div className={`min-w-0 ${reversed ? "lg:order-2 lg:pl-4" : "lg:pr-4"}`}>
                      <h3
                        className="text-[24px] font-extrabold leading-[1.18] tracking-[-0.025em] sm:text-[28px]"
                        style={{ color: "var(--pitaka-ink)" }}
                      >
                        {feat.title}
                      </h3>
                      <p
                        className="mt-3 text-[15.5px] leading-[1.72]"
                        style={{ color: "var(--pitaka-muted)" }}
                      >
                        {feat.description}
                      </p>
                      <ul className="mt-5 flex list-none flex-col gap-2.5 p-0">
                        {feat.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-center gap-2.5 text-[14px] font-medium"
                            style={{ color: "var(--pitaka-ink)" }}
                          >
                            <span
                              className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                              style={{
                                backgroundColor: hexToRgba(finish.accent, 0.12),
                                color: finish.accent,
                              }}
                            >
                              <Icon name="check" size={12} color={finish.accent} strokeWidth={2.8} />
                            </span>
                            {h}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Visual Side */}
                    <div className={`min-w-0 ${reversed ? "lg:order-1 lg:pr-4" : "lg:pl-4"}`}>{feat.visual}</div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        <Reveal className="mt-16 text-center">
          <Link
            to="/how-it-works"
            className="pitaka-press pitaka-shadow-soft relative inline-flex items-center gap-2 overflow-hidden rounded-[16px] border px-6 py-3.5 text-[14.5px] font-semibold no-underline"
            style={{
              borderColor: hexToRgba(finish.accent, 0.28),
              backgroundColor: "#ffffff",
              color: finish.accent,
            }}
          >
            <LightLeatherSurface radius={16} doubleStitch={false} insetOuter={3} />
            <span className="relative z-10 inline-flex items-center gap-2">
              Explore full walkthrough &amp; all presets
              <Icon name="arrow-right" size={16} color={finish.accent} strokeWidth={2.2} />
            </span>
          </Link>
        </Reveal>
      </section>

      {/* 9 LEATHER FINISHES SHOWCASE STRIP */}
      <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-16">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border p-6 sm:p-10" style={{ borderColor: hexToRgba(finish.accent, 0.2), backgroundColor: "#ffffff" }}>
            <SaffianoSurface radius={30} />
            <div className="relative z-10">
              <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                  <h2
                    className="text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[34px]"
                    style={{ color: "var(--pitaka-ink)" }}
                  >
                    Nine finishes, stitched to match you.
                  </h2>
                  <p className="mt-2 max-w-[540px] text-[15px] leading-[1.65]" style={{ color: "var(--pitaka-muted)" }}>
                    Click any hide below to re-theme this entire website—just like picking your
                    wallet leather inside Pitaka Settings.
                  </p>
                </div>
                <span
                  className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[12.5px] font-semibold"
                  style={{ backgroundColor: finish.soft, color: finish.accent }}
                >
                  Active: {finish.label}
                </span>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-2.5 sm:gap-3 md:grid-cols-5 lg:grid-cols-9">
                {LEATHER_FINISHES.map((item) => {
                  const active = item.id === finishId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFinishId(item.id)}
                      className={`group flex flex-col items-center gap-2 rounded-2xl border p-2.5 text-center transition-all ${
                        active ? "pitaka-shadow-card -translate-y-0.5" : "hover:-translate-y-0.5"
                      }`}
                      style={{
                        borderColor: active ? item.accent : hexToRgba(finish.accent, 0.14),
                        backgroundColor: active ? item.soft : "rgba(255,255,255,0.75)",
                      }}
                    >
                      <span
                        className="relative flex h-14 w-full items-center justify-center overflow-hidden rounded-xl border"
                        style={{
                          background: `linear-gradient(145deg, ${item.colors[0]}, ${item.colors[1]}, ${item.colors[2]})`,
                          borderColor: item.edge,
                        }}
                      >
                        <span
                          className="pointer-events-none absolute inset-[3.5px] rounded-[8px] border border-dashed"
                          style={{ borderColor: hexToRgba(item.thread, 0.72) }}
                        />
                        {active && (
                          <Icon name="check" size={16} color="#ffffff" strokeWidth={2.8} />
                        )}
                      </span>
                      <span
                        className="text-[12px] font-bold"
                        style={{ color: active ? item.accent : "var(--pitaka-ink)" }}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* CONTACT BAND (#contact — Abono-inspired format) */}
      <section id="contact" className="mx-auto max-w-[760px] scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
        <Reveal>
          <div className="text-center">
            <h2
              className="text-[32px] font-extrabold leading-[1.1] tracking-[-0.03em] sm:text-[40px]"
              style={{ color: "var(--pitaka-ink)" }}
            >
              Get in touch.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.68]" style={{ color: "var(--pitaka-muted)" }}>
              Have feedback, a bank preset request, or a bug to report? Send a note straight to
              the developer.
            </p>
          </div>

          <LightLeatherCard radius={28} doubleStitch className="mt-9 p-6 sm:p-9">
            <form onSubmit={handleContactSubmit} className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold" style={{ color: "var(--pitaka-ink)" }}>
                  Name
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Juan dela Cruz"
                    className="rounded-[14px] border bg-white px-4 py-3 text-[14px] font-normal outline-none transition-colors"
                    style={{
                      borderColor: hexToRgba(finish.accent, 0.22),
                      color: "var(--pitaka-ink)",
                    }}
                  />
                </label>
                <label className="flex flex-col gap-1.5 text-[13px] font-semibold" style={{ color: "var(--pitaka-ink)" }}>
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="juan@example.com"
                    className="rounded-[14px] border bg-white px-4 py-3 text-[14px] font-normal outline-none transition-colors"
                    style={{
                      borderColor: hexToRgba(finish.accent, 0.22),
                      color: "var(--pitaka-ink)",
                    }}
                  />
                </label>
              </div>
              <label className="flex flex-col gap-1.5 text-[13px] font-semibold" style={{ color: "var(--pitaka-ink)" }}>
                Message
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what bank preset, widget, or improvement you'd love to see in Pitaka..."
                  className="resize-y rounded-[14px] border bg-white px-4 py-3 text-[14px] font-normal outline-none transition-colors"
                  style={{
                    borderColor: hexToRgba(finish.accent, 0.22),
                    color: "var(--pitaka-ink)",
                  }}
                />
              </label>

              <div className="mt-2 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <span className="text-[12px]" style={{ color: "var(--pitaka-muted)" }}>
                  Opens your default email client with your message prefilled.
                </span>
                <button
                  type="submit"
                  className="pitaka-press pitaka-shadow-soft relative inline-flex h-12 items-center justify-center gap-2 overflow-hidden rounded-[15px] border px-6 text-[14.5px] font-semibold text-white"
                  style={{
                    borderColor: finish.edge,
                    backgroundColor: finish.colors[1],
                  }}
                >
                  <DarkLeatherSurface radius={15} doubleStitch={false} insetOuter={2.5} />
                  <span className="relative z-10 inline-flex items-center gap-2">
                    <Icon name="mail" size={16} color="#ffffff" />
                    Send Message
                  </span>
                </button>
              </div>

              {submitted && (
                <p
                  className="mt-1 rounded-xl px-3.5 py-2.5 text-[13px] font-medium"
                  style={{
                    backgroundColor: "#e1f1e5",
                    color: "#13613c",
                  }}
                >
                  Your email draft is ready. Thank you for reaching out about Pitaka!
                </p>
              )}
            </form>
          </LightLeatherCard>
        </Reveal>
      </section>
    </main>
  );
}
