import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function generateCerts(jobData, result) {
  const domain = jobData?.domain || "Software Engineering";
  const score = result?.overallScore || 67;

  const certsByDomain = {
    "Software Engineering": [
      { name: "AWS Certified Developer", issuer: "Amazon", importance: "High", needed: 72, color: "#f59e0b", emoji: "☁️" },
      { name: "CKA – Certified Kubernetes Admin", issuer: "CNCF", importance: "High", needed: 66, color: "#3b82f6", emoji: "⚙️" },
      { name: "Meta React Developer Certificate", issuer: "Coursera", importance: "Medium", needed: 80, color: "#7c3aed", emoji: "⚛️" },
    ],
    "Data Science": [
      { name: "Google Professional Data Engineer", issuer: "Google", importance: "High", needed: 75, color: "#10b981", emoji: "📊" },
      { name: "IBM Data Science Professional", issuer: "Coursera", importance: "High", needed: 65, color: "#3b82f6", emoji: "🔬" },
      { name: "TensorFlow Developer Certificate", issuer: "Google", importance: "Medium", needed: 80, color: "#f59e0b", emoji: "🤖" },
    ],
    "DevOps / Cloud": [
      { name: "AWS Solutions Architect", issuer: "Amazon", importance: "High", needed: 70, color: "#f59e0b", emoji: "☁️" },
      { name: "CKA – Certified Kubernetes Admin", issuer: "CNCF", importance: "High", needed: 66, color: "#3b82f6", emoji: "⚙️" },
      { name: "HashiCorp Terraform Associate", issuer: "HashiCorp", importance: "Medium", needed: 72, color: "#7c3aed", emoji: "🏗️" },
    ],
    "Machine Learning": [
      { name: "Google ML Engineer Professional", issuer: "Google", importance: "High", needed: 78, color: "#10b981", emoji: "🧠" },
      { name: "AWS Machine Learning Specialty", issuer: "Amazon", importance: "High", needed: 74, color: "#f59e0b", emoji: "☁️" },
      { name: "Deep Learning Specialization Cert", issuer: "Coursera/deeplearning.ai", importance: "Medium", needed: 70, color: "#7c3aed", emoji: "🔬" },
    ],
  };

  return (certsByDomain[domain] || certsByDomain["Software Engineering"]).map(c => ({
    ...c,
    yourScore: score,
    qualifies: score >= c.needed,
    gap: Math.max(0, c.needed - score),
  }));
}

export default function CertificationPage() {
  const navigate = useNavigate();
  const jobData = JSON.parse(localStorage.getItem("sgJob") || "{}");
  const result = JSON.parse(localStorage.getItem("sgResult") || "{}");
  const certs = generateCerts(jobData, result);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={5} done={[0, 1, 2, 3, 4]} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", minHeight: "calc(100vh - 60px)", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 580 }}>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#6ee7b7", marginBottom: 24 }}>
            ● Step 6 of 6 — Certifications
          </div>

          <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
            Your <span className="grad-text">Cert Roadmap</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
            These certifications will significantly boost your candidacy for {jobData.jobTitle || "your target role"}.
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 28 }}>
            {certs.map((cert, i) => (
              <div key={i} className="glass" style={{ padding: 24 }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 16 }}>
                  <div style={{ width: 56, height: 56, borderRadius: 14, background: `${cert.color}22`, border: `1px solid ${cert.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                    {cert.emoji}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 4 }}>
                      <span style={{ fontWeight: 800, fontSize: 16 }}>{cert.name}</span>
                      <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100, background: cert.importance === "High" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)", border: `1px solid ${cert.importance === "High" ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)"}`, color: cert.importance === "High" ? "#fca5a5" : "#fcd34d" }}>
                        {cert.importance} Importance
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: "var(--muted)" }}>{cert.issuer}</div>
                  </div>
                  <button
                    style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.25)", borderRadius: 10, padding: "8px 16px", color: "var(--cyan)", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}
                    onClick={() => window.open("#", "_blank")}
                  >
                    Info →
                  </button>
                </div>

                {/* Score bar */}
                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>
                  Score required to qualify &nbsp; Your score: <strong style={{ color: "#fff" }}>{cert.yourScore}%</strong> &nbsp;|&nbsp; Needed: <strong style={{ color: cert.qualifies ? "#6ee7b7" : "#fca5a5" }}>{cert.needed}%</strong>
                </div>

                <div className="cert-bar-track" style={{ marginBottom: 12, position: "relative" }}>
                  {/* Your score fill */}
                  <div style={{ height: 10, width: `${cert.yourScore}%`, borderRadius: 100, background: cert.qualifies ? "linear-gradient(90deg, #10b981, #34d399)" : "linear-gradient(90deg, #ef4444, #f87171)", transition: "width 1s ease" }} />
                  {/* Threshold marker */}
                  <div className="cert-threshold" style={{ left: `${cert.needed}%` }} />
                </div>

                {/* Status */}
                {cert.qualifies ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#6ee7b7" }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(16,185,129,0.2)", border: "1px solid rgba(16,185,129,0.4)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>✓</span>
                    You qualify! {cert.yourScore - cert.needed}% above threshold.
                  </div>
                ) : (
                  <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 700, color: "#fca5a5" }}>
                    <span style={{ width: 18, height: 18, borderRadius: "50%", background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10 }}>✗</span>
                    Need {cert.gap}% more. Complete the roadmap to qualify.
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button
              className="btn-glow"
              style={{ flex: 1 }}
              onClick={() => {
                localStorage.removeItem("sgJob");
                localStorage.removeItem("sgAnalysis");
                localStorage.removeItem("sgResult");
                navigate("/upload");
              }}
            >
              Start New Analysis →
            </button>
            <button onClick={() => navigate("/recommend")} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 24px", color: "rgba(255,255,255,0.7)", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
              ← Back to Recommend
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
