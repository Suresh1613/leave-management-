// Small inline icon set for the app nav bar and sidebar.
// Kept as plain stroke-based SVGs so no icon package dependency is required.

type IconProps = { size?: number };

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const MenuIcon = ({ size = 20 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <line x1="4" y1="7" x2="20" y2="7" />
    <line x1="4" y1="12" x2="20" y2="12" />
    <line x1="4" y1="17" x2="20" y2="17" />
  </svg>
);

export const BrandMarkIcon = ({ size = 22 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <circle cx="9" cy="8" r="3" />
    <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
    <circle cx="17" cy="8.5" r="2.4" />
    <path d="M14.8 13.6c2.5.2 4.7 2 4.7 4.4" />
  </svg>
);

export const BellIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M6 9a6 6 0 1 1 12 0c0 4 1.5 5.5 1.5 5.5H4.5S6 13 6 9Z" />
    <path d="M10 19a2 2 0 0 0 4 0" />
  </svg>
);

export const ChevronRightIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <polyline points="9 6 15 12 9 18" />
  </svg>
);

export const ChevronDownIcon = ({ size = 16 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

export const ProfileIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M4.5 20c0-3.9 3.4-6.5 7.5-6.5s7.5 2.6 7.5 6.5" />
  </svg>
);

export const CalendarIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.4" />
    <line x1="3.5" y1="9.5" x2="20.5" y2="9.5" />
    <line x1="8" y1="3" x2="8" y2="6.8" />
    <line x1="16" y1="3" x2="16" y2="6.8" />
  </svg>
);

export const AssetsIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M12 3.2 20 7.5v9L12 20.8 4 16.5v-9Z" />
    <path d="M4 7.5 12 11.8l8-4.3" />
    <line x1="12" y1="11.8" x2="12" y2="20.8" />
  </svg>
);

export const HelpDeskIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="3.2" />
    <line x1="6" y1="6" x2="9.2" y2="9.2" />
    <line x1="18" y1="6" x2="14.8" y2="9.2" />
    <line x1="6" y1="18" x2="9.2" y2="14.8" />
    <line x1="18" y1="18" x2="14.8" y2="14.8" />
  </svg>
);

export const LearningIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M2.5 8.5 12 4l9.5 4.5L12 13 2.5 8.5Z" />
    <path d="M6 10.6v4.4c0 1.6 2.7 3 6 3s6-1.4 6-3v-4.4" />
    <line x1="21" y1="8.7" x2="21" y2="15.2" />
  </svg>
);

export const SeparationIcon = ({ size = 19 }: IconProps) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}>
    <path d="M10.5 4.5H6a1.6 1.6 0 0 0-1.6 1.6v11.8A1.6 1.6 0 0 0 6 19.5h4.5" />
    <line x1="20" y1="12" x2="10.5" y2="12" />
    <polyline points="16 7.5 20.5 12 16 16.5" />
  </svg>
);
