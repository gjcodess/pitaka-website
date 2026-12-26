import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useLeatherTheme } from "../context/ThemeContext";
import { WALLET_PRESETS } from "../data/presets";
import { hexToRgba } from "../theme/finishes";
import { Icon } from "./Icon";

const FEATURED_KEYS = ["cash", "gcash", "maya", "gotyme", "bpi"] as const;

// Exact coordinate geometry from mobile app's PhysicalWallet.tsx (350 x 410 space)
const WIDTH = 350;
const HEIGHT = 410;
const HINGE_Y = 153;
const SHELL_H = 250;
const FLAP_H = 143;
const POCKET_Y = 245;
const POCKET_H = 158;
const CARD_H = 166;
const CARD_STEP = 32;
const STOWED_Y = 258;

const SHELL_PATH = "M1 1H349V223Q349 249 323 249H27Q1 249 1 223Z";
const SHELL_SEAM = "M8 2V223Q8 242 27 242H323Q342 242 342 223V2";
const FLAP_PATH =
  "M1 1H349V98Q349 119 326 119H234C210 119 201 141 175 141C149 141 140 119 116 119H24Q1 119 1 98Z";
const FLAP_SEAM =
  "M8 5V97Q8 112 25 112H116C142 112 151 134 175 134C199 134 208 112 234 112H325Q342 112 342 97V5";
const FLAP_INNER_SEAM =
  "M13 5V96Q13 107 26 107H116C144 107 153 129 175 129C197 129 206 107 234 107H324Q337 107 337 96V5";
const POCKET_PATH =
  "M1 26Q1 2 25 2C48 2 54 15 78 15H272C296 15 302 2 325 2Q349 2 349 26V131Q349 157 323 157H27Q1 157 1 131Z";
const POCKET_SEAM =
  "M8 26Q8 9 26 9C48 9 55 22 78 22H272C295 22 302 9 324 9Q342 9 342 26V130Q342 150 322 150H28Q8 150 8 130Z";
const POCKET_INNER =
  "M13 27Q13 14 27 14C48 14 55 27 78 27H272C295 27 302 14 323 14Q337 14 337 27V129Q337 145 321 145H29Q13 145 13 129Z";

function parseMoney(raw: string): number {
  const num = Number(raw.replace(/[^0-9.-]/g, ""));
  return Number.isFinite(num) ? num : 0;
}

function formatMoneyParts(value: number): { whole: string; cents: string } {
  const abs = Math.abs(value);
  const formatted = abs.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const [whole, cents = "00"] = formatted.split(".");
  return { whole, cents };
}

/**
 * Interactive Physical Stitched Leather Wallet faithful to PhysicalWallet.tsx
 * in the Pitaka mobile app:
 * - Double-height 3D hinged flap centered strictly on HINGE_Y (y = 153)
 * - Two-phase choreographed animation: cards stow down before flap closes; flap opens before cards fan up
 * - Front stitched pocket displays Available Funds + Monthly In/Out summary (exact app layout)
 * - Click any card to peek its balance & monthly flow in the readout strip below
 */
export function PhysicalWalletHero() {
  const { finish } = useLeatherTheme();
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const [selectedKey, setSelectedKey] = useState<string>("bpi");
  const [hidden, setHidden] = useState(false);

  // Choreographed multi-phase animation states matching PhysicalWallet.tsx:
  // On CLOSE: stow cards -> fold flap down -> ONLY THEN glide wallet into the middle
  // On OPEN:  slide wallet down first -> swing flap open -> fan cards up
  const [isOpen, setIsOpen] = useState(true);
  const [isCentered, setIsCentered] = useState(false);
  const [cardsOut, setCardsOut] = useState(true);
  const [flapOpen, setFlapOpen] = useState(true);
  const [flapOnTop, setFlapOnTop] = useState(false);
  const timerRef = useRef<number[]>([]);

  const clearTimers = () => {
    timerRef.current.forEach((id) => window.clearTimeout(id));
    timerRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const toggleWallet = () => {
    clearTimers();
    if (isOpen) {
      // CLOSE:
      // 1) Cards stow smoothly down into pocket (t = 0ms)
      // 2) Flap swings forward (t = 180ms), crosses 90deg -> lands on top (t = 370ms)
      // 3) Once flap is safely folded below the top buttons, glide wallet into the vertical middle (t = 440ms)
      setIsOpen(false);
      setCardsOut(false);
      const t1 = window.setTimeout(() => {
        setFlapOpen(false);
      }, 180);
      const t2 = window.setTimeout(() => {
        setFlapOnTop(true);
      }, 370);
      const t3 = window.setTimeout(() => {
        setIsCentered(true);
      }, 440);
      timerRef.current = [t1, t2, t3];
    } else {
      // OPEN:
      // 1) Immediately slide wallet down to create headroom above (t = 0ms)
      // 2) Start swinging flap open as the wallet moves down (t = 90ms)
      // 3) Drop flap behind card bay & fan cards smoothly up (t = 300ms / 320ms)
      setIsOpen(true);
      setIsCentered(false);
      const t1 = window.setTimeout(() => {
        setFlapOpen(true);
      }, 90);
      const t2 = window.setTimeout(() => {
        setFlapOnTop(false);
      }, 300);
      const t3 = window.setTimeout(() => {
        setCardsOut(true);
      }, 320);
      timerRef.current = [t1, t2, t3];
    }
  };

  const cards = useMemo(
    () =>
      FEATURED_KEYS.map((key) => WALLET_PRESETS.find((w) => w.key === key)!).filter(Boolean),
    []
  );

  const selectedCard = cards.find((c) => c.key === selectedKey) ?? cards[cards.length - 1];

  const totals = useMemo(() => {
    const balance = cards.reduce((sum, c) => sum + parseMoney(c.sampleBalance), 0);
    const earned = cards.reduce((sum, c) => sum + parseMoney(c.sampleIn), 0);
    const spent = cards.reduce((sum, c) => sum + Math.abs(parseMoney(c.sampleOut)), 0);
    return {
      parts: formatMoneyParts(balance),
      earned: earned.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      spent: spent.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    };
  }, [cards]);

  const gradShell = `pwShell_${uid}`;
  const gradPocket = `pwPocket_${uid}`;
  const gradFlapOut = `pwFlapOut_${uid}`;
  const gradFlapIn = `pwFlapIn_${uid}`;
  const grainDark = `pwGrainDark_${uid}`;
  const grainLight = `pwGrainLight_${uid}`;
  const hingeGrad = `pwHinge_${uid}`;

  // Percent helpers against exact 350 x 410 coordinate box
  const pctY = (px: number) => `${(px / HEIGHT) * 100}%`;
  const pctX = (px: number) => `${(px / WIDTH) * 100}%`;

  const svgGrainDefs = (
    <>
      <pattern id={grainDark} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M1 1l1.4 .5m2 3l1 .6M1 5l.6 -.3" stroke="#071522" strokeWidth="0.7" opacity="0.45" />
        <path d="M2 2l1 .5m-2 3l1 .4M4 2l.9 -.3" stroke={finish.thread} strokeWidth="0.65" opacity="0.24" />
      </pattern>
      <pattern id={grainLight} width="6" height="6" patternUnits="userSpaceOnUse">
        <path d="M1 1l1.4 .5m2 3l1 .6M1 5l.6 -.3" stroke="#071522" strokeWidth="0.65" opacity="0.38" />
        <path d="M2 2l1 .5m-2 3l1 .4M4 2l.9 -.3" stroke={finish.thread} strokeWidth="0.6" opacity="0.22" />
      </pattern>
    </>
  );

  return (
    <div className="relative mx-auto w-full min-w-0 max-w-[388px] select-none">
      {/* Top interactive status bar — always above the 3D wallet layer */}
      <div className="relative z-40 mb-4 flex items-center justify-between gap-2 px-1">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
          style={{
            backgroundColor: hexToRgba(finish.accent, 0.09),
            color: finish.accent,
          }}
        >
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: finish.colors[0] }} />
          {finish.label} Leather
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setHidden((h) => !h)}
            className="pitaka-press inline-flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-[11.5px] font-semibold"
            style={{
              borderColor: hexToRgba(finish.accent, 0.22),
              color: finish.accent,
            }}
            aria-label={hidden ? "Show balances" : "Hide balances"}
          >
            <Icon name={hidden ? "eye" : "eye-off"} size={13} color={finish.accent} />
            {hidden ? "Show" : "Hide"}
          </button>
          <button
            type="button"
            onClick={toggleWallet}
            className="pitaka-press inline-flex items-center gap-1.5 rounded-full border bg-white px-2.5 py-1 text-[11.5px] font-semibold"
            style={{
              borderColor: hexToRgba(finish.accent, 0.22),
              color: finish.accent,
            }}
          >
            <Icon name="wallet" size={13} color={finish.accent} />
            {isOpen ? "Close" : "Open"}
          </button>
        </div>
      </div>

      {/* Physical Wallet Stage (exact 350 x 410 proportions) */}
      <div className="relative mx-auto w-full max-w-[366px]">
        <div
          className="relative mx-auto w-full"
          style={{
            aspectRatio: `${WIDTH} / ${HEIGHT}`,
            transform: isCentered ? "translateY(-17.8%)" : "translateY(0%)",
            transition: "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
            filter: "drop-shadow(0px 18px 26px rgba(14, 20, 30, 0.22))",
          }}
        >
          {/* 1. Back Shell (y = 153..403) */}
          <div
            className="pointer-events-none absolute inset-x-0"
            style={{ top: pctY(HINGE_Y), height: pctY(SHELL_H), zIndex: 1 }}
          >
            <svg viewBox={`0 0 ${WIDTH} ${SHELL_H}`} className="h-full w-full">
              <defs>
                <linearGradient id={gradShell} x1="10%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0" stopColor={finish.colors[1]} />
                  <stop offset="0.55" stopColor={finish.colors[1]} />
                  <stop offset="1" stopColor={finish.colors[2]} />
                </linearGradient>
                {svgGrainDefs}
              </defs>
              <path d={SHELL_PATH} fill={`url(#${gradShell})`} stroke={finish.edge} strokeWidth="1.5" />
              <path d={SHELL_PATH} fill={`url(#${grainDark})`} />
              <path
                d={SHELL_SEAM}
                fill="none"
                stroke={finish.thread}
                strokeWidth="1.05"
                strokeDasharray="3.5 3"
                strokeLinecap="round"
                opacity="0.82"
              />
            </svg>
          </div>

          {/* 2. Double-height 3D Hinged Flap (center strictly at y = HINGE_Y = 153) */}
          <div
            className="pointer-events-none absolute inset-x-0"
            style={{
              top: pctY(HINGE_Y - FLAP_H),
              height: pctY(FLAP_H * 2),
              zIndex: flapOnTop ? 35 : 5,
              perspective: 1100,
            }}
          >
            <div
              className="relative h-full w-full"
              style={{
                transformStyle: "preserve-3d",
                transformOrigin: "center center",
                transform: flapOpen ? "rotateX(178deg)" : "rotateX(0deg)",
                transition: "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              {/* Inner flap lining — visible when OPEN (straight hinge flush at y=153, curved snap tab at top y=10) */}
              <div
                className="wallet-flap-face absolute inset-x-0 bottom-0 h-1/2"
                style={{ transform: "rotateX(180deg)" }}
              >
                <svg
                  viewBox={`0 0 ${WIDTH} ${FLAP_H}`}
                  className="h-full w-full"
                  style={{ transform: "scaleY(-1)" }}
                >
                  <defs>
                    <linearGradient id={gradFlapIn} x1="10%" y1="0%" x2="90%" y2="100%">
                      <stop offset="0" stopColor={finish.colors[1]} />
                      <stop offset="0.6" stopColor={finish.colors[1]} />
                      <stop offset="1" stopColor={finish.colors[2]} />
                    </linearGradient>
                  </defs>
                  <path d={FLAP_PATH} fill={`url(#${gradFlapIn})`} stroke={finish.edge} strokeWidth="1.5" />
                  <path d={FLAP_PATH} fill={`url(#${grainLight})`} />
                  <path
                    d={FLAP_SEAM}
                    fill="none"
                    stroke={finish.thread}
                    strokeWidth="1.05"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                    opacity="0.72"
                  />
                  <path
                    d={FLAP_INNER_SEAM}
                    fill="none"
                    stroke={finish.thread}
                    strokeWidth="0.8"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                    opacity="0.35"
                  />
                  {/* Inner snap socket */}
                  <circle cx="175" cy="114" r="9" fill="#14212b" stroke="#071522" strokeWidth="1" />
                  <circle cx="175" cy="114" r="5.5" fill="none" stroke={finish.thread} opacity="0.48" />
                </svg>
                {/* Embossed subtle Pitaka mark (upright inside open curve, matches PhysicalWallet.tsx) */}
                <img
                  src="/assets/brand/pitaka-wallet-mark-white.webp"
                  alt=""
                  className="pointer-events-none absolute left-1/2 top-[28%] h-[42px] w-[42px] -translate-x-1/2 object-contain opacity-30"
                />
              </div>

              {/* Outer flap cover — visible when CLOSED (y = 153..296, snaps cleanly over pocket) */}
              <button
                type="button"
                onClick={toggleWallet}
                aria-label="Open wallet"
                className="wallet-flap-face absolute inset-x-0 bottom-0 h-1/2 cursor-pointer border-0 bg-transparent p-0"
                style={{ pointerEvents: !isOpen ? "auto" : "none" }}
              >
                <svg viewBox={`0 0 ${WIDTH} ${FLAP_H}`} className="h-full w-full">
                  <defs>
                    <linearGradient id={gradFlapOut} x1="10%" y1="0%" x2="90%" y2="100%">
                      <stop offset="0" stopColor={finish.colors[0]} />
                      <stop offset="0.45" stopColor={finish.colors[1]} />
                      <stop offset="1" stopColor={finish.colors[2]} />
                    </linearGradient>
                    <linearGradient id={`stud_${uid}`} x1="0%" y1="0%" x2="80%" y2="100%">
                      <stop offset="0" stopColor="#e8ebeb" />
                      <stop offset="0.45" stopColor="#949c9f" />
                      <stop offset="1" stopColor="#333c42" />
                    </linearGradient>
                  </defs>
                  <path d={FLAP_PATH} fill={`url(#${gradFlapOut})`} stroke={finish.edge} strokeWidth="1.5" />
                  <path d={FLAP_PATH} fill={`url(#${grainDark})`} />
                  <path
                    d={FLAP_SEAM}
                    fill="none"
                    stroke={finish.thread}
                    strokeWidth="1.05"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                    opacity="0.86"
                  />
                  <path
                    d={FLAP_INNER_SEAM}
                    fill="none"
                    stroke={finish.thread}
                    strokeWidth="0.8"
                    strokeDasharray="3.5 3"
                    strokeLinecap="round"
                    opacity="0.42"
                  />
                  {/* Metallic snap button stud */}
                  <circle cx="175" cy="114" r="9.5" fill={`url(#stud_${uid})`} stroke="#071522" strokeWidth="1" />
                  <circle cx="175" cy="114" r="5" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.8" />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 top-[30%] flex flex-col items-center justify-center gap-1.5 text-white/90">
                  <img
                    src="/assets/brand/pitaka-wallet-mark-white.webp"
                    alt=""
                    className="h-9 w-9 object-contain opacity-90"
                  />
                  <span className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold tracking-wide text-white/80">
                    <Icon name="lock" size={12} color="#e3e9e9" strokeWidth={2.2} />
                    Tap to open
                  </span>
                </div>
              </button>
            </div>
          </div>

          {/* 3. Seamless Hinge Crease joining Flap & Back Shell (y = 151..157) */}
          <div
            className="pointer-events-none absolute inset-x-[1px]"
            style={{ top: pctY(HINGE_Y - 2), height: pctY(6), zIndex: 8 }}
          >
            <svg viewBox={`0 0 ${WIDTH} 6`} preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id={hingeGrad} x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0" stopColor={finish.colors[1]} />
                  <stop offset="0.5" stopColor={finish.edge} />
                  <stop offset="1" stopColor={finish.colors[1]} />
                </linearGradient>
              </defs>
              <rect width={WIDTH} height="6" fill={`url(#${hingeGrad})`} />
            </svg>
          </div>

          {/* 4. Card Bay (clipped strictly inside the pocket silhouette so zero edges peek out) */}
          <div
            className="absolute inset-x-0 top-0 overflow-hidden rounded-b-[26px]"
            style={{
              height: pctY(398),
              left: pctX(12),
              right: pctX(12),
              zIndex: 14,
              pointerEvents: cardsOut ? "auto" : "none",
            }}
          >
            {cards.map((card, slot) => {
              const isSelected = card.key === selectedKey;
              // PhysicalWallet.tsx: restY = 200 - (page.length - 1 - slot) * CARD_STEP
              const restY = 200 - (cards.length - 1 - slot) * CARD_STEP;
              const y = cardsOut ? restY + (isSelected ? -6 : 0) : STOWED_Y;
              const topPct = (y / 398) * 100;
              const heightPct = (CARD_H / 398) * 100;
              const delayMs = cardsOut ? slot * 36 : (cards.length - 1 - slot) * 28;

              return (
                <button
                  key={card.key}
                  type="button"
                  onClick={() => setSelectedKey(card.key)}
                  aria-label={`Select ${card.name} card`}
                  className="absolute inset-x-0 flex w-full flex-col justify-start overflow-hidden rounded-t-[20px] border border-white/15 px-4 pt-[9px] text-left"
                  style={{
                    top: `${topPct}%`,
                    height: `${heightPct}%`,
                    zIndex: slot + 1,
                    backgroundColor: card.bgFallback,
                    opacity: cardsOut ? 1 : 0,
                    transform: `scale(${isSelected && cardsOut ? 1.012 : 1})`,
                    transition: `top 340ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, opacity 180ms ease ${cardsOut ? delayMs : 120}ms, transform 220ms cubic-bezier(0.22, 1, 0.36, 1)`,
                    boxShadow: isSelected
                      ? "0 -4px 16px rgba(0,0,0,0.42), inset 0 1px 0 rgba(255,255,255,0.45)"
                      : "0 -2px 10px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.18)",
                  }}
                >
                  <img
                    src={`/assets/cards/${card.key}.webp`}
                    alt=""
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                  />
                  {/* Readability gradient matching PhysicalWallet radial balance fade */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0.1) 34%, rgba(0,0,0,0.26) 100%)",
                    }}
                  />
                  <div className="relative z-10 flex w-full items-center justify-between gap-2">
                    <img
                      src={`/assets/wordmarks/${card.key}.webp`}
                      alt={card.name}
                      className="h-[14px] w-auto max-w-[96px] object-contain object-left sm:h-[16px] sm:max-w-[110px]"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                    <span className="tabular-nums text-[12px] font-bold leading-none tracking-tight text-white sm:text-[13.5px]">
                      {hidden ? "₱ •••••" : `₱${card.sampleBalance}`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* 5. Front Curved Stitched Pocket (y = 245..403) */}
          <div
            className="pointer-events-none absolute inset-x-0"
            style={{ top: pctY(POCKET_Y), height: pctY(POCKET_H), zIndex: 25 }}
          >
            <svg viewBox={`0 0 ${WIDTH} ${POCKET_H}`} className="h-full w-full">
              <defs>
                <linearGradient id={gradPocket} x1="10%" y1="0%" x2="90%" y2="100%">
                  <stop offset="0" stopColor={finish.colors[0]} />
                  <stop offset="0.32" stopColor={finish.colors[1]} />
                  <stop offset="1" stopColor={finish.colors[2]} />
                </linearGradient>
              </defs>
              <path d={POCKET_PATH} fill={`url(#${gradPocket})`} stroke={finish.edge} strokeWidth="1.5" />
              <path d={POCKET_PATH} fill={`url(#${grainDark})`} />
              <path
                d={POCKET_SEAM}
                fill="none"
                stroke={finish.thread}
                strokeWidth="1.05"
                strokeDasharray="3.5 3"
                strokeLinecap="round"
                opacity="0.86"
              />
              <path
                d={POCKET_INNER}
                fill="none"
                stroke={finish.thread}
                strokeWidth="0.8"
                strokeDasharray="3.5 3"
                strokeLinecap="round"
                opacity="0.42"
              />
            </svg>

            {/* Exact Pocket Summary positioned strictly BELOW the closed flap snap (y = 294..394 in 350x410) */}
            <div
              className="absolute inset-x-0 flex flex-col items-center justify-center px-6 text-center"
              style={{
                top: `${((HINGE_Y + FLAP_H - POCKET_Y + 2) / POCKET_H) * 100}%`,
                bottom: `${(9 / POCKET_H) * 100}%`,
                zIndex: 40,
              }}
            >
              <span className="text-[10px] font-medium leading-none tracking-wide text-white/70">
                Available funds
              </span>
              <div className="tabular-nums mt-0.5 text-[22px] font-extrabold leading-[1.06] tracking-tight text-[#f0f1eb] sm:text-[26px]">
                {hidden ? (
                  "₱ ••••••"
                ) : (
                  <>
                    <span className="text-[14px] font-bold sm:text-[15px]">₱&thinsp;</span>
                    {totals.parts.whole}
                    <span className="text-[14px] font-bold opacity-55 sm:text-[15px]">.{totals.parts.cents}</span>
                  </>
                )}
              </div>
              <span className="mt-0.5 text-[10px] font-medium leading-none text-white/60">
                {cards.length} cards in your wallet
              </span>

              <div className="mt-2 flex items-center justify-center gap-4 border-t border-white/12 pt-1.5">
                <div className="text-center leading-tight">
                  <p className="text-[9px] font-medium text-white/55">Jun in</p>
                  <p className="tabular-nums text-[11px] font-bold text-[#f0f1eb]">
                    {hidden ? "••••" : (
                      <>
                        <span className="text-emerald-300">+</span>₱{totals.earned}
                      </>
                    )}
                  </p>
                </div>
                <span className="h-4 w-px bg-white/15" />
                <div className="text-center leading-tight">
                  <p className="text-[9px] font-medium text-white/55">Jun out</p>
                  <p className="tabular-nums text-[11px] font-bold text-[#f0f1eb]">
                    {hidden ? "••••" : (
                      <>
                        <span className="text-rose-300">-</span>₱{totals.spent}
                      </>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Flash-card mini readout strip beneath wallet — glides smoothly with wallet state */}
      <div
        className="pitaka-shadow-card relative mt-2 flex items-center justify-between gap-2 overflow-hidden rounded-2xl border bg-white px-3 py-2.5 sm:gap-3 sm:px-4 sm:py-3"
        style={{
          borderColor: hexToRgba(finish.accent, 0.2),
          transform: isCentered ? "translateY(-54px)" : "translateY(0px)",
          transition: "transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={`/assets/logos/${selectedCard.key}.webp`}
            alt={selectedCard.name}
            className="h-9 w-9 shrink-0 rounded-[11px] object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
              {selectedCard.name}
            </p>
            <p className="truncate text-[11.5px]" style={{ color: "var(--pitaka-muted)" }}>
              {selectedCard.sampleAccount}
              <span className="hidden sm:inline"> · Tap a card</span>
            </p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-3 text-right tabular-nums">
          <div>
            <p className="text-[10.5px] font-semibold uppercase" style={{ color: "var(--pitaka-muted)" }}>
              In
            </p>
            <p className="text-[12.5px] font-bold" style={{ color: "#13613c" }}>
              {hidden ? "••••" : selectedCard.sampleIn}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] font-semibold uppercase" style={{ color: "var(--pitaka-muted)" }}>
              Out
            </p>
            <p className="text-[12.5px] font-bold" style={{ color: "#be123c" }}>
              {hidden ? "••••" : selectedCard.sampleOut}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
