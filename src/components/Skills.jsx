import useFadeIn from "../hooks/useFadeIn";
import { SKILLS } from "../data/portfolioData";

function Ring({ level, animate, size = 48, stroke = 4 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = animate ? c * (1 - level) : c;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--border)" strokeWidth={stroke} />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        fill="none"
        stroke="url(#skillRingGradient)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1.3s cubic-bezier(.4,0,.2,1)" }}
      />
    </svg>
  );
}

function SkillCard({ icon, name, desc, level, animate }) {
  return (
    <div className="skill-card" style={styles.card}>
      <div style={styles.headerRow}>
        <div style={styles.ringWrap}>
          <Ring level={level} animate={animate} />
          <span style={styles.ringLabel}>{Math.round(level * 100)}%</span>
        </div>
        <div>
          <span style={styles.icon}>{icon}</span>
          <div style={styles.name}>{name}</div>
        </div>
      </div>
      <div style={styles.desc}>{desc}</div>
    </div>
  );
}

export default function Skills() {
  const [ref, visible] = useFadeIn();
  return (
    <section
      id="skills"
      ref={ref}
      className={`fade-section port-section${visible ? " visible" : ""}`}
      style={styles.section}
    >
      {/* Shared gradient definition for every ring's progress stroke */}
      <svg width="0" height="0" style={{ position: "absolute" }}>
        <defs>
          <linearGradient id="skillRingGradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--accent2)" />
            <stop offset="1" stopColor="var(--accent)" />
          </linearGradient>
        </defs>
      </svg>

      <span style={styles.secLabel}>03 — Skills</span>
      <h2 style={styles.secTitle}>What I work with</h2>
      <div className="skills-grid" style={styles.grid}>
        {SKILLS.map((s) => (
          <SkillCard key={s.name} {...s} animate={visible} />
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
  grid: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem" },
  card: {
    background: "var(--card)",
    border: "1px solid var(--border)",
    borderRadius: 10,
    padding: "1.25rem 1.5rem",
    transition: "border-color .25s,transform .2s",
    cursor: "default",
  },
  headerRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.9rem",
    marginBottom: "0.75rem",
  },
  ringWrap: {
    position: "relative",
    width: 48,
    height: 48,
    flexShrink: 0,
  },
  ringLabel: {
    position: "absolute",
    inset: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "var(--mono)",
    fontSize: 11,
    fontWeight: 500,
    color: "var(--text)",
  },
  icon: { fontSize: 18, display: "block", marginBottom: "0.15rem" },
  name: { fontWeight: 500, fontSize: 14, color: "var(--text)" },
  desc: { fontSize: 12, color: "var(--muted)", lineHeight: 1.5 },
};
