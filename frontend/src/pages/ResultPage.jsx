import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function ScoreRing({ value, label, color, size = 110 }) {
  const [displayed, setDisplayed] = useState(0);
  const r = (size / 2) - 14;
  const circ = 2 * Math.PI * r;
  const offset = circ - (displayed / 100) * circ;

  useEffect(() => {
    let n = 0;
    const iv = setInterval(() => {
      n += 2;
      setDisplayed(Math.min(n, value));
      if (n >= value) clearInterval(iv);
    }, 20);
    return () => clearInterval(iv);
  }, [value]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 10 }}>
      <svg width={size} height={size} style={{ overflow: "visible" }}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth={10} />
        <circle
          cx={size/2} cy={size/2} r={r} fill="none"
          stroke={color} strokeWidth={10}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: "stroke-dashoffset 0.05s", filter: `drop-shadow(0 0 8px ${color}88)` }}
        />
        <text x={size/2} y={size/2 - 4} textAnchor="middle" fill="#fff" fontSize={24} fontWeight={900} fontFamily="Outfit">{displayed}</text>
        <text x={size/2} y={size/2 + 14} textAnchor="middle" fill="rgba(255,255,255,0.4)" fontSize={10} fontFamily="Outfit">%</text>
      </svg>
      <span style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "rgba(255,255,255,0.4)" }}>{label}</span>
    </div>
  );
}

function getVerdict(score) {
  if (score >= 85) return { label: "Ready to Apply", class: "verdict-great", emoji: "🚀" };
  if (score >= 65) return { label: "Almost Ready", class: "verdict-good", emoji: "⚡" };
  return { label: "Keep Learning", class: "verdict-needs", emoji: "📚" };
}

function getMessage(score) {
  if (score >= 85) return "🚀 You're job-ready! Strong match — apply with confidence.";
  if (score >= 65) return "⚡ Good foundation — close the gaps to land this role.";
  return "📚 Great start — targeted learning will get you there fast.";
}

export default function ResultPage() {
  const navigate = useNavigate();
  const result = JSON.parse(localStorage.getItem("sgResult") || "{}");
  const jobData = JSON.parse(localStorage.getItem("sgJob") || "{}");
  const analysis = JSON.parse(localStorage.getItem("sgAnalysis") || "{}");

  const testScore = result.testScore || 63;
  const overallScore = result.overallScore || 67;
  const jobReadiness = result.jobReadiness || 71;
  const verdict = getVerdict(overallScore);

  const improvements = (analysis.missingSkills || []).slice(0, 4).map(s => ({
    skill: s,
    priority: Math.random() > 0.5 ? "High" : "Medium"
  }));

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={3} done={[0, 1, 2]} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", minHeight: "calc(100vh - 60px)", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 520 }}>

          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6ee7b7", marginBottom: 24 }}>
            ● Analysis Complete ✓
          </div>

          <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 8 }}>
            Your <span className="grad-text">Career Report</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
            {jobData.jobTitle || "Role"} @ {jobData.company || "Target Company"} · Completed in {result.elapsed || "0m 21s"}
          </p>

          {/* Score rings */}
          <div className="glass" style={{ padding: 32, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-around", alignItems: "flex-end", marginBottom: 20 }}>
              <ScoreRing value={testScore} label="Test Score" color="#7c3aed" size={100} />
              <ScoreRing value={overallScore} label="Overall Score" color="#00d4ff" size={130} />
              <ScoreRing value={jobReadiness} label="Job Readiness" color="#00d4ff" size={100} />
            </div>
            <div className={`verdict-badge ${verdict.class}`}>{getMessage(overallScore)}</div>
          </div>

          {/* Job Readiness Meter */}
          <div className="glass" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 4 }}>Job Readiness Meter</div>
                <div style={{ fontSize: 24, fontWeight: 900 }}>{jobData.jobTitle || "Target Role"}</div>
              </div>
              <div style={{ background: verdict.class === "verdict-great" ? "rgba(16,185,129,0.15)" : verdict.class === "verdict-good" ? "rgba(0,212,255,0.12)" : "rgba(239,68,68,0.12)", border: `1px solid ${verdict.class === "verdict-great" ? "rgba(16,185,129,0.3)" : verdict.class === "verdict-good" ? "rgba(0,212,255,0.3)" : "rgba(239,68,68,0.3)"}`, borderRadius: 100, padding: "6px 14px", fontSize: 12, fontWeight: 700, color: verdict.class === "verdict-great" ? "#6ee7b7" : verdict.class === "verdict-good" ? "#67e8f9" : "#fca5a5" }}>
                {verdict.label}
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
              <span>0%</span><span style={{ fontWeight: 700 }}>{overallScore}%</span><span>100%</span>
            </div>
            <div className="progress-track" style={{ height: 10 }}>
              <div className="progress-fill" style={{ width: `${overallScore}%` }} />
            </div>
          </div>

          {/* To Improve */}
          {improvements.length > 0 && (
            <div className="glass" style={{ padding: 24, marginBottom: 24 }}>
              <div className="section-heading"><span className="section-dot" style={{ background: "var(--yellow)" }} />To Improve Your Score</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {improvements.map(({ skill, priority }) => (
                  <div key={skill} className="roadmap-item">
                    <span style={{ fontSize: 13, fontWeight: 600, flex: 1 }}>{skill}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100, background: priority === "High" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)", border: `1px solid ${priority === "High" ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)"}`, color: priority === "High" ? "#fca5a5" : "#fcd34d" }}>
                      {priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 12 }}>
            <button className="btn-glow" style={{ flex: 1 }} onClick={() => navigate("/recommend")}>
              Get Recommendations →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
