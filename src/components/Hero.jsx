import { useState } from "react";
import useTypedText from "../hooks/useTypedText";
import useMagnetic from "../hooks/useMagnetic";

const ROLES = [
  "Full-Stack Web Developer",
  "React & Node.js Engineer",
  "Real-Time Systems Builder",
  "Open to New Opportunities",
];

export default function Hero({ onScrollTo }) {
  const [cvLabel, setCvLabel] = useState("Download Resume");
  const [cvAccent, setCvAccent] = useState(false);
  const typed = useTypedText(ROLES);
  const primaryMag = useMagnetic(0.18);
  const ghostMag = useMagnetic(0.18);

  const handleDownloadCV = () => {
    setCvLabel("✓ Downloaded!");
    setCvAccent(true);
    const link = document.createElement("a");
    link.href = "/Resume.pdf";
    link.download = "Mohammad_Kaif_Resume.pdf";
    link.click();
    setTimeout(() => {
      setCvLabel("Download Resume");
      setCvAccent(false);
    }, 2000);
  };

  return (
    <section id="header" className="hero-wrap" style={styles.hero}>
      <div className="hero-bg-grid" />
      <div className="hero-orb hero-orb-a" />
      <div className="hero-orb hero-orb-b" />

      <div
        className="hero-avatar-wrap"
        style={{
          ...styles.avatarWrap,
          animation: "fadeUp 0.6s 0.1s forwards",
          opacity: 0,
        }}
      >
        <div style={styles.ringOuter} />
        <div style={styles.avatarFrame}>
          <img src="/profile.jpg" alt="Mohammad Kaif" style={styles.avatarImg} />
        </div>
      </div>

      <button
        style={{
          ...styles.openBadge,
          animation: "fadeUp 0.6s 0.25s forwards",
          opacity: 0,
        }}
        onClick={() => onScrollTo("contact")}
      >
        <span style={styles.dotPulse} />
        Open to Work
      </button>

      <span
        style={{
          ...styles.greeting,
          animation: "fadeUp 0.6s 0.35s forwards",
          opacity: 0,
        }}
      >
        👋 Hey, I&apos;m
      </span>

      <h1
        style={{
          ...styles.h1,
          animation: "fadeUp 0.7s 0.45s forwards",
          opacity: 0,
        }}
      >
        Mohammad Kaif
      </h1>

      <div
        style={{
          ...styles.typedWrap,
          animation: "fadeUp 0.6s 0.5s forwards",
          opacity: 0,
        }}
      >
        <span style={styles.typedText}>{typed}</span>
        <span className="typed-caret" style={styles.typedCaret}>|</span>
      </div>

      <p
        style={{
          ...styles.sub,
          animation: "fadeUp 0.7s 0.55s forwards",
          opacity: 0,
        }}
      >
        Building reliable, full-stack web applications — from clean React
        interfaces to secure, event-driven backends with Node.js and
        real-time systems.
      </p>

      <div
        className="hero-actions"
        style={{
          ...styles.actions,
          animation: "fadeUp 0.7s 0.65s forwards",
          opacity: 0,
        }}
      >
        <button
          ref={primaryMag.ref}
          style={{
            ...styles.btnPrimary,
            ...(cvAccent ? styles.btnPrimaryActive : {}),
            transform: primaryMag.transform,
          }}
          onMouseMove={primaryMag.onMouseMove}
          onMouseLeave={primaryMag.onMouseLeave}
          onClick={handleDownloadCV}
        >
          ⬇ {cvLabel}
        </button>
        <button
          ref={ghostMag.ref}
          style={{ ...styles.btnGhost, transform: ghostMag.transform }}
          onMouseMove={ghostMag.onMouseMove}
          onMouseLeave={ghostMag.onMouseLeave}
          onClick={() => onScrollTo("projects")}
        >
          View Projects
        </button>
      </div>

      <div
        className="hero-scroll"
        style={{
          ...styles.scrollHint,
          animation: "fadeIn 1s 1.1s forwards",
          opacity: 0,
        }}
      >
        <div style={styles.scrollLine}>
          <div className="scroll-line-inner" />
        </div>
        scroll to explore
      </div>
    </section>
  );
}

const styles = {
  hero: {
    minHeight: "92vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
    justifyContent: "center",
    padding: "7rem 1.5rem 4rem",
    position: "relative",
    overflow: "hidden",
  },
  avatarWrap: {
    position: "relative",
    width: 132,
    height: 132,
    marginBottom: "1.4rem",
  },
  ringOuter: {
    position: "absolute",
    inset: -10,
    borderRadius: "50%",
    border: "1px dashed rgba(79,142,247,0.25)",
  },
  avatarFrame: {
    width: 132,
    height: 132,
    borderRadius: "50%",
    overflow: "hidden",
    border: "2px solid rgba(79,142,247,0.4)",
    boxShadow: "0 0 50px rgba(79,142,247,0.18)",
  },
  avatarImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top center",
    display: "block",
  },
  openBadge: {
    display: "inline-flex",
    alignItems: "center",
    gap: "0.5rem",
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "#7fe0a8",
    background: "rgba(60,220,140,0.08)",
    border: "1px solid rgba(60,220,140,0.28)",
    borderRadius: 20,
    padding: "6px 14px",
    letterSpacing: "0.06em",
    marginBottom: "1.6rem",
    cursor: "pointer",
  },
  dotPulse: {
    width: 6,
    height: 6,
    borderRadius: "50%",
    background: "#3cdc8c",
    animation: "pulse 1.8s infinite",
    display: "inline-block",
  },
  greeting: {
    fontFamily: "var(--mono)",
    fontSize: 13,
    color: "var(--muted)",
    letterSpacing: "0.06em",
    marginBottom: "0.6rem",
  },
  h1: {
    fontFamily: "var(--serif)",
    fontSize: "clamp(2.4rem, 7vw, 4.6rem)",
    fontWeight: 400,
    lineHeight: 1.08,
    letterSpacing: "-0.02em",
    color: "var(--text)",
    marginBottom: "0.9rem",
  },
  typedWrap: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "2px",
    fontFamily: "var(--mono)",
    fontSize: "clamp(13px, 2vw, 15px)",
    color: "var(--accent2)",
    letterSpacing: "0.03em",
    marginBottom: "1.4rem",
    minHeight: "1.4em",
  },
  typedText: {
    whiteSpace: "nowrap",
  },
  typedCaret: {
    color: "var(--accent)",
    fontWeight: 400,
  },
  sub: {
    fontSize: "clamp(14px, 2vw, 16px)",
    color: "var(--muted)",
    maxWidth: 520,
    marginBottom: "2.2rem",
    fontWeight: 300,
    lineHeight: 1.7,
  },
  actions: {
    display: "flex",
    gap: "1rem",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  btnPrimary: {
    background: "var(--accent)",
    color: "#fff",
    border: "none",
    padding: "0.75rem 1.7rem",
    borderRadius: 8,
    fontFamily: "var(--sans)",
    fontSize: 14,
    fontWeight: 500,
    cursor: "pointer",
    transition: "opacity 0.2s, transform 0.15s",
  },
  btnPrimaryActive: {
    background: "#3cdc8c",
  },
  btnGhost: {
    background: "transparent",
    border: "1px solid var(--border-strong)",
    padding: "0.75rem 1.7rem",
    borderRadius: 8,
    fontFamily: "var(--sans)",
    fontSize: 14,
    color: "var(--text)",
    cursor: "pointer",
    transition: "border-color 0.2s, color 0.2s, transform 0.15s",
  },
  scrollHint: {
    position: "absolute",
    bottom: "2rem",
    left: "50%",
    transform: "translateX(-50%)",
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--muted)",
    letterSpacing: "0.08em",
  },
  scrollLine: {
    width: 40,
    height: 1,
    background: "var(--muted)",
    position: "relative",
    overflow: "hidden",
  },
};
