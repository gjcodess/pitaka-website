export const LEATHER_FINISHES = [
  {
    id: "black",
    label: "Onyx",
    tagline: "Classic matte charcoal leather with cool stone stitching.",
    colors: ["#55595c", "#292b2c", "#121414"] as const,
    edge: "#121414",
    thread: "#b7b9b6",
    accent: "#292b2c",
    soft: "#ebeded",
    page: "#f3f4f5",
    titleAsset: "/assets/brand/pitaka-title-black.webp",
  },
  {
    id: "navy",
    label: "Midnight",
    tagline: "Deep maritime blue hide edged in pale steel thread.",
    colors: ["#486077", "#243b50", "#142638"] as const,
    edge: "#132536",
    thread: "#a2b0bd",
    accent: "#243b50",
    soft: "#e7edf2",
    page: "#f2f5f8",
    titleAsset: "/assets/brand/pitaka-title-navy.webp",
  },
  {
    id: "brown",
    label: "Saddle",
    tagline: "Heritage espresso saddle leather stitched in warm sand.",
    colors: ["#ab7c55", "#835638", "#45291b"] as const,
    edge: "#45291b",
    thread: "#e0c3a6",
    accent: "#75462c",
    soft: "#f4eae1",
    page: "#f8f4f0",
    titleAsset: "/assets/brand/pitaka-title-brown.webp",
  },
  {
    id: "green",
    label: "Evergreen",
    tagline: "Forest-dyed bridle leather with muted sage thread.",
    colors: ["#5d725c", "#354b3d", "#1d2d23"] as const,
    edge: "#1d2d23",
    thread: "#bdc9b6",
    accent: "#354b3d",
    soft: "#e8efe8",
    page: "#f2f5f2",
    titleAsset: "/assets/brand/pitaka-title-green.webp",
  },
  {
    id: "red",
    label: "Oxblood",
    tagline: "Rich burgundy calfskin accented with dusty rose seam.",
    colors: ["#a64f4f", "#702729", "#3c1518"] as const,
    edge: "#3c1518",
    thread: "#e1babc",
    accent: "#842f34",
    soft: "#f5e8e8",
    page: "#f8f3f3",
    titleAsset: "/assets/brand/pitaka-title-red.webp",
  },
  {
    id: "tan",
    label: "Cognac",
    tagline: "Sun-warmed amber leather trimmed in cream cotton thread.",
    colors: ["#c9a273", "#a67443", "#694227"] as const,
    edge: "#694227",
    thread: "#f0d7b6",
    accent: "#80532f",
    soft: "#f6eddf",
    page: "#f9f5ee",
    titleAsset: "/assets/brand/pitaka-title-tan.webp",
  },
  {
    id: "slate",
    label: "Slate",
    tagline: "Architectural blue-grey finish with brushed silver seam.",
    colors: ["#5e6d7a", "#3a4652", "#1e262e"] as const,
    edge: "#1e262e",
    thread: "#c0cad3",
    accent: "#3a4652",
    soft: "#e9edf0",
    page: "#f3f5f7",
    titleAsset: "/assets/brand/pitaka-title-slate.webp",
  },
  {
    id: "plum",
    label: "Plum",
    tagline: "Dusk mulberry leather finished with soft heather thread.",
    colors: ["#7e4f6e", "#4e2d44", "#2a1624"] as const,
    edge: "#2a1624",
    thread: "#d9bdd0",
    accent: "#5a354f",
    soft: "#f2e9ef",
    page: "#f7f3f6",
    titleAsset: "/assets/brand/pitaka-title-plum.webp",
  },
  {
    id: "olive",
    label: "Olive",
    tagline: "Utility moss leather bound in dry khaki stitching.",
    colors: ["#7d7b50", "#515032", "#2b2b1a"] as const,
    edge: "#2b2b1a",
    thread: "#d7d5b5",
    accent: "#515032",
    soft: "#efeee4",
    page: "#f6f6f0",
    titleAsset: "/assets/brand/pitaka-title-olive.webp",
  },
] as const;

export type LeatherFinish = (typeof LEATHER_FINISHES)[number];
export type LeatherFinishId = LeatherFinish["id"];

export const DEFAULT_LEATHER_FINISH_ID: LeatherFinishId = "black";

export function resolveLeatherFinish(value?: string | null): LeatherFinish {
  return (
    LEATHER_FINISHES.find((finish) => finish.id === value) ??
    LEATHER_FINISHES[0]
  );
}

export function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  if (clean.length !== 6) return `rgba(41, 43, 44, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
