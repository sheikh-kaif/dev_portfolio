import { useMemo, useState } from "react";
import useFadeIn from "../hooks/useFadeIn";
import useTilt from "../hooks/useTilt";
import { PROJECTS } from "../data/portfolioData";

// Free screenshot-as-a-service — renders a live preview of the deployed
// project without needing any screenshots of our own. Falls back to a
// plain gradient header if the request fails or is rate-limited.
function previewUrl(link) {
  return `https://api.microlink.io/?url=${encodeURIComponent(
    link
  )}&screenshot=true&meta=false&embed=screenshot.url`;
}

function ProjectCard({ tag, title, desc, stack, link }) {
  const [hovered, setHovered] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const tilt = useTilt(5);

  return (
    <div
      className="project-card"
      ref={tilt.ref}
      style={{
        ...styles.card,
        borderColor: hovered ? "rgba(79,142,247,0.25)" : "var(--border)",
        transform: tilt.transform,
      }}
      onClick={() => {
        if (link) window.open(link, "_blank");
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={(e) => {
        setHovered(false);
        tilt.onMouseLeave(e);
      }}
      onMouseMove={tilt.onMouseMove}
    >
      <div style={styles.previewWrap}>
        {!imgFailed && link ? (
          <img
            src={previewUrl(link)}
            alt={`${title} live preview`}
            loading="lazy"
            style={{
              ...styles.previewImg,
              transform: hovered ? "scale(1.04)" : "scale(1)",
            }}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div style={styles.previewFallback}>
            <span style={styles.previewFallbackTag}>{tag}</span>
          </div>
        )}
        <div
          className="project-accent-line"
          style={{ ...styles.accentLine, opacity: hovered ? 1 : 0 }}
        />
        <span
          className="project-arrow"
          style={{
            ...styles.arrow,
            opacity: hovered ? 1 : 0.85,
            transform: hovered ? "translate(2px,-2px)" : "none",
          }}
        >
          ↗
        </span>
      </div>

      <div style={styles.body}>
        <span style={styles.tag}>{tag}</span>
        <div style={styles.title}>{title}</div>
        <div style={styles.desc}>{desc}</div>
        <div style={styles.stack}>
          {stack.map((t) => (
            <span key={t} style={styles.pill}>
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [ref, visible] = useFadeIn();
  const [activeTag, setActiveTag] = useState("All");

  const tags = useMemo(() => ["All", ...new Set(PROJECTS.map((p) => p.tag))], []);
  const filtered = useMemo(
    () => (activeTag === "All" ? PROJECTS : PROJECTS.filter((p) => p.tag === activeTag)),
    [activeTag]
  );

  return (
    <section
      id="projects"
      ref={ref}
      className={`fade-section port-section${visible ? " visible" : ""}`}
      style={styles.section}
    >
      <span style={styles.secLabel}>04 — Projects</span>
      <h2 style={styles.secTitle}>Selected work</h2>

      <div style={styles.filterRow}>
        {tags.map((t) => (
          <button
            key={t}
            className="filter-pill"
            onClick={() => setActiveTag(t)}
            style={{
              ...styles.filterPill,
              ...(activeTag === t ? styles.filterPillActive : {}),
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div
        key={activeTag}
        className="projects-grid"
        style={{ ...styles.grid, animation: "fadeIn .35s ease" }}
      >
        {filtered.map((p) => (
          <ProjectCard key={p.title} {...p} />
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: { padding: "5rem 2.5rem" },
  secLabel: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--accent)",
    letterSpacing: "0.12em",
    textTransform: "uppercase",
    marginBottom: "0.5rem",
    display: "block",
  },
  secTitle: {
    fontFamily: "var(--serif)",
    fontSize: "clamp(1.7rem,4vw,2.2rem)",
    fontWeight: 400,
    color: "var(--text)",
    marginBottom: "1.75rem",
    letterSpacing: "-0.02em",
  },
  filterRow: {
    display: "flex",
    flexWrap: "wrap",
    gap: "0.6rem",
    marginBottom: "2.25rem",
  },
  filterPill: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    letterSpacing: "0.04em",
    textTransform: "uppercase",
    color: "var(--muted)",
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 20,
    padding: "6px 14px",
    cursor: "pointer",
  },
  filterPillActive: {
    color: "var(--accent)",
    borderColor: "rgba(79,142,247,0.4)",
    background: "rgba(79,142,247,0.1)",
  },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" },
  card: {
    background: "var(--bg2)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    transition: "border-color .25s",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden",
  },
  previewWrap: {
    position: "relative",
    width: "100%",
    aspectRatio: "16 / 9",
    overflow: "hidden",
    background: "var(--bg3)",
  },
  previewImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    objectPosition: "top",
    display: "block",
    transition: "transform .4s ease",
  },
  previewFallback: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background:
      "linear-gradient(135deg, rgba(79,142,247,0.14), rgba(126,179,255,0.06))",
  },
  previewFallbackTag: {
    fontFamily: "var(--mono)",
    fontSize: 12,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--accent2)",
  },
  accentLine: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: 2,
    background: "linear-gradient(90deg,var(--accent),transparent)",
    transition: "opacity .3s",
  },
  arrow: {
    position: "absolute",
    top: "0.85rem",
    right: "0.85rem",
    width: 28,
    height: 28,
    borderRadius: "50%",
    background: "var(--surface-blur)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 14,
    color: "var(--accent)",
    transition: "opacity .2s,transform .2s",
  },
  body: { padding: "1.5rem 1.75rem 1.75rem" },
  tag: {
    display: "inline-block",
    fontFamily: "var(--mono)",
    fontSize: 10,
    color: "var(--accent)",
    background: "rgba(79,142,247,0.1)",
    border: "1px solid rgba(79,142,247,0.2)",
    borderRadius: 4,
    padding: "2px 8px",
    marginBottom: "1rem",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  title: {
    fontFamily: "var(--serif)",
    fontSize: "1.25rem",
    fontWeight: 400,
    color: "var(--text)",
    marginBottom: "0.6rem",
    letterSpacing: "-0.01em",
  },
  desc: {
    fontSize: 13,
    color: "var(--muted)",
    lineHeight: 1.6,
    marginBottom: "1.25rem",
    fontWeight: 300,
  },
  stack: { display: "flex", flexWrap: "wrap", gap: "0.4rem" },
  pill: {
    fontFamily: "var(--mono)",
    fontSize: 10,
    color: "var(--muted)",
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 3,
    padding: "2px 8px",
  },
};
