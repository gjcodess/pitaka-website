export type WalletCardPreset = {
  key: string;
  name: string;
  group: "E-wallet" | "Digital Bank" | "Bank" | "Cash";
  wordmarkRatio: number;
  isLight?: boolean;
  bgFallback: string;
  sampleBalance: string;
  sampleAccount: string;
  sampleIn: string;
  sampleOut: string;
};

export const WALLET_PRESETS: WalletCardPreset[] = [
  // E-Wallets
  { key: "gcash", name: "GCash", group: "E-wallet", wordmarkRatio: 4.26, bgFallback: "#0057e7", sampleBalance: "18,450.75", sampleAccount: "Personal", sampleIn: "+₱12,000", sampleOut: "-₱4,820" },
  { key: "maya", name: "Maya", group: "E-wallet", wordmarkRatio: 3.469, bgFallback: "#111827", sampleBalance: "7,680.25", sampleAccount: "Savings", sampleIn: "+₱5,000", sampleOut: "-₱3,241" },
  { key: "shopeepay", name: "ShopeePay", group: "E-wallet", wordmarkRatio: 5.031, bgFallback: "#ee4d2d", sampleBalance: "2,140.00", sampleAccount: "Shopping", sampleIn: "+₱3,000", sampleOut: "-₱860" },
  { key: "grabpay", name: "GrabPay", group: "E-wallet", wordmarkRatio: 3.969, bgFallback: "#00b14f", sampleBalance: "1,490.50", sampleAccount: "Wallet", sampleIn: "+₱2,000", sampleOut: "-₱509" },
  { key: "coinsph", name: "Coins.ph", group: "E-wallet", wordmarkRatio: 5.258, bgFallback: "#0b2545", sampleBalance: "3,200.00", sampleAccount: "PHP", sampleIn: "+₱1,500", sampleOut: "-₱0" },
  { key: "paypal", name: "PayPal", group: "E-wallet", wordmarkRatio: 4.094, bgFallback: "#003087", sampleBalance: "9,850.00", sampleAccount: "Global", sampleIn: "+₱9,850", sampleOut: "-₱0" },
  { key: "wise", name: "Wise", group: "E-wallet", wordmarkRatio: 4.385, isLight: true, bgFallback: "#9fe870", sampleBalance: "14,120.00", sampleAccount: "Multi-currency", sampleIn: "+₱14,120", sampleOut: "-₱0" },

  // Digital Banks
  { key: "gotyme", name: "GoTyme", group: "Digital Bank", wordmarkRatio: 3.177, bgFallback: "#111827", sampleBalance: "12,700.00", sampleAccount: "Emergency fund", sampleIn: "+₱4,000", sampleOut: "-₱0" },
  { key: "maribank", name: "MariBank", group: "Digital Bank", wordmarkRatio: 4.677, bgFallback: "#e85d04", sampleBalance: "15,340.00", sampleAccount: "Daily interest", sampleIn: "+₱6,000", sampleOut: "-₱450" },
  { key: "cimb", name: "CIMB Bank", group: "Digital Bank", wordmarkRatio: 7.188, bgFallback: "#b91c1c", sampleBalance: "21,000.00", sampleAccount: "GSave", sampleIn: "+₱5,000", sampleOut: "-₱0" },
  { key: "tonik", name: "Tonik", group: "Digital Bank", wordmarkRatio: 3.073, bgFallback: "#4c1d95", sampleBalance: "8,900.00", sampleAccount: "Stash", sampleIn: "+₱2,500", sampleOut: "-₱0" },
  { key: "unobank", name: "UNO Bank", group: "Digital Bank", wordmarkRatio: 4.616, bgFallback: "#312e81", sampleBalance: "6,500.00", sampleAccount: "Savings", sampleIn: "+₱1,500", sampleOut: "-₱0" },
  { key: "ownbank", name: "OwnBank", group: "Digital Bank", wordmarkRatio: 7.938, bgFallback: "#1e293b", sampleBalance: "10,000.00", sampleAccount: "Time deposit", sampleIn: "+₱10,000", sampleOut: "-₱0" },

  // Traditional Banks
  { key: "bpi", name: "BPI", group: "Bank", wordmarkRatio: 2.271, bgFallback: "#8b1e24", sampleBalance: "42,840.50", sampleAccount: "Primary bank", sampleIn: "+₱32,500", sampleOut: "-₱6,450" },
  { key: "bdo", name: "BDO", group: "Bank", wordmarkRatio: 2.854, bgFallback: "#003087", sampleBalance: "28,600.00", sampleAccount: "Savings", sampleIn: "+₱10,000", sampleOut: "-₱2,100" },
  { key: "unionbank", name: "UnionBank", group: "Bank", wordmarkRatio: 4.083, bgFallback: "#d97706", sampleBalance: "19,200.00", sampleAccount: "Payroll", sampleIn: "+₱24,000", sampleOut: "-₱4,800" },
  { key: "metrobank", name: "Metrobank", group: "Bank", wordmarkRatio: 5.427, bgFallback: "#1d4ed8", sampleBalance: "16,400.00", sampleAccount: "Savings", sampleIn: "+₱8,000", sampleOut: "-₱1,600" },
  { key: "rcbc", name: "RCBC", group: "Bank", wordmarkRatio: 1.198, bgFallback: "#0369a1", sampleBalance: "11,500.00", sampleAccount: "Checking", sampleIn: "+₱4,000", sampleOut: "-₱500" },
  { key: "landbank", name: "LandBank", group: "Bank", wordmarkRatio: 8.26, bgFallback: "#15803d", sampleBalance: "9,120.00", sampleAccount: "Savings", sampleIn: "+₱3,000", sampleOut: "-₱0" },
  { key: "securitybank", name: "Security Bank", group: "Bank", wordmarkRatio: 6.302, bgFallback: "#1e3a8a", sampleBalance: "22,000.00", sampleAccount: "AllAccess", sampleIn: "+₱5,000", sampleOut: "-₱0" },
  { key: "chinabank", name: "Chinabank", group: "Bank", wordmarkRatio: 5.396, bgFallback: "#991b1b", sampleBalance: "14,800.00", sampleAccount: "Savings", sampleIn: "+₱2,000", sampleOut: "-₱0" },
  { key: "pnb", name: "PNB", group: "Bank", wordmarkRatio: 3.719, bgFallback: "#1e3a5f", sampleBalance: "7,450.00", sampleAccount: "Savings", sampleIn: "+₱1,500", sampleOut: "-₱0" },
  { key: "eastwest", name: "EastWest", group: "Bank", wordmarkRatio: 5.021, bgFallback: "#581c87", sampleBalance: "8,300.00", sampleAccount: "Savings", sampleIn: "+₱2,000", sampleOut: "-₱0" },
  { key: "psbank", name: "PSBank", group: "Bank", wordmarkRatio: 2.885, bgFallback: "#1e40af", sampleBalance: "5,600.00", sampleAccount: "Savings", sampleIn: "+₱1,000", sampleOut: "-₱0" },

  // Cash
  { key: "cash", name: "Cash", group: "Cash", wordmarkRatio: 3.88, bgFallback: "#121a21", sampleBalance: "6,350.00", sampleAccount: "On hand", sampleIn: "+₱3,500", sampleOut: "-₱1,420" },
];

export const PAYLATER_PRESETS = [
  { key: "spaylater", name: "SPayLater", accent: "#ee4d2d", ink: "#ffffff", ratio: 5.0, due: "₱1,499", dueLabel: "Due in 4d", months: "3/6 paid" },
  { key: "lazpaylater", name: "LazPayLater", accent: "#1a237e", ink: "#ffffff", ratio: 6.434, due: "₱850", dueLabel: "Due Jun 28", months: "2/3 paid" },
  { key: "tiktokpaylater", name: "TikTok PayLater", accent: "#111827", ink: "#ffffff", ratio: 7.685, due: "₱620", dueLabel: "Paid for Jun", months: "1/3 paid" },
  { key: "atome", name: "Atome", accent: "#f0ff5f", ink: "#000000", ratio: 4.424, due: "₱2,100", dueLabel: "Due Jun 30", months: "2/3 paid" },
  { key: "ggives", name: "GGives", accent: "#007dfe", ink: "#ffffff", ratio: 5.141, due: "₱1,250", dueLabel: "Due in 2d", months: "5/12 paid" },
  { key: "billease", name: "BillEase", accent: "#0284c7", ink: "#ffffff", ratio: 5.75, due: "₱980", dueLabel: "Due Jul 05", months: "4/6 paid" },
  { key: "luvit", name: "Luvit", accent: "#2d3b37", ink: "#98f112", ratio: 3.265, due: "₱740", dueLabel: "Paid for Jun", months: "2/4 paid" },
  { key: "salmon", name: "Salmon", accent: "#fa7268", ink: "#ffffff", ratio: 4.462, due: "₱1,600", dueLabel: "Due Jul 12", months: "3/9 paid" },
] as const;

export const WIDGET_PREVIEWS = [
  {
    id: "quick-log-4x2",
    name: "Quick Log",
    size: "4×2",
    isSquare: false,
    image: "/assets/widgets/widget_preview_quick_log.webp",
    description:
      "See your total available funds and jump straight into + Log or AI Quick Log without opening the full app.",
    highlights: ["Live balance & card count", "+ Log & AI Quick Log shortcuts", "Independent eye toggle"],
  },
  {
    id: "monthly-pulse-4x2",
    name: "Monthly Pulse",
    size: "4×2",
    isSquare: false,
    image: "/assets/widgets/widget_preview_monthly_pulse.webp",
    description:
      "Track today's spending, monthly net cashflow, savings rate, and your live budget progress bar from your home screen.",
    highlights: ["Spent today & monthly net", "Savings rate percentage", "Budget progress bar"],
  },
  {
    id: "wallets-stack-4x2",
    name: "Wallets Stack",
    size: "4×2",
    isSquare: false,
    image: "/assets/widgets/widget_preview_wallets_stack.webp",
    description:
      "Preview your top stacked cards and live balances inside a stitched leather pocket right beside your apps.",
    highlights: ["Real card art & wordmarks", "Respects hidden wallets", "Independent eye toggle"],
  },
  {
    id: "quick-log-2x2",
    name: "Quick Log Compact",
    size: "2×2",
    isSquare: true,
    image: "/assets/widgets/widget_preview_quick_log_compact.webp",
    description:
      "A square 2×2 footprint built to tuck neatly beside app icons with instant + and AI logging buttons.",
    highlights: ["Compact 2×2 square", "Instant + Log & AI buttons", "Independent eye toggle"],
  },
  {
    id: "monthly-pulse-2x2",
    name: "Monthly Pulse Compact",
    size: "2×2",
    isSquare: true,
    image: "/assets/widgets/widget_preview_monthly_pulse_compact.webp",
    description:
      "Minimal square summary displaying today's spend, monthly net, and budget status at a single glance.",
    highlights: ["Compact 2×2 square", "Today's spend & net", "Budget progress bar"],
  },
] as const;

export const GITHUB_RELEASES_URL = "https://github.com/gjcodess/my-wallet/releases";
export const GITHUB_REPO_URL = "https://github.com/gjcodess/my-wallet";
export const APP_VERSION = "1.0.0";
