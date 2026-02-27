import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Feature card click handlers
  const handleFeatureClick = (feature) => {
    // For demo: clicking a feature card auto-logs in as demo user and navigates
    localStorage.setItem("sgUser", JSON.stringify({ email: "demo@skillgap.ai", name: "Demo" }));
    if (feature === "resume") navigate("/upload");
    else if (feature === "interview") navigate("/test");
    else if (feature === "gap") navigate("/result");
    else if (feature === "cert") navigate("/certification");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email || !password) { setError("Please fill in all fields."); return; }
    // Simple demo auth
    const users = JSON.parse(localStorage.getItem("sgUsers") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) { setError("Invalid credentials. Please sign up first."); return; }
    localStorage.setItem("sgUser", JSON.stringify(user));
    navigate("/upload");
  };

  const features = [
    { key: "resume", icon: "📄", title: "Resume Analysis", desc: "AI extracts & scores your skills" },
    { key: "interview", icon: "🧠", title: "Mock Interview", desc: "Personalized adaptive questions" },
    { key: "gap", icon: "📊", title: "Gap Score", desc: "Know exactly what's missing" },
    { key: "cert", icon: "🏆", title: "Cert Roadmap", desc: "Job-specific certification path" },
  ];

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "stretch", background: "var(--bg)", position: "relative" }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />

      {/* Split layout */}
      <div style={{ display: "flex", width: "100%", position: "relative", zIndex: 1 }}>

        {/* LEFT PANEL */}
        <div className="split-left" style={{ flex: "0 0 420px", display: "flex", flexDirection: "column", justifyContent: "center", padding: "48px 40px", position: "relative" }}>
          <div className="scan-line" />
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 48 }}>
            <div className="logo-mark">S</div>
            <span style={{ fontSize: 18, fontWeight: 800 }}>SkillGap<span style={{ color: "var(--cyan)" }}>.ai</span></span>
          </div>

          <h1 style={{ fontSize: 40, fontWeight: 900, lineHeight: 1.15, marginBottom: 16 }}>
            Your AI-powered<br />
            <span className="grad-text">career coach.</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 36 }}>
            Upload your resume, get a personalized skill gap analysis, take a mock interview, and receive a certification roadmap in minutes.
          </p>

          {/* Feature cards - all clickable */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {features.map(f => (
              <button
                key={f.key}
                onClick={() => handleFeatureClick(f.key)}
                className="glass glass-hover"
                style={{ padding: "18px 16px", textAlign: "left", cursor: "pointer", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, background: "rgba(255,255,255,0.04)", color: "inherit", fontFamily: "inherit" }}
              >
                <div style={{ fontSize: 24, marginBottom: 10 }}>{f.icon}</div>
                <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 4 }}>{f.title}</div>
                <div style={{ color: "var(--muted)", fontSize: 12, lineHeight: 1.5 }}>{f.desc}</div>
              </button>
            ))}
          </div>

          <div style={{ marginTop: "auto", paddingTop: 48, fontSize: 11, color: "var(--faint)", letterSpacing: "0.12em", textTransform: "uppercase" }}>
            #74 · Employment & JobTech Automation
          </div>
        </div>

        {/* RIGHT PANEL — centered login form */}
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "40px 24px" }}>
          <div style={{ width: "100%", maxWidth: 420 }}>
            {/* Logo */}
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
              <div className="logo-mark" style={{ width: 40, height: 40, borderRadius: 12 }}>S</div>
              <span style={{ fontSize: 18, fontWeight: 800 }}>SkillGap<span style={{ color: "var(--cyan)" }}>.ai</span></span>
            </div>

            <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>Welcome back</h2>
            <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>Sign in to continue your AI-powered career journey.</p>

            {error && (
              <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 12, padding: "12px 16px", color: "#fca5a5", fontSize: 13, marginBottom: 20 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
              <div>
                <label className="input-label">Email Address</label>
                <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
              </div>
              <div>
                <label className="input-label">Password</label>
                <input className="input-field" type="password" placeholder="••••••••••" value={password} onChange={e => setPassword(e.target.value)} />
                <div style={{ textAlign: "right", marginTop: 8 }}>
                  <span style={{ color: "var(--cyan)", fontSize: 13, cursor: "pointer" }}>Forgot password?</span>
                </div>
              </div>

              <button type="submit" className="btn-glow" style={{ width: "100%", marginTop: 4 }}>
                Sign In →
              </button>
            </form>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "24px 0" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
              <span style={{ color: "var(--muted)", fontSize: 13 }}>or</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.08)" }} />
            </div>

            <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 14 }}>
              No account?{" "}
              <span
                onClick={() => navigate("/signup")}
                style={{ color: "var(--cyan)", fontWeight: 700, cursor: "pointer" }}
              >
                Create one free →
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
