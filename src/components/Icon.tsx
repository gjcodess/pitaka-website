import React from "react";

export function Icon({
  name,
  size = 20,
  color = "currentColor",
  strokeWidth = 1.9,
  className = "",
}: {
  name: string;
  size?: number;
  color?: string;
  strokeWidth?: number;
  className?: string;
}) {
  const renderPaths = (): React.ReactNode => {
    switch (name) {
      case "home":
        return (
          <>
            <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19Z" />
            <path d="M9.5 20.5V15h5v5.5" />
          </>
        );
      case "wallet":
        return (
          <>
            <path d="M4.5 6h14A1.5 1.5 0 0 1 20 7.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-12A2.5 2.5 0 0 1 6.5 4H17" />
            <path d="M15 11h5v4h-5a2 2 0 0 1 0-4Z" />
          </>
        );
      case "leather-wallet":
        return (
          <>
            <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h11A2.5 2.5 0 0 1 20 8.5v9a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5Z" />
            <path d="M8 6V5a1.5 1.5 0 0 1 1.5-1.5h5A1.5 1.5 0 0 1 16 5v1" />
            <path d="M4 11.5h4.8c1.3 0 1.8 1.6 3.2 1.6s1.9-1.6 3.2-1.6H20" />
          </>
        );
      case "activity":
        return <path d="M5 19V11M10 19V5M15 19v-6M20 19V8" />;
      case "pie":
        return (
          <>
            <path d="M11 3a9 9 0 1 0 10 10H11Z" />
            <path d="M14 3.3a9 9 0 0 1 6.7 6.7H14Z" fill={color} stroke="none" />
          </>
        );
      case "eye":
        return (
          <>
            <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
            <circle cx="12" cy="12" r="2.5" />
          </>
        );
      case "eye-off":
        return (
          <path d="m3 3 18 18M10.7 6.1A9.7 9.7 0 0 1 12 6c6 0 9.5 6 9.5 6a15 15 0 0 1-2.1 2.7M6.1 6.1C3.8 7.8 2.5 12 2.5 12s3.5 6 9.5 6a9.3 9.3 0 0 0 3-.5M9.9 9.9a3 3 0 0 0 4.2 4.2" />
        );
      case "plus":
        return <path d="M12 5v14M5 12h14" />;
      case "swap":
        return (
          <>
            <path d="M5 8h14M15.5 4.8 19 8l-3.5 3.2" />
            <path d="M19 16H5M8.5 12.8 5 16l3.5 3.2" />
          </>
        );
      case "arrow-right":
        return <path d="M5 12h14M13 6l6 6-6 6" />;
      case "arrow-up":
        return <path d="M12 20V5M6 11l6-6 6 6" />;
      case "arrow-down":
        return <path d="M12 4v15M6 13l6 6 6-6" />;
      case "chevron":
        return <path d="m9 5 7 7-7 7" />;
      case "down":
        return <path d="m6 9 6 6 6-6" />;
      case "up":
        return <path d="m6 15 6-6 6 6" />;
      case "close":
        return <path d="m6 6 12 12M18 6 6 18" />;
      case "menu":
        return <path d="M4 7h16M4 12h16M4 17h16" />;
      case "check":
        return <path d="m5 12 4.2 4.2L19 6.5" />;
      case "lock":
        return (
          <>
            <rect x="4.5" y="10" width="15" height="10.5" rx="2.5" />
            <path d="M8 10V7.5a4 4 0 0 1 8 0V10" />
          </>
        );
      case "shield":
        return (
          <path d="M12 3 19.5 6v5.5c0 4.7-3.2 7.9-7.5 9.5-4.3-1.6-7.5-4.8-7.5-9.5V6Z" />
        );
      case "info":
        return (
          <>
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 11v5M12 8v.2" />
          </>
        );
      case "bag":
        return (
          <>
            <path d="M5.5 8h13l-1 12.5h-11Z" />
            <path d="M9 9V6.5a3 3 0 0 1 6 0V9" />
          </>
        );
      case "cup":
        return (
          <path d="M5 8h11v5a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5ZM16 10h1.5a2.5 2.5 0 0 1 0 5H16" />
        );
      case "bolt":
        return <path d="m13 2-7.5 12h6l-1 8L18 10h-6Z" />;
      case "car":
        return (
          <>
            <path d="M5 16h14l-1.4-5.2A2.5 2.5 0 0 0 15.2 9H8.8a2.5 2.5 0 0 0-2.4 1.8Z" />
            <path d="M4 16v3h3v-3M17 16v3h3v-3M7.5 13h.1M16.5 13h.1" />
          </>
        );
      case "grid":
        return (
          <>
            <rect x="4" y="4" width="6" height="6" rx="1.5" />
            <rect x="14" y="4" width="6" height="6" rx="1.5" />
            <rect x="4" y="14" width="6" height="6" rx="1.5" />
            <rect x="14" y="14" width="6" height="6" rx="1.5" />
          </>
        );
      case "bank":
        return (
          <path d="m3 9 9-5 9 5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18" />
        );
      case "phone":
        return (
          <>
            <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
            <path d="M11 18.5h2" />
          </>
        );
      case "cash":
        return (
          <>
            <rect x="3" y="6" width="18" height="12" rx="2" />
            <circle cx="12" cy="12" r="2.5" />
            <path d="M6.5 9v.1M17.5 15v.1" />
          </>
        );
      case "grip":
        return (
          <>
            <circle cx="9" cy="6.5" r="1.2" fill={color} />
            <circle cx="15" cy="6.5" r="1.2" fill={color} />
            <circle cx="9" cy="12" r="1.2" fill={color} />
            <circle cx="15" cy="12" r="1.2" fill={color} />
            <circle cx="9" cy="17.5" r="1.2" fill={color} />
            <circle cx="15" cy="17.5" r="1.2" fill={color} />
          </>
        );
      case "fingerprint":
        return (
          <>
            <path d="M12 11a1.5 1.5 0 0 1 1.5 1.5c0 2.2-.5 4.2-1.5 6" />
            <path d="M8.5 11.5A3.5 3.5 0 0 1 15.5 12c0 2.8-.6 5-1.6 7" />
            <path d="M6 12a6 6 0 0 1 12 0c0 2-.3 4-.9 5.8" />
            <path d="M4.2 9.8A8.5 8.5 0 0 1 19.8 9.8" />
            <path d="M8.5 16.5c.3-1.1.5-2.3.5-3.5" />
          </>
        );
      case "wifi-off":
        return (
          <>
            <path d="m3 3 18 18" />
            <path d="M3.5 9.5a12.5 12.5 0 0 1 6.2-2.7M14.6 7a12.5 12.5 0 0 1 5.9 2.5" />
            <path d="M6.8 13a8 8 0 0 1 3.7-1.9M14.9 11.4a8 8 0 0 1 2.3 1.6" />
            <path d="M10.1 16.5a3.5 3.5 0 0 1 3.8 0" />
            <circle cx="12" cy="19.5" r="1" fill={color} />
          </>
        );
      case "trend":
        return (
          <>
            <path d="m3.5 16.5 5.5-5.5 4 4 7.5-7.5" />
            <path d="M15 7.5h5.5V13" />
          </>
        );
      case "tag":
        return (
          <>
            <path d="M4 12V5.5A1.5 1.5 0 0 1 5.5 4H12l8 8-6.5 6.5Z" />
            <circle cx="8.5" cy="8.5" r="1.2" fill={color} />
          </>
        );
      case "card":
        return (
          <>
            <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
            <path d="M3 10h18M7 14.5h3.5" />
          </>
        );
      case "paperclip":
        return (
          <path d="m21.44 11.05-9.19 9.19a6 6 0 0 1-8.49-8.49l8.57-8.57A4 4 0 1 1 18 8.84l-8.59 8.57a2 2 0 0 1-2.83-2.83l8.49-8.48" />
        );
      case "camera":
        return (
          <>
            <path d="M4 8.5A2 2 0 0 1 6 6.5h2.2l1.3-2h5l1.3 2H18a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
            <circle cx="12" cy="12.5" r="3.2" />
          </>
        );
      case "download":
        return (
          <>
            <path d="M12 4v11M7.5 10.5 12 15l4.5-4.5" />
            <path d="M4.5 17.5v1A1.5 1.5 0 0 0 6 20h12a1.5 1.5 0 0 0 1.5-1.5v-1" />
          </>
        );
      case "sparkles":
        return (
          <>
            <path d="M12 3l1.6 4.8L18.5 9.5l-4.9 1.7L12 16l-1.6-4.8L5.5 9.5l4.9-1.7Z" />
            <path d="M18.5 15l.7 2.1 2.1.7-2.1.7-.7 2.1-.7-2.1-2.1-.7 2.1-.7Z" />
          </>
        );
      case "clock":
        return (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3.2 1.8" />
          </>
        );
      case "palette":
        return (
          <>
            <path d="M12 3a9 9 0 0 0-9 9 9 9 0 0 0 9 9c1.2 0 2-.8 2-1.8 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-8-9-8Z" />
            <circle cx="7.5" cy="11.5" r="1" fill={color} />
            <circle cx="10.5" cy="7.5" r="1" fill={color} />
            <circle cx="15" cy="8.5" r="1" fill={color} />
          </>
        );
      case "utensils":
        return (
          <>
            <path d="M5 3v6a3 3 0 0 0 6 0V3M8 3v18" />
            <path d="M19 21V3a4 4 0 0 0-4 4v5a2 2 0 0 0 2 2h2" />
          </>
        );
      case "calendar":
        return (
          <>
            <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
            <path d="M8 3v4M16 3v4M3.5 9.5h17" />
          </>
        );
      case "mail":
        return (
          <>
            <rect x="3" y="5" width="18" height="14" rx="2.5" />
            <path d="m3.5 7 8.5 6 8.5-6" />
          </>
        );
      case "bell":
        return (
          <>
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </>
        );
      case "tap":
        return (
          <>
            <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11" />
            <path d="M12 10.5a1.5 1.5 0 0 1 3 0V12" />
            <path d="M15 11.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1.2a5.5 5.5 0 0 1-4.3-2.1l-2.3-3a1.5 1.5 0 0 1 2.2-2L9 16" />
            <path d="M6.2 7.8a5 5 0 0 1 8.6-3.1" opacity="0.7" />
          </>
        );
      case "external":
        return (
          <>
            <path d="M14 4h6v6M20 4l-9 9" />
            <path d="M10 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
          </>
        );
      case "play-store":
        return (
          <path
            d="M4.5 3.6c-.3.3-.5.8-.5 1.4v14c0 .6.2 1.1.5 1.4l.1.1 7.9-7.9v-.2L4.6 3.5l-.1.1Zm10.5 11.5-2.6-2.6v-.2l2.6-2.6.1.1 3.1 1.7c.9.5.9 1.3 0 1.8l-3.2 1.8Zm-2.5-2.4-8 7.9c.3.3.8.3 1.4 0l9.2-5.2-2.6-2.7Zm0-.6 2.6-2.7L5.9 4.2c-.6-.3-1.1-.3-1.4 0l8 7.9Z"
            fill={color}
            stroke="none"
          />
        );
      case "github":
        return (
          <path
            d="M12 2.2a9.8 9.8 0 0 0-3.1 19.1c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.3-3.3-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 4.9 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.8 9.8 0 0 0 12 2.2Z"
            fill={color}
            stroke="none"
          />
        );
      default:
        return <circle cx="12" cy="12" r="6" />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {renderPaths()}
    </svg>
  );
}
