import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { useLeatherTheme } from "../context/ThemeContext";
import { GITHUB_RELEASES_URL } from "../data/presets";
import { hexToRgba, LEATHER_FINISHES } from "../theme/finishes";
import { Icon } from "./Icon";
import { DarkLeatherSurface, LightLeatherSurface, SaffianoSurface } from "./LeatherSurface";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/how-it-works", label: "How it Works" },
  { to: "/faq", label: "FAQ" },
];

export function Header() {
  const { finish, finishId, setFinishId } = useLeatherTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pickerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    setPickerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!pickerOpen) return;
    const onClick = (e: MouseEvent) => {
      if (pickerRef.current && !pickerRef.current.contains(e.target as Node)) {
        setPickerOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPickerOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [pickerOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled ? "border-b" : "border-b border-transparent"
      }`}
      style={{
        backgroundColor: scrolled ? hexToRgba(finish.page, 0.99) : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : undefined,
        WebkitBackdropFilter: scrolled ? "blur(10px)" : undefined,
        borderColor: scrolled ? hexToRgba(finish.accent, 0.14) : "transparent",
      }}
    >
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between gap-4 px-5 sm:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="inline-flex items-center gap-2.5 no-underline"
          aria-label="Pitaka Home"
        >
          <span
            className="pitaka-shadow-soft relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border"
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
            className="h-7 w-auto object-contain sm:h-[30px]"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                `relative rounded-xl px-3.5 py-2 text-[14px] font-semibold transition-colors ${
                  isActive ? "" : "opacity-75 hover:opacity-100"
                }`
              }
              style={({ isActive }) => ({
                color: isActive ? finish.accent : "var(--pitaka-ink)",
                backgroundColor: isActive ? hexToRgba(finish.accent, 0.08) : "transparent",
              })}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Live 9-Finish Leather Switcher */}
          <div className="relative" ref={pickerRef}>
            <button
              type="button"
              onClick={() => setPickerOpen((o) => !o)}
              aria-expanded={pickerOpen}
              aria-haspopup="true"
              aria-label={`Change leather finish. Current: ${finish.label}`}
              className="pitaka-press relative inline-flex h-10 items-center gap-2 overflow-hidden rounded-[13px] border px-3 text-[13px] font-semibold"
              style={{
                borderColor: hexToRgba(finish.accent, 0.24),
                backgroundColor: "#ffffff",
                color: "var(--pitaka-ink)",
              }}
            >
              <LightLeatherSurface radius={13} doubleStitch={false} insetOuter={2.5} />
              <span className="relative z-10 inline-flex items-center gap-2">
                <span
                  className="h-3.5 w-3.5 rounded-full border"
                  style={{
                    background: `linear-gradient(140deg, ${finish.colors[0]}, ${finish.colors[2]})`,
                    borderColor: finish.edge,
                    boxShadow: `inset 0 0 0 1.5px ${hexToRgba(finish.thread, 0.6)}`,
                  }}
                />
                <span className="hidden sm:inline">{finish.label}</span>
                <Icon
                  name={pickerOpen ? "up" : "down"}
                  size={14}
                  color={finish.accent}
                  strokeWidth={2.2}
                />
              </span>
            </button>

            {pickerOpen && (
              <div
                className="pitaka-shadow-deep absolute right-0 mt-2.5 w-[276px] overflow-hidden rounded-[22px] border p-3.5"
                style={{
                  borderColor: hexToRgba(finish.accent, 0.24),
                  backgroundColor: "#ffffff",
                }}
              >
                <SaffianoSurface radius={22} />
                <div className="relative z-10">
                  <div className="mb-2.5 flex items-center justify-between px-1">
                    <span className="text-[12px] font-bold" style={{ color: "var(--pitaka-ink)" }}>
                      Leather Finish
                    </span>
                    <span className="text-[11px] font-medium" style={{ color: "var(--pitaka-muted)" }}>
                      9 crafted hides
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {LEATHER_FINISHES.map((item) => {
                      const active = item.id === finishId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setFinishId(item.id);
                            setPickerOpen(false);
                          }}
                          className="group relative flex flex-col items-center gap-1.5 rounded-2xl border p-2 transition-transform active:scale-95"
                          style={{
                            borderColor: active
                              ? item.accent
                              : hexToRgba(finish.accent, 0.14),
                            backgroundColor: active ? item.soft : "rgba(255,255,255,0.7)",
                          }}
                        >
                          <span
                            className="relative flex h-9 w-full items-center justify-center overflow-hidden rounded-xl border"
                            style={{
                              background: `linear-gradient(140deg, ${item.colors[0]}, ${item.colors[1]}, ${item.colors[2]})`,
                              borderColor: item.edge,
                            }}
                          >
                            <span
                              className="pointer-events-none absolute inset-[2.5px] rounded-[9px] border border-dashed"
                              style={{ borderColor: hexToRgba(item.thread, 0.72) }}
                            />
                            {active && (
                              <Icon name="check" size={14} color="#ffffff" strokeWidth={2.8} />
                            )}
                          </span>
                          <span
                            className="text-[11px] font-semibold"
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
            )}
          </div>

          {/* Primary Download button */}
          <a
            href={GITHUB_RELEASES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pitaka-press pitaka-shadow-soft relative hidden h-10 items-center gap-2 overflow-hidden rounded-[13px] border px-4 text-[13.5px] font-semibold text-white no-underline sm:inline-flex"
            style={{
              borderColor: finish.edge,
              backgroundColor: finish.colors[1],
            }}
          >
            <DarkLeatherSurface radius={13} doubleStitch={false} insetOuter={2.5} />
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <Icon name="download" size={15} color="#ffffff" strokeWidth={2.2} />
              Download
            </span>
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="relative inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-[13px] border md:hidden"
            style={{
              borderColor: hexToRgba(finish.accent, 0.24),
              backgroundColor: "#ffffff",
            }}
          >
            <LightLeatherSurface radius={13} doubleStitch={false} insetOuter={2.5} />
            <Icon
              name={menuOpen ? "close" : "menu"}
              size={18}
              color={finish.accent}
              className="relative z-10"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu Sheet */}
      {menuOpen && (
        <div
          className="border-t px-5 pb-5 pt-3 md:hidden"
          style={{
            backgroundColor: finish.page,
            borderColor: hexToRgba(finish.accent, 0.14),
          }}
        >
          <div className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === "/"}
                className="rounded-xl px-3.5 py-2.5 text-[15px] font-semibold no-underline"
                style={({ isActive }) => ({
                  color: isActive ? finish.accent : "var(--pitaka-ink)",
                  backgroundColor: isActive ? hexToRgba(finish.accent, 0.1) : "transparent",
                })}
              >
                {link.label}
              </NavLink>
            ))}
            <div className="my-1.5 border-t" style={{ borderColor: hexToRgba(finish.accent, 0.12) }} />
            <Link
              to="/privacy"
              className="rounded-xl px-3.5 py-2 text-[14px] font-medium no-underline"
              style={{ color: "var(--pitaka-muted)" }}
            >
              Data Privacy Policy
            </Link>
            <Link
              to="/terms"
              className="rounded-xl px-3.5 py-2 text-[14px] font-medium no-underline"
              style={{ color: "var(--pitaka-muted)" }}
            >
              Terms &amp; Conditions
            </Link>
            <a
              href={GITHUB_RELEASES_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-2 inline-flex h-11 items-center justify-center gap-2 overflow-hidden rounded-[14px] border text-[14px] font-semibold text-white no-underline"
              style={{
                borderColor: finish.edge,
                backgroundColor: finish.colors[1],
              }}
            >
              <DarkLeatherSurface radius={14} doubleStitch={false} insetOuter={2.5} />
              <span className="relative z-10 inline-flex items-center gap-2">
                <Icon name="github" size={16} color="#ffffff" />
                Download APK (GitHub Releases)
              </span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
