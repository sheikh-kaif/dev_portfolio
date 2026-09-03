import useFadeIn from "../hooks/useFadeIn";
import { EDUCATION } from "../data/portfolioData";

function EducationRow({ degree, school, period, detail }) {
  return (
    <div style={styles.row}>
      <div style={styles.dotCol}>
        <span style={styles.dot} />
        <span style={styles.line} />
      </div>
      <div style={styles.content}>
        <div style={styles.top}>
          <span style={styles.degree}>{degree}</span>
          <span style={styles.period}>{period}</span>
        </div>
        <div style={styles.school}>{school}</div>
        {detail && <div style={styles.detail}>{detail}</div>}
      </div>
    </div>
  );
}

export default function Education() {
  const [ref, visible] = useFadeIn();
  return (
    <section
      id="education"
      ref={ref}
      className={`fade-section port-section${visible ? " visible" : ""}`}
      style={styles.section}
    >
      <span style={styles.secLabel}>05 — Education</span>
      <h2 style={styles.secTitle}>Academic background</h2>
      <div style={styles.list}>
        {EDUCATION.map((e, i) => (
          <EducationRow key={e.degree} {...e} isLast={i === EDUCATION.length - 1} />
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
  list: { display: "flex", flexDirection: "column" },
  row: { display: "flex", gap: "1.25rem" },
  dotCol: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: 14,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "var(--accent)",
    marginTop: 6,
    flexShrink: 0,
  },
  line: {
    flex: 1,
    width: 1,
    background: "var(--border)",
    marginTop: 4,
  },
  content: { paddingBottom: "2rem", flex: 1 },
  top: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    flexWrap: "wrap",
    gap: "0.5rem",
  },
  degree: {
    fontFamily: "var(--serif)",
    fontSize: "1.1rem",
    color: "var(--text)",
  },
  period: {
    fontFamily: "var(--mono)",
    fontSize: 11,
    color: "var(--accent2)",
    letterSpacing: "0.06em",
    textTransform: "uppercase",
  },
  school: { fontSize: 14, color: "var(--muted)", marginTop: "0.35rem", fontWeight: 300 },
  detail: {
    fontFamily: "var(--mono)",
    fontSize: 12,
    color: "var(--accent)",
    marginTop: "0.4rem",
  },
};
