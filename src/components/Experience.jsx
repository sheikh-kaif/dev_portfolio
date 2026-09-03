import useFadeIn from "../hooks/useFadeIn";
import { EXPERIENCE } from "../data/portfolioData";

function ExperienceCard({ role, org, period, desc, tags }) {
  return (
    <div style={styles.card}>
      <div style={styles.cardHead}>
        <div>
          <div style={styles.role}>{role}</div>
          <div style={styles.org}>{org}</div>
        </div>
        <span style={styles.period}>{period}</span>
      </div>
      <p style={styles.desc}>{desc}</p>
      <div style={styles.tags}>
        {tags.map((t) => (
          <span key={t} style={styles.pill}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const [ref, visible] = useFadeIn();
  return (
    <section
      id="experience"
      ref={ref}
      className={`fade-section port-section${visible ? " visible" : ""}`}
      style={styles.section}
    >
      <span style={styles.secLabel}>02 — Experience</span>
      <h2 style={styles.secTitle}>Where I've worked</h2>
      <div style={styles.list}>
        {EXPERIENCE.map((e) => (
          <ExperienceCard key={e.role + e.org} {...e} />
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
    marginBottom: "3rem",
    letterSpacing: "-0.02em",
  },
  list: { display: "flex", flexDirection: "column", gap: "1.25rem" },
  card: {
    background: "var(--bg2)",
    border: "1px solid var(--border)",
    borderRadius: 12,
    padding: "1.75rem",
  },
  cardHead: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: "1rem",
    flexWrap: "wrap",
    marginBottom: "0.75rem",
  },
  role: {
    fontFamily: "var(--serif)",
    fontSize: "1.15rem",
    color: "var(--text)",
    marginBottom: "0.25rem",
  },
  org: { fontSize: 13, color: "var(--accent2)", fontWeight: 500 },
  period: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--muted)",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    whiteSpace: "nowrap",
    border: "1px solid var(--border)",
    borderRadius: 20,
    padding: "3px 10px",
    height: "fit-content",
  },
  desc: {
    fontSize: 14,
    color: "var(--muted)",
    lineHeight: 1.7,
    fontWeight: 300,
    marginBottom: "1.1rem",
  },
  tags: { display: "flex", flexWrap: "wrap", gap: "0.4rem" },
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
