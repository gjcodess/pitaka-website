import { useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { LightLeatherSurface } from "../components/LeatherSurface";
import { useLeatherTheme } from "../context/ThemeContext";
import { hexToRgba } from "../theme/finishes";

const FAQS = [
  {
    q: "What is Pitaka?",
    a: "Pitaka (the Filipino word for wallet or purse) is a handcrafted, offline-first personal finance tracker for Android. It keeps your cash, e-wallets, bank cards, monthly budgets, bills, and PayLater schedules organized inside tactile stitched leather pockets—stored privately on your device.",
  },
  {
    q: "Does Pitaka connect to my bank accounts or require a login?",
    a: "No. Pitaka never asks for bank credentials, never links to live bank feeds, and does not require creating an account. You stay in complete control of what you record and nothing moves real money.",
  },
  {
    q: "Is my financial data really stored 100% on my device?",
    a: "Yes. All wallets, transactions, budgets, schedules, PayLater records, profile name, and leather theme preferences are saved locally in an on-device SQLite database. Pitaka does not upload your records to external servers, run behavioral ads, or sell data.",
  },
  {
    q: "How does the optional AI Quick Log handle my privacy?",
    a: "Pitaka works completely offline by default. Only when you explicitly tap Parse with AI does it send the short phrase you typed—along with your wallet names, category names, and current local date/time—over HTTPS to extract structured transaction drafts. Your wallet balances, account numbers, receipt photos, and transaction history are never sent.",
  },
  {
    q: "Which banks, e-wallets, and PayLater apps are included?",
    a: "Pitaka includes 25 ready-made presets—including GCash, Maya, ShopeePay, GrabPay, Coins.ph, PayPal, Wise, GoTyme, MariBank, CIMB, Tonik, UNO Bank, OwnBank, BPI, BDO, UnionBank, Metrobank, RCBC, LandBank, Security Bank, Chinabank, PNB, EastWest, PSBank, and Cash—plus 8 PayLater providers (SPayLater, LazPayLater, TikTok PayLater, Atome, GGives, BillEase, Luvit, and Salmon). You can also add custom wallets anytime.",
  },
  {
    q: "How do I back up or transfer my data to a new phone?",
    a: "Go to Settings → Export JSON backup to save a local backup file anywhere you choose (like your Drive or files folder). On your new device, open Pitaka and import that JSON file to restore everything in one tap.",
  },
  {
    q: "Can I customize the wallet leather colors?",
    a: "Yes! Pitaka ships with 9 customizable leather finishes: Onyx (default), Midnight, Saddle, Evergreen, Oxblood, Cognac, Slate, Plum, and Olive. Each finish updates the leather grain textures, thread stitching, and embroidered Pitaka wordmarks across the app—and you can try all 9 live right here on the website.",
  },
  {
    q: "How do the Android home-screen widgets work?",
    a: "Pitaka includes 5 stitched Android widgets: Quick Log (4×2 and 2×2), Monthly Pulse (4×2 and 2×2), and Wallets Stack (4×2). Each widget has its own independent balance eye toggle so you can keep amounts discreet on your home screen. An in-app Widgets guide walks you through pinning them.",
  },
  {
    q: "Can I lock Pitaka with a PIN or fingerprint?",
    a: "Yes. You can enable a 6-digit PIN and your device's built-in biometric authentication (fingerprint or Face Unlock). Biometric checks are handled strictly by your device's OS—Pitaka never sees or stores raw biometric data.",
  },
  {
    q: "Where can I download Pitaka?",
    a: "You can download the latest Android APK (v1.0.0) directly from GitHub Releases. A Google Play Store release is coming soon.",
  },
  {
    q: "Is Pitaka free? Are there ads?",
    a: "Pitaka v1.0.0 has zero ads, zero third-party ad tracking, and no account wall. It is built as a clean, personal finance organizer.",
  },
  {
    q: "What happens if I uninstall the app?",
    a: "Because Pitaka stores all data locally on your device, uninstalling the app or clearing app storage removes your local SQLite database. Make sure to keep periodic JSON backups if you switch devices or reinstall.",
  },
];

export function FaqPage() {
  const { finish } = useLeatherTheme();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <main className="pitaka-canvas-pattern">
      <div className="mx-auto max-w-[800px] px-5 pb-12 pt-12 sm:px-8 sm:pt-16">
        <div className="pitaka-hero-enter">
          <h1
            className="text-[38px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-[50px]"
            style={{ color: "var(--pitaka-ink)" }}
          >
            Frequently asked questions.
          </h1>
          <p className="mt-3.5 text-[16px] leading-[1.68]" style={{ color: "var(--pitaka-muted)" }}>
            Quick answers about privacy, leather finishes, AI Quick Log, widgets, and backups.
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="pitaka-shadow-soft relative overflow-hidden rounded-[20px] border bg-white transition-all"
                style={{
                  borderColor: hexToRgba(finish.accent, isOpen ? 0.34 : 0.18),
                }}
              >
                <LightLeatherSurface radius={20} doubleStitch={false} insetOuter={3} />
                <div className="relative z-10">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
                  >
                    <span
                      className="text-[15px] font-bold leading-snug sm:text-[16px]"
                      style={{ color: "var(--pitaka-ink)" }}
                    >
                      {item.q}
                    </span>
                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                      style={{
                        backgroundColor: hexToRgba(finish.accent, isOpen ? 0.14 : 0.07),
                        color: finish.accent,
                      }}
                    >
                      <Icon name={isOpen ? "up" : "down"} size={16} color={finish.accent} strokeWidth={2.3} />
                    </span>
                  </button>

                  {isOpen && (
                    <div
                      className="border-t border-dashed px-5 pb-5 pt-4 text-[14.5px] leading-[1.72] sm:px-6"
                      style={{
                        borderColor: hexToRgba(finish.accent, 0.18),
                        color: "var(--pitaka-muted)",
                      }}
                    >
                      {item.a}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div
          className="mt-14 rounded-[24px] border border-dashed px-6 py-8 text-center"
          style={{
            borderColor: hexToRgba(finish.accent, 0.28),
            backgroundColor: hexToRgba(finish.soft, 0.6),
          }}
        >
          <p className="text-[15.5px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
            Still have questions?
          </p>
          <p className="mt-1 text-[14px]" style={{ color: "var(--pitaka-muted)" }}>
            We’d love to hear from you—whether it’s feedback or a new bank preset idea.
          </p>
          <Link
            to="/#contact"
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-bold no-underline"
            style={{ color: finish.accent }}
          >
            Contact Us
            <Icon name="arrow-right" size={15} color={finish.accent} strokeWidth={2.2} />
          </Link>
        </div>
      </div>
    </main>
  );
}
