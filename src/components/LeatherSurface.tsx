import React from "react";
import { useLeatherTheme } from "../context/ThemeContext";
import { hexToRgba } from "../theme/finishes";

/**
 * Matches SharedUI.tsx DarkLeatherSurface:
 * Dark leather gradient + repeating dark & tinted light grain + double dashed stitching.
 */
export function DarkLeatherSurface({
  radius = 20,
  doubleStitch = true,
  insetOuter = 5,
  className = "",
}: {
  radius?: number;
  doubleStitch?: boolean;
  insetOuter?: number;
  className?: string;
}) {
  const { finish } = useLeatherTheme();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ borderRadius: radius }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(142deg, ${finish.colors[0]} 0%, ${finish.colors[1]} 46%, ${finish.colors[2]} 100%)`,
        }}
      />
      <div className="grain-dark-layer absolute inset-0" />
      <div className="grain-light-on-dark-layer absolute inset-0" />
      <div
        className="absolute border border-dashed"
        style={{
          inset: insetOuter,
          borderRadius: Math.max(6, radius - insetOuter),
          borderColor: hexToRgba(finish.thread, 0.7),
        }}
      />
      {doubleStitch && (
        <div
          className="absolute border border-dashed"
          style={{
            inset: insetOuter + 4,
            borderRadius: Math.max(4, radius - insetOuter - 4),
            borderColor: hexToRgba(finish.thread, 0.3),
          }}
        />
      )}
    </div>
  );
}

/**
 * Matches SharedUI.tsx LightLeatherSurface:
 * Soft leather-tinted cream surface + repeating light grain + delicate double dashed stitching.
 */
export function LightLeatherSurface({
  radius = 20,
  doubleStitch = true,
  insetOuter = 4,
  className = "",
}: {
  radius?: number;
  doubleStitch?: boolean;
  insetOuter?: number;
  className?: string;
}) {
  const { finish } = useLeatherTheme();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ borderRadius: radius }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, ${finish.soft} 0%, #fbfbf9 48%, ${finish.soft} 100%)`,
        }}
      />
      <div className="grain-light-layer absolute inset-0" />
      <div
        className="absolute border border-dashed"
        style={{
          inset: insetOuter,
          borderRadius: Math.max(6, radius - insetOuter),
          borderColor: hexToRgba(finish.accent, 0.28),
        }}
      />
      {doubleStitch && (
        <div
          className="absolute border border-dashed"
          style={{
            inset: insetOuter + 4,
            borderRadius: Math.max(4, radius - insetOuter - 4),
            borderColor: hexToRgba(finish.accent, 0.13),
          }}
        />
      )}
    </div>
  );
}

/**
 * Matches SharedUI.tsx SaffianoSheetSurface:
 * Subtle crosshatched saffiano grain surface for large bands, forms, and legal sheets.
 */
export function SaffianoSurface({
  radius = 24,
  className = "",
}: {
  radius?: number;
  className?: string;
}) {
  const { finish } = useLeatherTheme();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ borderRadius: radius }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(180deg, #ffffff 0%, #fafbfa 55%, ${finish.soft} 100%)`,
        }}
      />
      <div className="grain-saffiano-layer absolute inset-0" />
      <div
        className="absolute inset-[6px] border border-dashed"
        style={{
          borderRadius: Math.max(6, radius - 6),
          borderColor: hexToRgba(finish.accent, 0.22),
        }}
      />
    </div>
  );
}

/**
 * Tactile dark stitched leather card wrapper.
 */
export function DarkLeatherCard({
  children,
  radius = 24,
  className = "",
  doubleStitch = true,
}: {
  children: React.ReactNode;
  radius?: number;
  className?: string;
  doubleStitch?: boolean;
}) {
  const { finish } = useLeatherTheme();

  return (
    <div
      className={`pitaka-shadow-deep relative overflow-hidden border text-white ${className}`}
      style={{
        borderRadius: radius,
        borderColor: finish.edge,
        backgroundColor: finish.colors[1],
      }}
    >
      <DarkLeatherSurface radius={radius} doubleStitch={doubleStitch} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}

/**
 * Tactile light stitched leather card wrapper.
 */
export function LightLeatherCard({
  children,
  radius = 22,
  className = "",
  doubleStitch = false,
}: {
  children: React.ReactNode;
  radius?: number;
  className?: string;
  doubleStitch?: boolean;
}) {
  const { finish } = useLeatherTheme();

  return (
    <div
      className={`pitaka-shadow-card relative overflow-hidden border ${className}`}
      style={{
        borderRadius: radius,
        borderColor: hexToRgba(finish.accent, 0.2),
        backgroundColor: "#ffffff",
      }}
    >
      <LightLeatherSurface radius={radius} doubleStitch={doubleStitch} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
