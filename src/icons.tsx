import type { IconKey } from "./content";

// Hand-rolled line icons in a consistent stroke style (1.5px, rounded),
// matching the warm, editorial professional-services mood — no emoji, no
// glossy tech chrome. Each icon inherits `currentColor`.

type IconProps = { className?: string };

const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function Icon({ name, className }: { name: IconKey; className?: string }) {
  const Cmp = ICONS[name];
  return <Cmp className={className} />;
}

const ICONS: Record<IconKey, (p: IconProps) => JSX.Element> = {
  clock: ({ className }) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  ),
  "trending-down": ({ className }) => (
    <svg {...base} className={className}>
      <path d="M3 7l6 6 4-4 8 8" />
      <path d="M21 17v-6h-6" />
    </svg>
  ),
  folders: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M3 8a2 2 0 0 1 2-2h3l2 2h5a2 2 0 0 1 2 2" />
      <path d="M7 12a2 2 0 0 1 2-2h3l2 2h5a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2z" />
    </svg>
  ),
  megaphone: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l8 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M18 9a3 3 0 0 1 0 6" />
      <path d="M6 14v3a2 2 0 0 0 2 2" />
    </svg>
  ),
  scale: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 4v16" />
      <path d="M7 20h10" />
      <path d="M5 7h14" />
      <path d="M5 7l-2.5 5a3 3 0 0 0 5 0z" />
      <path d="M19 7l-2.5 5a3 3 0 0 0 5 0z" />
    </svg>
  ),
  repeat: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M17 2l3 3-3 3" />
      <path d="M4 11V9a4 4 0 0 1 4-4h12" />
      <path d="M7 22l-3-3 3-3" />
      <path d="M20 13v2a4 4 0 0 1-4 4H4" />
    </svg>
  ),
  inbox: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M4 13h4l1.5 3h5L16 13h4" />
      <path d="M5 13l2-7h10l2 7v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1z" />
    </svg>
  ),
  send: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M21 4L3 11l7 3 3 7z" />
      <path d="M21 4L10 14" />
    </svg>
  ),
  brain: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M9 4a2.5 2.5 0 0 0-2.5 2.5A2.5 2.5 0 0 0 5 11a2.5 2.5 0 0 0 1 4 2.5 2.5 0 0 0 3 2V4z" />
      <path d="M15 4a2.5 2.5 0 0 1 2.5 2.5A2.5 2.5 0 0 1 19 11a2.5 2.5 0 0 1-1 4 2.5 2.5 0 0 1-3 2V4z" />
    </svg>
  ),
  sparkles: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 4l1.5 4.5L18 10l-4.5 1.5L12 16l-1.5-4.5L6 10l4.5-1.5z" />
      <path d="M18 16l.7 2L21 18.7 19 19.4 18.3 21 17.6 19.4 16 18.7 18 18z" />
    </svg>
  ),
  workflow: ({ className }) => (
    <svg {...base} className={className}>
      <rect x="3" y="4" width="6" height="5" rx="1" />
      <rect x="15" y="15" width="6" height="5" rx="1" />
      <path d="M6 9v3a3 3 0 0 0 3 3h6" />
    </svg>
  ),
  shield: ({ className }) => (
    <svg {...base} className={className}>
      <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  ),
};

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ className }: IconProps) {
  return (
    <svg {...base} className={className} strokeWidth={2.25}>
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export function X({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M18 6L6 18" />
      <path d="M6 6l12 12" />
    </svg>
  );
}

export function Menu({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M4 6h16" />
      <path d="M4 12h16" />
      <path d="M4 18h16" />
    </svg>
  );
}

export function Phone({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 4h3l1.5 4.5L7.5 10a12 12 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
    </svg>
  );
}

export function ChevronDown({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}
