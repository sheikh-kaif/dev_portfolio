import { useEffect, useRef, useState } from "react";
import useTheme from "../hooks/useTheme";
import {
  IconLinkedin,
  IconInstagram,
  IconGithub,
  IconWhatsapp,
  IconHome,
  IconUser,
  IconBriefcase,
  IconCode,
  IconLayout,
  IconCap,
  IconMail,
  IconSun,
  IconMoon,
} from "./icons";

const NAV_ITEMS = ["about", "experience", "skills", "projects", "education", "contact"];

// Full section list (with Home) used to build the mobile icon rail.
const SIDEBAR_ITEMS = [
  { id: "header", label: "Home", Icon: IconHome },
  { id: "about", label: "About", Icon: IconUser },
  { id: "experience", label: "Experience", Icon: IconBriefcase },
  { id: "skills", label: "Skills", Icon: IconCode },
  { id: "projects", label: "Projects", Icon: IconLayout },
  { id: "education", label: "Education", Icon: IconCap },
  { id: "contact", label: "Contact", Icon: IconMail },
];

const SOCIALS = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mohammad-kaif-98a06a292/", Icon: IconLinkedin },
  { label: "Instagram", href: "https://www.instagram.com/sheikh_shaheb_0/", Icon: IconInstagram },
  { label: "GitHub", href: "https://github.com/sheikh-kaif", Icon: IconGithub },
  { label: "WhatsApp", href: "https://wa.me/919973403375", Icon: IconWhatsapp },
];

export default function Navbar({ onScrollTo }) {
  const [active, setActive] = useState("header");
  const observerRef = useRef(null);
  const { theme, toggleTheme } = useTheme();

  const handleNav = (id) => {
    onScrollTo(id);
  };

  // Highlight the section currently in view on the mobile icon rail.
  useEffect(() => {
    const sections = SIDEBAR_ITEMS.map((s) => document.getElementById(s.id)).filter(Boolean);
    if (!sections.length) return;

    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observerRef.current.observe(sec));
    return () => observerRef.current?.disconnect();
  }, []);

  return (
    <>
      <nav style={styles.nav}>
        <div className="nav-inner" style={styles.inner}>
          <span style={styles.logo}>Md. Kaif</span>

          {/* Desktop links */}
          <ul className="nav-links" style={styles.links}>
            {NAV_ITEMS.map((id) => (
              <li key={id}>
                <span
                  className="nav-link"
                  style={styles.link}
                  onClick={() => handleNav(id)}
                >
                  {id}
                </span>
              </li>
            ))}
          </ul>

          {/* Social icons (desktop) */}
          <div className="nav-socials" style={styles.socials}>
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                style={styles.socialLink}
              >
                <Icon size={14} />
              </a>
            ))}
            <span style={styles.divider} />
            <button
              onClick={toggleTheme}
              aria-label="Toggle light / dark theme"
              style={styles.themeBtn}
            >
              {theme === "dark" ? <IconSun size={15} /> : <IconMoon size={15} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile icon rail — fixed vertical dock, always visible on small screens */}
      <div className="mobile-rail" style={styles.rail}>
        {SIDEBAR_ITEMS.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <button
              key={id}
              aria-label={label}
              onClick={() => handleNav(id)}
              style={{
                ...styles.railItem,
                ...(isActive ? styles.railItemActive : {}),
              }}
            >
              <Icon size={19} />
            </button>
          );
        })}
        <span style={styles.railDivider} />
        <button
          aria-label="Toggle light / dark theme"
          onClick={toggleTheme}
          style={styles.railItem}
        >
          {theme === "dark" ? <IconSun size={18} /> : <IconMoon size={18} />}
        </button>
      </div>
    </>
  );
}

const styles = {
  nav: {
    position: "sticky",
    top: 0,
    zIndex: 100,
    background: "var(--surface-blur)",
    backdropFilter: "blur(12px)",
    borderBottom: "1px solid var(--border)",
  },
  inner: {
    maxWidth: 1200,
    margin: "0 auto",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "1rem 0.5rem",
  },
  logo: {
    fontFamily: "var(--mono)",
    fontSize: 14,
    fontWeight: 700,
    color: "var(--accent)",
    letterSpacing: "0.05em",
  },
  links: {
    display: "flex",
    gap: "2rem",
    listStyle: "none",
  },
  link: {
    color: "var(--muted)",
    fontSize: 13,
    fontWeight: 400,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    cursor: "pointer",
    transition: "color 0.2s",
  },
  socials: {
    display: "flex",
    alignItems: "center",
    gap: "0.9rem",
  },
  socialLink: {
    width: 28,
    height: 28,
    borderRadius: "50%",
    border: "1px solid var(--border-strong)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--muted)",
    fontSize: 12,
    fontFamily: "var(--mono)",
    textDecoration: "none",
    transition: "color .2s, border-color .2s",
  },
  divider: {
    width: 1,
    height: 18,
    background: "var(--border-strong)",
    margin: "0 0.2rem",
  },
  themeBtn: {
    width: 30,
    height: 30,
    borderRadius: "50%",
    border: "1px solid var(--border-strong)",
    background: "var(--card)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "var(--accent)",
    cursor: "pointer",
    transition: "border-color .2s, transform .15s",
  },
  rail: {
    position: "fixed",
    left: 14,
    top: "50%",
    transform: "translateY(-50%)",
    zIndex: 90,
    display: "none",
    flexDirection: "column",
    gap: 6,
    background: "var(--surface-blur)",
    backdropFilter: "blur(12px)",
    border: "1px solid var(--border)",
    borderRadius: 20,
    padding: "10px 7px",
  },
  railDivider: {
    height: 1,
    background: "var(--border-strong)",
    margin: "4px 6px",
  },
  railItem: {
    width: 38,
    height: 38,
    borderRadius: 12,
    border: "none",
    background: "transparent",
    color: "var(--muted)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background .2s, color .2s",
  },
  railItemActive: {
    background: "rgba(79,142,247,0.16)",
    color: "var(--accent)",
    boxShadow: "inset 2px 0 0 var(--accent)",
  },
};

/* Responsive visibility: top-bar links/socials hide on mobile, icon rail takes over */
if (typeof document !== "undefined") {
  const id = "__nav-responsive__";
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const s = document.createElement("style");
  s.id = id;
  s.textContent = `
    @media (max-width: 640px) {
      .nav-links { display: none !important; }
      .nav-socials { display: none !important; }
      .mobile-rail { display: flex !important; }
    }
    .nav-socials a:hover { color: var(--accent) !important; border-color: rgba(79,142,247,0.4) !important; }
    .nav-socials button:hover, .mobile-rail button:hover { border-color: rgba(79,142,247,0.4) !important; transform: scale(1.06); }
  `;
  document.head.appendChild(s);
}
