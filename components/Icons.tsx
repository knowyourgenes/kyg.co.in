import type { ReactNode } from "react";

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function LogoMark({ size = 22 }: { size?: number }) {
  // DNA helix, used white-on-teal in the nav.
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M7 3c0 4 10 5 10 9s-10 5-10 9"
        stroke="#fff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17 3c0 4-10 5-10 9s10 5 10 9"
        stroke="rgba(255,255,255,.55)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <line
        x1="8.5"
        y1="7"
        x2="15.5"
        y2="7"
        stroke="rgba(255,255,255,.7)"
        strokeWidth="1.4"
      />
      <line
        x1="8.5"
        y1="17"
        x2="15.5"
        y2="17"
        stroke="rgba(255,255,255,.7)"
        strokeWidth="1.4"
      />
    </svg>
  );
}

export const SearchIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...base}>
    <circle cx="11" cy="11" r="7" />
    <line x1="16.5" y1="16.5" x2="21" y2="21" />
  </svg>
);

export const ArrowRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const ChevronRight = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const Check = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden {...base}>
    <path d="M20 6L9 17l-5-5" />
  </svg>
);

export const MailIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden {...base}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="M3 7l9 6 9-6" />
  </svg>
);

const TOPIC_ICONS: Record<string, ReactNode> = {
  before: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path d="M9 3.5h6v2H9zM8.5 12l2.2 2.2L15.5 9.5" />
    </svg>
  ),
  how: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <path d="M9 3h6M10 3v6l-5 8.5A2 2 0 006.8 21h10.4a2 2 0 001.8-3.5L14 9V3" />
      <line x1="8" y1="15" x2="16" y2="15" />
    </svg>
  ),
  types: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <path d="M12 3l9 5-9 5-9-5 9-5z" />
      <path d="M3 12l9 5 9-5M3 16l9 5 9-5" />
    </svg>
  ),
  results: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <rect x="4" y="3" width="16" height="18" rx="2" />
      <path d="M8 13l2.5 2.5L16 10M8 7h8" />
    </svg>
  ),
  cost: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <circle cx="12" cy="12" r="9" />
      <path d="M9 8h6M9 11h6M9 8c3 0 4 1 4 3s-2 3-4 3l4 3" />
    </svg>
  ),
  privacy: (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden {...base}>
      <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6l7-3z" />
      <path d="M12 11v3" />
      <circle cx="12" cy="10" r="1.4" />
    </svg>
  ),
};

export function TopicIcon({ iconKey }: { iconKey?: string }) {
  return <>{TOPIC_ICONS[iconKey ?? ""] ?? TOPIC_ICONS.results}</>;
}

export const InfoIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden {...base}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v5M12 8h.01" />
  </svg>
);
