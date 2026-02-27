import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState(null);

  const jobData = JSON.parse(localStorage.getItem("sgJob") || "{}");

  const steps = [
    "Parsing resume...",
    "Extracting skills & experience...",
    "Matching against job requirements...",
    "Computing skill gaps...",
    "Generating insights...",
  ];

  const [progress, setProgress] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    let p = 0;
    let s = 0;

    const interval = setInterval(() => {
      p += 4;

      if (p % 20 === 0 && s < steps.length - 1) s++;

      setProgress(p);
      setStepIdx(s);

      if (p >= 100) {
        clearInterval(interval);

        // ✅ GET REAL AI DATA
        const realData = JSON.parse(localStorage.getItem("analysis"));

        setAnalysis(realData);
        setLoading(false);
      }
    }, 60);

    return () => clearInterval(interval);
  }, []);

  // ✅ Generate summary manually (backend doesn't send it)
  const summary = analysis
    ? `You match ${analysis.matched_skills.length} skills. Improve ${analysis.missing_skills
        .slice(0, 2)
        .join(", ")} to increase your chances.`
    : "";

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={1} done={[0]} />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "center",
          minHeight: "calc(100vh - 60px)",
          padding: "48px 24px",
        }}
      >
        <div style={{ width: "100%", maxWidth: 580 }}>

          {loading ? (
            <>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(0,212,255,0.1)",
                border: "1px solid rgba(0,212,255,0.25)",
                borderRadius: 100,
                padding: "6px 16px",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "var(--cyan)",
                marginBottom: 28
              }}>
                <span style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "var(--cyan)",
                  display: "inline-block",
                  animation: "pulse-dot 1s infinite"
                }} />
                AI Analysis In Progress
              </div>

              <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
                Analyzing Your <span className="grad-text">Profile</span>
              </h1>

              <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 36 }}>
                Matching your resume with {jobData.jobTitle || "your target role"}...
              </p>

              <div className="glass" style={{ padding: 32 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}>
                  <span>{steps[stepIdx]}</span>
                  <span>{progress}%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%` }} />
                </div>
              </div>
            </>
          ) : (
            <>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(16,185,129,0.1)",
                border: "1px solid rgba(16,185,129,0.25)",
                borderRadius: 100,
                padding: "6px 16px",
                fontSize: 11,
                fontWeight: 700,
                color: "#6ee7b7",
                marginBottom: 28
              }}>
                ✓ Analysis Complete
              </div>

              <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
                Skill Gap <span className="grad-text">Analysis</span>
              </h1>

              <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
                {summary}
              </p>

              {/* ✅ SCORE */}
              <div className="glass" style={{ padding: 24, marginBottom: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span>Resume Match Score</span>
                  <span style={{ fontWeight: 900 }}>{analysis.match_score}%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${analysis.match_score}%` }} />
                </div>
              </div>

              {/* ✅ MATCHED */}
              <div className="glass" style={{ padding: 24, marginBottom: 16 }}>
                <div>Matched Skills ({analysis.matched_skills.length})</div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {analysis.matched_skills.map((s) => (
                    <span key={s} className="tag-matched">✓ {s}</span>
                  ))}
                </div>
              </div>

              {/* ✅ MISSING */}
              <div className="glass" style={{ padding: 24, marginBottom: 24 }}>
                <div>Missing Skills ({analysis.missing_skills.length})</div>

                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {analysis.missing_skills.map((s) => (
                    <span key={s} className="tag-missing">✗ {s}</span>
                  ))}
                </div>
              </div>

              <button
                className="btn-glow"
                style={{ width: "100%" }}
                onClick={() => navigate("/test")}
              >
                Take Mock Interview →
              </button>
            </>
          )}

        </div>
      </div>
    </div>
  );
}