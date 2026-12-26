import { useLeatherTheme } from "../context/ThemeContext";
import { PAYLATER_PRESETS, WALLET_PRESETS, WIDGET_PREVIEWS } from "../data/presets";
import { hexToRgba } from "../theme/finishes";
import { Icon } from "./Icon";
import { DarkLeatherCard, DarkLeatherSurface, LightLeatherCard } from "./LeatherSurface";

export function MockupWalletsGrid() {
  const { finish } = useLeatherTheme();
  const sample = ["gcash", "maya", "bpi", "bdo", "gotyme", "maribank", "unionbank", "wise", "cash"];
  const items = sample.map((k) => WALLET_PRESETS.find((w) => w.key === k)!);

  return (
    <LightLeatherCard radius={24} doubleStitch className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
          25 Ready-Made Presets
        </span>
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{
            backgroundColor: hexToRgba(finish.accent, 0.1),
            color: finish.accent,
          }}
        >
          PH Banks &amp; E-Wallets
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2.5">
        {items.map((w) => (
          <div
            key={w.key}
            className="pitaka-shadow-soft relative flex h-16 items-center justify-center overflow-hidden rounded-2xl border border-white/20 p-2.5"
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
              className="relative z-10 max-h-[18px] w-auto max-w-[82%] object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </div>
        ))}
      </div>
    </LightLeatherCard>
  );
}

export function MockupFlashCard() {
  const { finish } = useLeatherTheme();
  return (
    <div className="relative mx-auto max-w-[380px]">
      <div
        className="pitaka-shadow-deep relative overflow-hidden rounded-[26px] border border-white/20 p-5 text-white"
        style={{ backgroundColor: "#0057e7" }}
      >
        <img
          src="/assets/cards/gcash.webp"
          alt=""
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: "linear-gradient(155deg, rgba(0,0,0,0.22) 0%, rgba(0,0,0,0.48) 100%)",
          }}
        />
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <img
              src="/assets/wordmarks/gcash.webp"
              alt="GCash"
              className="h-5 w-auto object-contain"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <span className="rounded-full bg-white/18 px-2.5 py-0.5 text-[11px] font-semibold">
              Personal
            </span>
          </div>
          <div className="mt-6">
            <p className="text-[11px] font-medium text-white/75 uppercase">Current Balance</p>
            <p className="tabular-nums mt-0.5 text-[32px] font-extrabold leading-none tracking-tight">
              ₱18,450<span className="text-[20px] opacity-65">.75</span>
            </p>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <div className="rounded-2xl bg-black/28 px-3.5 py-2.5">
              <p className="text-[10.5px] font-medium text-white/70">Earned · June</p>
              <p className="tabular-nums text-[14px] font-bold text-emerald-300">+₱12,000.00</p>
            </div>
            <div className="rounded-2xl bg-black/28 px-3.5 py-2.5">
              <p className="text-[10.5px] font-medium text-white/70">Spent · June</p>
              <p className="tabular-nums text-[14px] font-bold text-rose-300">-₱4,820.00</p>
            </div>
          </div>
        </div>
      </div>
      <div
        className="pitaka-shadow-card relative -mt-4 ml-auto mr-3 flex w-fit items-center gap-2 overflow-hidden rounded-full border px-3.5 py-1.5 text-[12px] font-semibold text-white"
        style={{ borderColor: finish.edge, backgroundColor: finish.colors[1] }}
      >
        <DarkLeatherSurface radius={99} doubleStitch={false} insetOuter={2} />
        <Icon name="tap" size={14} color="#ffffff" className="relative z-10" />
        <span className="relative z-10">Hold any card to peek</span>
      </div>
    </div>
  );
}

export function MockupDailyLog() {
  const { finish } = useLeatherTheme();
  const rows = [
    { icon: "bag", title: "SM Supermarket", wallet: "GCash · Receipt attached", amount: "-₱1,856.35", tone: "expense", hasClip: true },
    { icon: "cup", title: "Coffee Project", wallet: "Cash · Today, 10:06 AM", amount: "-₱285.00", tone: "expense", hasClip: false },
    { icon: "swap", title: "GCash to Maya", wallet: "Transfer · Instant", amount: "₱2,000.00", tone: "transfer", hasClip: false },
    { icon: "arrow-down", title: "Monthly salary", wallet: "BPI Savings · Income", amount: "+₱32,500.00", tone: "income", hasClip: false },
  ];

  return (
    <LightLeatherCard radius={24} doubleStitch className="p-5">
      <div className="mb-3.5 flex items-center justify-between">
        <span className="text-[13px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
          Recent Activity
        </span>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold">
          <span
            className="rounded-full px-2.5 py-1"
            style={{ backgroundColor: finish.colors[1], color: "#ffffff" }}
          >
            June 2026
          </span>
        </div>
      </div>
      <div className="flex flex-col gap-2.5">
        {rows.map((row) => (
          <div
            key={row.title}
            className="flex items-center gap-2.5 rounded-2xl border bg-white px-3 py-2.5 sm:gap-3 sm:px-3.5"
            style={{ borderColor: hexToRgba(finish.accent, 0.14) }}
          >
            <span
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl sm:h-9 sm:w-9"
              style={{
                backgroundColor:
                  row.tone === "income"
                    ? "#e1f1e5"
                    : row.tone === "transfer"
                      ? hexToRgba(finish.accent, 0.1)
                      : "#fbeaea",
                color:
                  row.tone === "income"
                    ? "#13613c"
                    : row.tone === "transfer"
                      ? finish.accent
                      : "#9e3c42",
              }}
            >
              <Icon name={row.icon} size={15} color="currentColor" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex min-w-0 items-center gap-1 text-[12.5px] font-semibold sm:text-[13px]" style={{ color: "var(--pitaka-ink)" }}>
                <span className="truncate">{row.title}</span>
                {row.hasClip && <Icon name="paperclip" size={12} color={finish.accent} className="shrink-0" />}
              </p>
              <p className="truncate text-[11px] sm:text-[11.5px]" style={{ color: "var(--pitaka-muted)" }}>
                {row.wallet}
              </p>
            </div>
            <span
              className="tabular-nums shrink-0 text-[12px] font-bold sm:text-[13px]"
              style={{
                color:
                  row.tone === "income"
                    ? "#13613c"
                    : row.tone === "transfer"
                      ? finish.accent
                      : "var(--pitaka-ink)",
              }}
            >
              {row.amount}
            </span>
          </div>
        ))}
      </div>
    </LightLeatherCard>
  );
}

export function MockupAiQuickLog() {
  const { finish } = useLeatherTheme();
  return (
    <DarkLeatherCard radius={24} className="p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="inline-flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-white/14">
            <Icon name="sparkles" size={16} color="#ffffff" />
          </span>
          <span className="text-[13.5px] font-bold text-white">AI Quick Log</span>
        </div>
        <span className="rounded-full bg-white/14 px-2.5 py-0.5 text-[11px] font-semibold text-white/85">
          Optional
        </span>
      </div>

      <div className="mt-4 rounded-2xl border border-white/15 bg-black/25 px-4 py-3 text-[13px] text-white/95">
        “iced coffee 185 gcash, grab home 240 cash yesterday, transferred 2k from bpi to maya”
      </div>

      <div className="mt-3.5 flex flex-col gap-2">
        {[
          { label: "Coffee · GCash", tag: "Expense", amount: "-₱185.00" },
          { label: "Transport · Cash · Yesterday", tag: "Expense", amount: "-₱240.00" },
          { label: "BPI → Maya", tag: "Transfer", amount: "₱2,000.00" },
        ].map((d) => (
          <div
            key={d.label}
            className="flex items-center justify-between rounded-xl border border-white/12 bg-white/10 px-3.5 py-2"
          >
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold text-white">{d.label}</p>
              <p className="text-[10.5px] text-white/65">{d.tag} · Draft ready</p>
            </div>
            <span className="tabular-nums text-[12.5px] font-bold text-white">{d.amount}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[11px] text-white/75">
        <span className="inline-flex items-center gap-1.5">
          <Icon name="shield" size={13} color="#6ee7b7" />
          Balances &amp; receipts never sent
        </span>
        <span
          className="shrink-0 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold"
          style={{ color: finish.accent }}
        >
          Save 3 drafts
        </span>
      </div>
    </DarkLeatherCard>
  );
}

export function MockupBudgetsTreemap() {
  const { finish } = useLeatherTheme();
  const budgets = [
    { name: "Food & Coffee", spent: 4820, limit: 6000, pct: 80, color: finish.colors[1] },
    { name: "Groceries", spent: 5150, limit: 8000, pct: 64, color: finish.colors[0] },
    { name: "Bills & Internet", spent: 3240, limit: 4500, pct: 72, color: "#2d5a9e" },
    { name: "Transport", spent: 1420, limit: 3000, pct: 47, color: "#446a56" },
  ];

  return (
    <LightLeatherCard radius={24} doubleStitch className="p-5">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-[11px] font-semibold uppercase" style={{ color: "var(--pitaka-muted)" }}>
            June Spending Budget
          </p>
          <p className="tabular-nums text-[20px] font-extrabold leading-tight sm:text-[22px]" style={{ color: "var(--pitaka-ink)" }}>
            ₱14,630 <span className="text-[12.5px] font-medium sm:text-[13px]" style={{ color: "var(--pitaka-muted)" }}>of ₱21,500</span>
          </p>
        </div>
        <span className="tabular-nums shrink-0 rounded-full bg-[#e1f1e5] px-2.5 py-1 text-[11.5px] font-bold text-[#13613c]">
          68% used
        </span>
      </div>

      {/* Simple proportional category treemap block */}
      <div className="mb-4 flex h-12 w-full gap-1 overflow-hidden rounded-2xl">
        <div className="h-full rounded-l-xl" style={{ width: "35%", backgroundColor: finish.colors[0] }} title="Groceries 35%" />
        <div className="h-full" style={{ width: "33%", backgroundColor: finish.colors[1] }} title="Food & Coffee 33%" />
        <div className="h-full" style={{ width: "22%", backgroundColor: "#2d5a9e" }} title="Bills & Internet 22%" />
        <div className="h-full rounded-r-xl" style={{ width: "10%", backgroundColor: "#446a56" }} title="Transport 10%" />
      </div>

      <div className="flex flex-col gap-3">
        {budgets.map((b) => (
          <div key={b.name}>
            <div className="mb-1 flex items-center justify-between text-[12px]">
              <span className="font-semibold" style={{ color: "var(--pitaka-ink)" }}>{b.name}</span>
              <span className="tabular-nums font-medium" style={{ color: "var(--pitaka-muted)" }}>
                ₱{b.spent.toLocaleString()} / ₱{b.limit.toLocaleString()}
              </span>
            </div>
            <div
              className="h-2 w-full overflow-hidden rounded-full"
              style={{ backgroundColor: hexToRgba(finish.accent, 0.1) }}
            >
              <div
                className="h-full rounded-full"
                style={{ width: `${b.pct}%`, backgroundColor: b.color }}
              />
            </div>
          </div>
        ))}
      </div>
    </LightLeatherCard>
  );
}

export function MockupPayLater() {
  const top = PAYLATER_PRESETS.slice(0, 4);
  return (
    <LightLeatherCard radius={24} doubleStitch className="p-5">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
          Bills &amp; PayLater Due Soon
        </span>
        <span className="text-[11.5px] font-semibold" style={{ color: "var(--pitaka-muted)" }}>
          8 providers
        </span>
      </div>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {top.map((p) => (
          <div
            key={p.key}
            className="pitaka-shadow-soft relative flex flex-col justify-between overflow-hidden rounded-2xl border border-black/10 p-3.5"
            style={{ backgroundColor: p.accent, color: p.ink }}
          >
            <div className="flex items-center justify-between gap-2">
              <img
                src={`/assets/paylater/${p.key}.webp`}
                alt={p.name}
                className="h-4 w-auto max-w-[92px] object-contain object-left"
                style={p.ink === "#000000" ? { filter: "brightness(0)" } : undefined}
              />
              <span className="text-[10.5px] font-semibold opacity-85">{p.months}</span>
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-2">
              <span className="tabular-nums text-[17px] font-extrabold leading-none">{p.due}</span>
              <span className="text-[10.5px] font-semibold opacity-85">{p.dueLabel}</span>
            </div>
          </div>
        ))}
      </div>
    </LightLeatherCard>
  );
}

export function MockupWidgetsPreview() {
  const { finish } = useLeatherTheme();
  return (
    <LightLeatherCard radius={24} doubleStitch className="p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-[13px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
          Android Home-Screen Widgets
        </span>
        <span
          className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
          style={{ backgroundColor: hexToRgba(finish.accent, 0.1), color: finish.accent }}
        >
          4×2 &amp; 2×2
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <img
          src={WIDGET_PREVIEWS[2].image}
          alt="Pitaka Wallets Stack 4×2 Android widget"
          className="pitaka-shadow-soft w-full rounded-2xl border border-black/10 object-cover"
        />
        <div className="grid grid-cols-2 gap-3">
          <img
            src={WIDGET_PREVIEWS[3].image}
            alt="Pitaka Quick Log 2×2 Android widget"
            className="pitaka-shadow-soft w-full rounded-2xl border border-black/10 object-cover"
          />
          <img
            src={WIDGET_PREVIEWS[4].image}
            alt="Pitaka Monthly Pulse 2×2 Android widget"
            className="pitaka-shadow-soft w-full rounded-2xl border border-black/10 object-cover"
          />
        </div>
      </div>
    </LightLeatherCard>
  );
}

export function MockupSecurityBackup() {
  const { finish } = useLeatherTheme();
  return (
    <DarkLeatherCard radius={24} className="p-5">
      <div className="flex flex-col items-center text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white/14">
          <Icon name="fingerprint" size={24} color="#ffffff" />
        </span>
        <p className="mt-3 text-[15px] font-bold text-white">Protected on Your Device</p>
        <p className="mt-1 text-[12px] text-white/75">
          6-digit PIN, OS biometrics, and instant JSON backups.
        </p>

        <div className="mt-4 flex items-center gap-2.5">
          {[1, 2, 3, 4, 5, 6].map((dot, idx) => (
            <span
              key={dot}
              className="h-3.5 w-3.5 rounded-full border border-white/50"
              style={{
                backgroundColor: idx < 4 ? "#ffffff" : "transparent",
              }}
            />
          ))}
        </div>

        <div className="mt-5 grid w-full grid-cols-2 gap-2.5 text-left">
          <div className="rounded-xl border border-white/14 bg-white/10 p-3">
            <Icon name="wifi-off" size={15} color="#6ee7b7" />
            <p className="mt-1.5 text-[12px] font-semibold text-white">Offline SQLite</p>
            <p className="text-[10.5px] text-white/65">Zero cloud required</p>
          </div>
          <div className="rounded-xl border border-white/14 bg-white/10 p-3">
            <Icon name="download" size={15} color={finish.thread} />
            <p className="mt-1.5 text-[12px] font-semibold text-white">JSON Backup</p>
            <p className="text-[10.5px] text-white/65">Export &amp; restore anytime</p>
          </div>
        </div>
      </div>
    </DarkLeatherCard>
  );
}
