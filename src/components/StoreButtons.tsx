import { useLeatherTheme } from "../context/ThemeContext";
import { APP_VERSION, GITHUB_RELEASES_URL } from "../data/presets";
import { hexToRgba } from "../theme/finishes";
import { Icon } from "./Icon";
import { DarkLeatherSurface, LightLeatherSurface } from "./LeatherSurface";

export function DownloadCtaGroup({
  size = "md",
  centered = false,
}: {
  size?: "sm" | "md";
  centered?: boolean;
}) {
  const { finish } = useLeatherTheme();
  const isSm = size === "sm";

  return (
    <div
      className={`flex flex-wrap items-center gap-2.5 sm:gap-3 ${centered ? "justify-center" : "justify-start"}`}
    >
      {/* Primary GitHub Releases APK Download */}
      <a
        href={GITHUB_RELEASES_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={`pitaka-press pitaka-shadow-card relative inline-flex max-w-full items-center gap-2.5 overflow-hidden border font-semibold text-white no-underline ${
          isSm ? "rounded-2xl px-4 py-2.5 text-sm" : "rounded-[18px] px-4 py-2.5 text-[14px] sm:px-5 sm:py-3 sm:text-[15px]"
        }`}
        style={{
          borderColor: finish.edge,
          backgroundColor: finish.colors[1],
        }}
      >
        <DarkLeatherSurface radius={isSm ? 16 : 18} doubleStitch={false} insetOuter={3} />
        <span className="relative z-10 inline-flex items-center gap-2.5">
          <Icon name="github" size={isSm ? 17 : 19} color="#ffffff" />
          <span className="flex flex-col leading-tight">
            <span className="text-[10px] font-medium tracking-wide text-white/75 uppercase">
              GitHub Releases · v{APP_VERSION}
            </span>
            <span className="font-semibold text-white">Download APK</span>
          </span>
        </span>
      </a>

      {/* Google Play Coming Soon Badge */}
      <div
        aria-label="Google Play — Coming soon"
        className={`relative inline-flex max-w-full select-none items-center gap-2.5 overflow-hidden border ${
          isSm ? "rounded-2xl px-4 py-2.5 text-sm" : "rounded-[18px] px-4 py-2.5 text-[14px] sm:px-5 sm:py-3 sm:text-[15px]"
        }`}
        style={{
          borderColor: hexToRgba(finish.accent, 0.24),
          backgroundColor: "#ffffff",
          color: "var(--pitaka-ink)",
        }}
      >
        <LightLeatherSurface radius={isSm ? 16 : 18} doubleStitch={false} insetOuter={3} />
        <span className="relative z-10 inline-flex items-center gap-2.5">
          <span className="opacity-70">
            <Icon name="play-store" size={isSm ? 17 : 19} color={finish.accent} />
          </span>
          <span className="flex flex-col leading-tight">
            <span
              className="text-[10px] font-semibold tracking-wide uppercase"
              style={{ color: hexToRgba(finish.accent, 0.72) }}
            >
              Coming soon
            </span>
            <span className="font-semibold opacity-85">Google Play</span>
          </span>
        </span>
      </div>
    </div>
  );
}
