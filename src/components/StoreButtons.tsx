import { useLeatherTheme } from "../context/ThemeContext";
import { Icon } from "./Icon";
import { DarkLeatherSurface } from "./LeatherSurface";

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
      {/* Google Play Coming Soon Badge (only download channel) */}
      <div
        role="status"
        aria-label="Google Play — Coming soon"
        className={`pitaka-shadow-card relative inline-flex max-w-full select-none items-center gap-3 overflow-hidden border text-white ${
          isSm ? "rounded-2xl px-4 py-2.5 text-sm" : "rounded-[18px] px-5 py-3 text-[15px]"
        }`}
        style={{
          borderColor: finish.edge,
          backgroundColor: finish.colors[1],
        }}
      >
        <DarkLeatherSurface radius={isSm ? 16 : 18} doubleStitch={false} insetOuter={3} />
        <span className="relative z-10 inline-flex items-center gap-3">
          <Icon name="play-store" size={isSm ? 18 : 21} color="#ffffff" />
          <span className="flex flex-col text-left leading-tight">
            <span className="text-[10px] font-medium tracking-wider text-white/75 uppercase">
              Coming soon on
            </span>
            <span className="font-bold text-white">Google Play</span>
          </span>
        </span>
      </div>
    </div>
  );
}
