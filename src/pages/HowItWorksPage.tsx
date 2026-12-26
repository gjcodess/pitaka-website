import { useState } from "react";
import { AppShowcaseGallery } from "../components/AppShowcaseGallery";
import { Icon } from "../components/Icon";
import { DarkLeatherCard, LightLeatherCard, SaffianoSurface } from "../components/LeatherSurface";
import { Reveal } from "../components/Reveal";
import { DownloadCtaGroup } from "../components/StoreButtons";
import { useLeatherTheme } from "../context/ThemeContext";
import { PAYLATER_PRESETS, WALLET_PRESETS, WIDGET_PREVIEWS } from "../data/presets";
import { hexToRgba } from "../theme/finishes";

const STEPS = [
  {
    number: "01",
    title: "Unfold your wallet & set your greeting",
    body: "Open Pitaka for the first time, watch the stitched leather flap snap open, tour the highlights, and enter your first name—no account signup or email required.",
    tip: "Everything starts immediately inside an on-device SQLite database.",
  },
  {
    number: "02",
    title: "Stock your Cash, E-Wallets & Bank cards",
    body: "Pick from 25 ready-made presets (GCash, Maya, BPI, BDO, GoTyme, MariBank, UnionBank, Wise, PayPal, Cash, and more) or add custom accounts with your own labels and ordering.",
    tip: "Use the eye toggle on Home or mark individual wallets as hidden anytime.",
  },
  {
    number: "03",
    title: "Choose your leather finish",
    body: "Match Pitaka to your mood across 9 crafted hides—Onyx, Midnight, Saddle, Evergreen, Oxblood, Cognac, Slate, Plum, or Olive. Stitching, grain textures, and embroidered headers update together.",
    tip: "You can even switch finishes right on this website from the header.",
  },
  {
    number: "04",
    title: "Log transactions in seconds—or with AI",
    body: "Tap + to record expenses, income, transfers, or balance updates with custom categories and receipt photos. Or launch AI Quick Log to turn plain phrases like “lunch 250 cash” into reviewed drafts.",
    tip: "AI parsing is optional and only sends the short phrase, wallet names, category names, and local date/time.",
  },
  {
    number: "05",
    title: "Track bills, PayLater & monthly budgets",
    body: "Set recurring bills and paydays with local notifications, log installments across 8 PayLater providers, and monitor category spending limits with visual treemaps and month-by-month filtering.",
    tip: "Paying a bill or PayLater item deducts directly from the wallet you pick.",
  },
  {
    number: "06",
    title: "Pin home-screen widgets & back up safely",
    body: "Add any of Pitaka’s 5 stitched Android widgets (4×2 or compact 2×2) to check funds and log on the fly. Lock your app with a 6-digit PIN or biometrics, and export JSON backups whenever you upgrade phones.",
    tip: "Each widget has its own independent balance visibility eye toggle.",
  },
];

const CHEAT_SHEET = [
  {
    title: "Hold-to-Peek Flash Card",
    detail: "Press and hold any wallet card in the stacked pocket to pop out a live balance and monthly In/Out cashflow preview.",
  },
  {
    title: "Independent Widget Eye Toggles",
    detail: "Hide balances on your Android home-screen widgets while keeping your in-app view visible—or vice versa.",
  },
  {
    title: "Batch AI Quick Log",
    detail: "Enter several transactions in one line separated by commas, including past dates like “yesterday” or “May 29”.",
  },
  {
    title: "Safe Category Deletion",
    detail: "Deleting a custom category lets you safely reassign its existing transactions so your totals stay accurate.",
  },
  {
    title: "Hidden Wallets",
    detail: "Tuck away emergency funds or private accounts so they stay excluded from your combined Home balance.",
  },
  {
    title: "Customize Home Sections",
    detail: "Reorder or toggle Home screen modules so your favorite summary cards sit right under the leather pocket.",
  },
  {
    title: "Receipt Attachments",
    detail: "Snap a photo or pick from your gallery on any expense. Photos stay stored locally on your device.",
  },
  {
    title: "Portable JSON Backups",
    detail: "Export your entire wallet state as a single local JSON file and restore it in seconds on another device.",
  },
];

const GROUPS = ["E-wallet", "Digital Bank", "Bank", "Cash"] as const;

export function HowItWorksPage() {
  const { finish } = useLeatherTheme();
  const [openTip, setOpenTip] = useState<string | null>(CHEAT_SHEET[0].title);

  return (
    <main className="pitaka-canvas-pattern">
      {/* Header */}
      <section className="mx-auto max-w-[1180px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="pitaka-hero-enter max-w-[700px]">
          <h1
            className="text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[52px]"
            style={{ color: "var(--pitaka-ink)" }}
          >
            How Pitaka works.
          </h1>
          <p className="mt-4 text-[16.5px] leading-[1.7]" style={{ color: "var(--pitaka-muted)" }}>
            From first launch to daily tracking, home-screen widgets, and backups—here’s how
            everything fits inside one stitched pocket.
          </p>
        </div>
      </section>

      {/* 6-Step Numbered Timeline */}
      <section className="mx-auto max-w-[1180px] px-5 py-8 sm:px-8 sm:py-12">
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-[23px] top-8 border-l-2 border-dashed md:left-1/2 md:-translate-x-1/2"
            style={{ borderColor: hexToRgba(finish.accent, 0.22) }}
          />

          <div className="flex flex-col gap-10 md:gap-14">
            {STEPS.map((step, idx) => {
              const reversed = idx % 2 === 1;
              return (
                <Reveal key={step.number}>
                  <div className="relative grid items-center gap-5 md:grid-cols-2 md:gap-16">
                    {/* Number badge */}
                    <span
                      className="pitaka-shadow-soft absolute left-0 top-1 z-10 inline-flex h-12 w-12 items-center justify-center rounded-full border-2 text-[14px] font-extrabold text-white md:left-1/2 md:top-1/2 md:-translate-x-1/2 md:-translate-y-1/2"
                      style={{
                        backgroundColor: finish.colors[1],
                        borderColor: finish.page,
                        boxShadow: `0 0 0 1.5px ${hexToRgba(finish.accent, 0.35)}`,
                      }}
                    >
                      {step.number}
                    </span>

                    <div className={`pl-16 md:pl-0 ${reversed ? "md:order-2 md:pl-6" : "md:pr-6 md:text-right"}`}>
                      <h2
                        className="text-[22px] font-extrabold leading-[1.2] tracking-[-0.02em] sm:text-[25px]"
                        style={{ color: "var(--pitaka-ink)" }}
                      >
                        {step.title}
                      </h2>
                      <p
                        className="mt-2.5 text-[15px] leading-[1.7]"
                        style={{ color: "var(--pitaka-muted)" }}
                      >
                        {step.body}
                      </p>
                    </div>

                    <div className={`pl-16 md:pl-0 ${reversed ? "md:order-1 md:pr-6" : "md:pl-6"}`}>
                      <LightLeatherCard radius={20} className="p-4 sm:p-5">
                        <div className="flex items-start gap-3">
                          <span
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                            style={{
                              backgroundColor: hexToRgba(finish.accent, 0.1),
                              color: finish.accent,
                            }}
                          >
                            <Icon name="info" size={16} color={finish.accent} />
                          </span>
                          <div>
                            <p className="text-[11.5px] font-bold uppercase" style={{ color: finish.accent }}>
                              Good to know
                            </p>
                            <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: "var(--pitaka-ink)" }}>
                              {step.tip}
                            </p>
                          </div>
                        </div>
                      </LightLeatherCard>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Real App Screenshots & Play Store Posters */}
      <Reveal>
        <AppShowcaseGallery />
      </Reveal>

      {/* Supported 25 PH Wallets & Banks */}
      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
        <Reveal>
          <div className="mb-10 max-w-[660px]">
            <h2
              className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[36px]"
              style={{ color: "var(--pitaka-ink)" }}
            >
              All 25 wallet &amp; bank presets.
            </h2>
            <p className="mt-2.5 text-[15.5px] leading-[1.68]" style={{ color: "var(--pitaka-muted)" }}>
              Every preset ships with bespoke card backgrounds and crisp white wordmarks—and you
              can still create unlimited custom wallets.
            </p>
          </div>

          <div className="flex flex-col gap-10">
            {GROUPS.map((group) => {
              const items = WALLET_PRESETS.filter((w) => w.group === group);
              return (
                <div key={group}>
                  <h3
                    className="mb-3.5 text-[14px] font-bold tracking-wide uppercase"
                    style={{ color: finish.accent }}
                  >
                    {group === "Cash" ? "Cash" : `${group}s`} ({items.length})
                  </h3>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {items.map((w) => (
                      <div
                        key={w.key}
                        className="pitaka-shadow-soft relative flex h-20 flex-col items-center justify-center overflow-hidden rounded-[18px] border border-white/20 p-3 transition-transform hover:-translate-y-0.5"
                        style={{ backgroundColor: w.bgFallback }}
                      >
                        <img
                          src={`/assets/cards/${w.key}.webp`}
                          alt=""
                          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/22" />
                        <img
                          src={`/assets/wordmarks/${w.key}.webp`}
                          alt={w.name}
                          className={`relative z-10 w-auto max-w-[84%] object-contain ${
                            w.wordmarkRatio < 1.8 ? "max-h-[34px]" : w.wordmarkRatio > 6.5 ? "max-h-[16px]" : "max-h-[21px]"
                          }`}
                          style={{ filter: "brightness(0) invert(1)" }}
                        />
                        <span className="sr-only">{w.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            {/* PayLater */}
            <div>
              <h3
                className="mb-3.5 text-[14px] font-bold tracking-wide uppercase"
                style={{ color: finish.accent }}
              >
                PayLater Providers ({PAYLATER_PRESETS.length})
              </h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PAYLATER_PRESETS.map((p) => (
                  <div
                    key={p.key}
                    className="pitaka-shadow-soft flex h-16 items-center justify-center rounded-[18px] border border-black/10 px-4"
                    style={{ backgroundColor: p.accent }}
                  >
                    <img
                      src={`/assets/paylater/${p.key}.webp`}
                      alt={p.name}
                      className="max-h-[20px] w-auto max-w-[80%] object-contain"
                      style={p.ink === "#000000" ? { filter: "brightness(0)" } : undefined}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5 Android Widgets Showcase */}
      <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[30px] border p-6 sm:p-10" style={{ borderColor: hexToRgba(finish.accent, 0.2), backgroundColor: "#ffffff" }}>
            <SaffianoSurface radius={30} />
            <div className="relative z-10">
              <h2
                className="text-[28px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[34px]"
                style={{ color: "var(--pitaka-ink)" }}
              >
                Five Android home-screen widgets.
              </h2>
              <p className="mt-2 max-w-[580px] text-[15px] leading-[1.65]" style={{ color: "var(--pitaka-muted)" }}>
                Available in both wide 4×2 and compact 2×2 sizes, styled with Pitaka’s stitched
                leather look and independent eye toggles.
              </p>

              <div className="mt-8 grid gap-5 md:grid-cols-3">
                {WIDGET_PREVIEWS.slice(0, 3).map((w) => (
                  <div key={w.id} className="flex flex-col gap-3">
                    <img
                      src={w.image}
                      alt={`${w.name} ${w.size} widget`}
                      className="pitaka-shadow-card w-full rounded-2xl border border-black/10 object-cover"
                    />
                    <div>
                      <p className="text-[15px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
                        {w.name}{" "}
                        <span className="ml-1 text-[12px] font-semibold" style={{ color: finish.accent }}>
                          {w.size}
                        </span>
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed" style={{ color: "var(--pitaka-muted)" }}>
                        {w.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:max-w-[700px]">
                {WIDGET_PREVIEWS.slice(3).map((w) => (
                  <div key={w.id} className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                    <img
                      src={w.image}
                      alt={`${w.name} ${w.size} widget`}
                      className="pitaka-shadow-soft h-28 w-28 shrink-0 rounded-2xl border border-black/10 object-cover"
                    />
                    <div>
                      <p className="text-[14.5px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
                        {w.name}
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed" style={{ color: "var(--pitaka-muted)" }}>
                        {w.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Pitaka Cheat Sheet Grid (Abono-inspired 2-column grid) */}
      <section className="mx-auto max-w-[1180px] px-5 py-16 sm:px-8">
        <Reveal>
          <div className="mx-auto mb-10 max-w-[600px] text-center">
            <h2
              className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-[36px]"
              style={{ color: "var(--pitaka-ink)" }}
            >
              Pitaka cheat sheet.
            </h2>
            <p className="mt-2.5 text-[15.5px]" style={{ color: "var(--pitaka-muted)" }}>
              Quick tips for getting the most out of your digital leather wallet.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {CHEAT_SHEET.map((item) => {
              const isOpen = openTip === item.title;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setOpenTip(isOpen ? null : item.title)}
                  aria-expanded={isOpen}
                  className="pitaka-shadow-soft relative min-w-0 overflow-hidden rounded-[20px] border bg-white px-4 py-3.5 text-left transition-all sm:px-5 sm:py-4"
                  style={{ borderColor: hexToRgba(finish.accent, isOpen ? 0.34 : 0.16) }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-3 text-[14.5px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
                      <span
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl"
                        style={{ backgroundColor: finish.soft, color: finish.accent }}
                      >
                        <Icon name="info" size={16} color={finish.accent} />
                      </span>
                      {item.title}
                    </span>
                    <Icon
                      name={isOpen ? "up" : "chevron"}
                      size={16}
                      color={finish.accent}
                      strokeWidth={2.2}
                    />
                  </div>
                  {isOpen && (
                    <p
                      className="mt-3 border-t border-dashed pt-3 text-[13.5px] leading-relaxed"
                      style={{
                        borderColor: hexToRgba(finish.accent, 0.16),
                        color: "var(--pitaka-muted)",
                      }}
                    >
                      {item.detail}
                    </p>
                  )}
                </button>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Bottom CTA */}
      <section className="mx-auto max-w-[960px] px-5 pb-6 pt-6 sm:px-8">
        <Reveal>
          <DarkLeatherCard radius={30} className="px-6 py-12 text-center sm:px-12 sm:py-16">
            <h2 className="text-[30px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white sm:text-[40px]">
              Ready to pocket your finances?
            </h2>
            <p className="mx-auto mt-3 max-w-[500px] text-[15.5px] leading-relaxed text-white/80">
              Pitaka is coming soon to Google Play for Android. Stay tuned for the official launch.
            </p>
            <div className="mt-8">
              <DownloadCtaGroup centered />
            </div>
          </DarkLeatherCard>
        </Reveal>
      </section>
    </main>
  );
}
