import { LightLeatherCard } from "../components/LeatherSurface";
import { useLeatherTheme } from "../context/ThemeContext";
import { APP_VERSION } from "../data/presets";
import { hexToRgba } from "../theme/finishes";

const TERMS_SECTIONS = [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      "By downloading, installing, or using Pitaka, you agree to these Terms & Conditions. Pitaka is provided as a personal finance organizer to help you record and review your own balances, transactions, budgets, schedules, and PayLater entries.",
    ],
  },
  {
    heading: "2. Informational Use Only",
    paragraphs: [
      "Pitaka is a personal tracking tool and does not provide financial, tax, legal, or investment advice. It does not connect to your bank accounts or move real money. All balances and entries reflect only the information you record.",
    ],
  },
  {
    heading: "3. Local Storage & Backups",
    paragraphs: [
      "Your records are stored locally on your device inside an on-device SQLite database. Because Pitaka operates offline-first, you are responsible for keeping periodic JSON backups if you switch devices, uninstall the app, or clear device storage.",
    ],
  },
  {
    heading: "4. Permissions & Security",
    paragraphs: [
      "Optional features such as receipt photos, scheduled reminders, and PIN/biometric app lock rely on your device's operating system. Keep your device and exported backup files secure, as JSON backup files contain your financial records.",
    ],
  },
  {
    heading: "5. Optional AI Quick Log",
    paragraphs: [
      "When you choose to use AI Quick Log to parse natural language entries, always review each generated draft before saving it to your wallets. You remain responsible for verifying dates, amounts, categories, and transfer destinations.",
    ],
  },
  {
    heading: "6. Acceptable Use & Ownership",
    paragraphs: [
      "All Pitaka branding, artwork, embroidery assets, leather textures, and interface designs remain the property of Pitaka. Third-party bank, e-wallet, and PayLater wordmarks belong to their respective owners and are used solely for identification.",
      "You retain full ownership of all financial data and JSON backups you create within the app.",
    ],
  },
  {
    heading: "7. Changes to These Terms",
    paragraphs: [
      "These terms may be updated alongside future app releases. Continued use of Pitaka after an update means you accept the revised terms.",
    ],
  },
];

export function TermsPage() {
  const { finish } = useLeatherTheme();

  return (
    <main className="pitaka-canvas-pattern">
      <article className="mx-auto max-w-[780px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="pitaka-hero-enter">
          <h1
            className="text-[36px] font-extrabold leading-[1.08] tracking-[-0.035em] sm:text-[48px]"
            style={{ color: "var(--pitaka-ink)" }}
          >
            Terms &amp; Conditions
          </h1>
          <p className="mt-2.5 text-[14px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
            Pitaka v{APP_VERSION} · Effective November 2026
          </p>
        </div>

        <LightLeatherCard radius={26} doubleStitch className="mt-8 p-6 sm:p-9">
          <div className="flex flex-col gap-8">
            {TERMS_SECTIONS.map((sec, idx) => (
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
                </div>
              </section>
            ))}
          </div>
        </LightLeatherCard>
      </article>
    </main>
  );
}
