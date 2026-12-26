import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useLeatherTheme } from "../context/ThemeContext";
import { GITHUB_RELEASES_URL, GITHUB_REPO_URL } from "../data/presets";
import { hexToRgba } from "../theme/finishes";
import { Icon } from "./Icon";
import { DarkLeatherSurface, SaffianoSurface } from "./LeatherSurface";

export function Footer() {
  const { finish } = useLeatherTheme();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <footer className="relative mt-20 overflow-hidden border-t" style={{ borderColor: hexToRgba(finish.accent, 0.16) }}>
        <SaffianoSurface radius={0} />
        <div className="relative z-10 mx-auto max-w-[1180px] px-5 pb-10 pt-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
            {/* Brand Column */}
            <div>
              <Link to="/" className="inline-flex items-center gap-2.5 no-underline">
                <span
                  className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border"
                  style={{
                    borderColor: finish.edge,
                    backgroundColor: finish.colors[1],
                  }}
                >
                  <DarkLeatherSurface radius={13} doubleStitch={false} insetOuter={2.5} />
                  <img
                    src="/assets/brand/pitaka-wallet-mark-white.webp"
                    alt=""
                    className="relative z-10 h-6 w-6 object-contain"
                  />
                </span>
                <img
                  src={finish.titleAsset}
                  alt="Pitaka"
                  className="h-7 w-auto object-contain"
                />
              </Link>
              <p
                className="mt-4 max-w-[290px] text-[14px] leading-relaxed"
                style={{ color: "var(--pitaka-muted)" }}
              >
                Every peso, neatly pocketed. A handcrafted, offline-first personal finance
                wallet built for cash, e-wallets, banks, and PayLater.
              </p>
              <div className="mt-4 flex items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
                  style={{
                    backgroundColor: hexToRgba(finish.accent, 0.08),
                    color: finish.accent,
                  }}
                >
                  <Icon name="shield" size={13} color={finish.accent} />
                  100% On-Device
                </span>
                <span
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[12px] font-semibold"
                  style={{
                    backgroundColor: hexToRgba(finish.accent, 0.08),
                    color: finish.accent,
                  }}
                >
                  Finish: {finish.label}
                </span>
              </div>
            </div>

            {/* Explore */}
            <div>
              <h3 className="text-[13px] font-bold tracking-wide uppercase" style={{ color: "var(--pitaka-ink)" }}>
                Explore
              </h3>
              <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-[14px]">
                <li>
                  <Link
                    to="/"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    to="/how-it-works"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    How it Works
                  </Link>
                </li>
                <li>
                  <a
                    href={GITHUB_RELEASES_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Releases (APK)
                  </a>
                </li>
              </ul>
            </div>

            {/* Support */}
            <div>
              <h3 className="text-[13px] font-bold tracking-wide uppercase" style={{ color: "var(--pitaka-ink)" }}>
                Support
              </h3>
              <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-[14px]">
                <li>
                  <Link
                    to="/#contact"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Contact Us
                  </Link>
                </li>
                <li>
                  <Link
                    to="/faq"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    FAQ
                  </Link>
                </li>
                <li>
                  <a
                    href={GITHUB_REPO_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    GitHub
                  </a>
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-[13px] font-bold tracking-wide uppercase" style={{ color: "var(--pitaka-ink)" }}>
                Legal
              </h3>
              <ul className="mt-4 flex list-none flex-col gap-2.5 p-0 text-[14px]">
                <li>
                  <Link
                    to="/privacy"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Data Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link
                    to="/terms"
                    className="no-underline transition-opacity hover:opacity-100"
                    style={{ color: "var(--pitaka-muted)" }}
                  >
                    Terms &amp; Conditions
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div
            className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-dashed pt-6 text-[13px] sm:flex-row"
            style={{
              borderColor: hexToRgba(finish.accent, 0.2),
              color: "var(--pitaka-muted)",
            }}
          >
            <p className="m-0">© 2026 Pitaka. All rights reserved.</p>
            <p className="m-0">
              Crafted with care by <span className="font-semibold" style={{ color: "var(--pitaka-ink)" }}>gjcodes</span> · v1.0.0
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Scroll to Top button matching Pitaka stitched round button */}
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="pitaka-press pitaka-shadow-card fixed bottom-6 right-6 z-40 inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border text-white"
          style={{
            borderColor: finish.edge,
            backgroundColor: finish.colors[1],
          }}
        >
          <DarkLeatherSurface radius={24} doubleStitch={false} insetOuter={3} />
          <Icon name="arrow-up" size={18} color="#ffffff" strokeWidth={2.2} className="relative z-10" />
        </button>
      )}
    </>
  );
}
