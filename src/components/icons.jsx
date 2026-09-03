// Lightweight stroke-based SVG icons — no external dependency needed.
// All accept `size` (px) and render with currentColor so they inherit
// whatever color/style is applied to their parent.

const base = (size) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
});

export const IconLinkedin = ({ size = 16 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <line x1="7.5" y1="10" x2="7.5" y2="17" />
    <circle cx="7.5" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    <path d="M11.5 17v-4.2c0-1.5 1-2.3 2.2-2.3s2.1.8 2.1 2.3V17" />
    <line x1="11.5" y1="10" x2="11.5" y2="17" />
  </svg>
);

export const IconInstagram = ({ size = 16 }) => (
  <svg {...base(size)}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconGithub = ({ size = 16 }) => (
  <svg {...base(size)}>
    <path d="M9 19c-4.3 1.4-4.3-2.4-6-3m12 5v-3.2c0-.9.3-1.5.7-1.8-2.5-.3-5.1-1.2-5.1-5.6 0-1.2.5-2.2 1.2-3-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11 11 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2.8.8 1.2 1.8 1.2 3 0 4.4-2.6 5.3-5.1 5.6.4.3.8 1 .8 2V21" />
  </svg>
);

export const IconWhatsapp = ({ size = 16 }) => (
  <svg {...base(size)} fill="currentColor" stroke="none">
    <path d="M12.04 2.5c-5.26 0-9.53 4.24-9.53 9.47 0 1.67.44 3.3 1.28 4.73L2.5 21.5l4.94-1.29a9.6 9.6 0 0 0 4.6 1.17h.01c5.26 0 9.53-4.24 9.53-9.47 0-2.53-1-4.9-2.8-6.69a9.6 9.6 0 0 0-6.74-2.72zm5.6 13.5c-.24.66-1.38 1.26-1.9 1.33-.5.08-1.13.11-1.82-.11a15.8 15.8 0 0 1-1.6-.59 12.6 12.6 0 0 1-4.96-4.36c-.36-.49-1.22-1.63-1.22-3.1 0-1.47.77-2.19 1.05-2.5.27-.3.6-.37.8-.37h.57c.18 0 .43-.03.66.5l.83 2c.08.18.13.4.02.63-.1.23-.16.37-.32.57-.16.2-.34.44-.48.6-.16.17-.33.36-.14.7.19.35.85 1.4 1.83 2.27 1.26 1.13 2.32 1.48 2.66 1.65.34.17.55.15.75-.09.2-.23.86-1 1.09-1.35.23-.34.46-.28.77-.17.31.11 1.98.93 2.32 1.1.33.17.55.25.63.4.08.13.08.75-.16 1.41z" />
  </svg>
);

export const IconHome = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M4 11.5 12 4l8 7.5" />
    <path d="M6 10v9a1 1 0 0 0 1 1h3v-5a2 2 0 1 1 4 0v5h3a1 1 0 0 0 1-1v-9" />
  </svg>
);

export const IconUser = ({ size = 18 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="8" r="3.4" />
    <path d="M5 20c1-3.6 4-5.4 7-5.4s6 1.8 7 5.4" />
  </svg>
);

export const IconBriefcase = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="3" y="7.5" width="18" height="12" rx="2" />
    <path d="M8 7.5V6a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1.5" />
    <line x1="3" y1="12.5" x2="21" y2="12.5" />
  </svg>
);

export const IconCode = ({ size = 18 }) => (
  <svg {...base(size)}>
    <polyline points="9 8 4.5 12 9 16" />
    <polyline points="15 8 19.5 12 15 16" />
  </svg>
);

export const IconLayout = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <line x1="3" y1="9.5" x2="21" y2="9.5" />
    <line x1="9.5" y1="9.5" x2="9.5" y2="20" />
  </svg>
);

export const IconCap = ({ size = 18 }) => (
  <svg {...base(size)}>
    <path d="M2.5 9 12 4.5 21.5 9 12 13.5 2.5 9Z" />
    <path d="M6.5 11v4.2c0 1.3 2.5 2.8 5.5 2.8s5.5-1.5 5.5-2.8V11" />
    <path d="M21.5 9v5.5" />
  </svg>
);

export const IconMail = ({ size = 18 }) => (
  <svg {...base(size)}>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M3 6.5 12 13l9-6.5" />
  </svg>
);

export const IconSun = ({ size = 15 }) => (
  <svg {...base(size)}>
    <circle cx="12" cy="12" r="4.2" />
    <line x1="12" y1="2.5" x2="12" y2="4.8" />
    <line x1="12" y1="19.2" x2="12" y2="21.5" />
    <line x1="4.4" y1="4.4" x2="6.1" y2="6.1" />
    <line x1="17.9" y1="17.9" x2="19.6" y2="19.6" />
    <line x1="2.5" y1="12" x2="4.8" y2="12" />
    <line x1="19.2" y1="12" x2="21.5" y2="12" />
    <line x1="4.4" y1="19.6" x2="6.1" y2="17.9" />
    <line x1="17.9" y1="6.1" x2="19.6" y2="4.4" />
  </svg>
);

export const IconMoon = ({ size = 15 }) => (
  <svg {...base(size)}>
    <path d="M20 14.3A8.3 8.3 0 0 1 9.7 4a8.5 8.5 0 1 0 10.3 10.3Z" />
  </svg>
);
