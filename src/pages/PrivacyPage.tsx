import { Icon } from "../components/Icon";
import { DarkLeatherCard, LightLeatherCard } from "../components/LeatherSurface";
import { useLeatherTheme } from "../context/ThemeContext";
import { APP_VERSION } from "../data/presets";
import { hexToRgba } from "../theme/finishes";

const PRIVACY_SECTIONS = [
  {
    heading: "1. 100% On-Device Storage",
    paragraphs: [
      "Pitaka stores your wallets, transactions, budgets, schedules, PayLater records, profile name, and theme preferences locally in an on-device SQLite database.",
      "We do not collect, upload, or store your financial records on external servers.",
    ],
  },
  {
    heading: "2. No Ads, Tracking, or Data Selling",
    paragraphs: [
      "Pitaka does not sell your personal information, serve third-party behavioral ads, or share your financial activity with third-party data brokers.",
    ],
    bullets: [
      "No advertising SDKs or cross-app behavioral tracking.",
      "No required user accounts, phone numbers, or bank credentials.",
      "No monetization of your spending history.",
    ],
  },
  {
    heading: "3. Device Permissions",
    paragraphs: [
      "Permissions are requested only when you actively use the related feature:",
    ],
    bullets: [
      "Camera & Photo Library — requested only when you choose to attach a receipt photo to a transaction; images stay saved locally on your device.",
      "Notifications — used solely for your local bill, payday, and schedule reminders.",
      "Biometrics (Fingerprint / Face Unlock) — handled entirely by your device's operating system. Pitaka never sees, transmits, or stores raw biometric data.",
    ],
  },
  {
    heading: "4. Optional AI Quick Log",
    paragraphs: [
      "Pitaka works completely offline by default. When you explicitly tap Parse with AI in AI Quick Log, only the short text you typed—along with your wallet names, category names, and current local date/time—is sent securely over HTTPS to extract structured transaction drafts.",
      "Your wallet balances, account numbers, receipt photos, and transaction history are never sent.",
    ],
  },
  {
    heading: "5. Backups & Full Data Control",
    paragraphs: [
      "When you export a JSON backup, the file is generated locally on your device and shared only where you choose. Because exported files contain your financial records, please store them somewhere you trust.",
      "You can delete individual records or permanently wipe all local data at any time from Settings → Erase all data.",
    ],
  },
  {
    heading: "6. Policy Updates",
    paragraphs: [
      "If future versions introduce optional cloud sync or new permissions, this Data Privacy Policy will be updated clearly inside the app and on this page before any change takes effect.",
    ],
  },
  {
    heading: "7. Contact",
    paragraphs: [
      "If you have any questions about this Data Privacy Policy or how Pitaka handles data on your device, reach out via the Contact section on our homepage or through the official GitHub repository.",
    ],
  },
];

export function PrivacyPage() {
  const { finish } = useLeatherTheme();

  return (
    <main className="pitaka-canvas-pattern">
      <article className="mx-auto max-w-[780px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="pitaka-hero-enter">
          <h1
            className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[48px]"
            style={{ color: "var(--pitaka-ink)" }}
          >
            Data Privacy Policy
          </h1>
          <p className="mt-2.5 text-[14px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
            Pitaka v{APP_VERSION} · Last Updated: November 2026
          </p>

          <DarkLeatherCard radius={20} doubleStitch={false} className="mt-7 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/14">
                <Icon name="shield" size={18} color="#6ee7b7" />
              </span>
              <p className="m-0 text-[13.5px] font-semibold text-white">
                100% On-Device · Zero Ad Tracking · Full Backup Control
              </p>
            </div>
          </DarkLeatherCard>
        </div>

        <LightLeatherCard radius={26} doubleStitch className="mt-6 p-6 sm:p-9">
          <div className="flex flex-col gap-8">
            {PRIVACY_SECTIONS.map((sec, idx) => (
              <section
                key={sec.heading}
                className={idx > 0 ? "border-t border-dashed pt-7" : ""}
                style={idx > 0 ? { borderColor: hexToRgba(finish.accent, 0.16) } : undefined}
              >
                <h2
                  className="text-[19px] font-bold leading-snug tracking-[-0.015em]"
                  style={{ color: "var(--pitaka-ink)" }}
                >
                  {sec.heading}
                </h2>
                <div className="mt-2.5 flex flex-col gap-3">
                  {sec.paragraphs.map((p) => (
                    <p
                      key={p}
                      className="m-0 text-[15px] leading-[1.74]"
                      style={{ color: "var(--pitaka-muted)" }}
                    >
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="m-0 mt-1 flex list-disc flex-col gap-2 pl-5 text-[14.5px] leading-[1.7]" style={{ color: "var(--pitaka-muted)" }}>
                      {sec.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </LightLeatherCard>
      </article>
    </main>
  );
}
