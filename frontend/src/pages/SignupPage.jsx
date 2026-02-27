import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSignup = (e) => {
    e.preventDefault();
    if (!name || !email || !password) { setError("Please fill in all fields."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    const users = JSON.parse(localStorage.getItem("sgUsers") || "[]");
    if (users.find(u => u.email === email)) { setError("Email already registered."); return; }
    const user = { name, email, password };
    users.push(user);
    localStorage.setItem("sgUsers", JSON.stringify(users));
    localStorage.setItem("sgUser", JSON.stringify(user));
    navigate("/upload");
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", position: "relative", padding: "40px 24px" }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />

      <div style={{ width: "100%", maxWidth: 420, position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 32 }}>
          <div className="logo-mark">S</div>
          <span style={{ fontSize: 18, fontWeight: 800 }}>SkillGap<span style={{ color: "var(--cyan)" }}>.ai</span></span>
        </div>

        <h2 style={{ fontSize: 30, fontWeight: 800, marginBottom: 8 }}>Create your account</h2>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 32 }}>Start your AI-powered career journey for free.</p>

        {error && (
          <div style={{ background: "rgba(239,68,68,0.1)", border: "1px solid rgba(239,68,68,0.3)", borderRadius: 12, padding: "12px 16px", color: "#fca5a5", fontSize: 13, marginBottom: 20 }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSignup} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div>
            <label className="input-label">Full Name</label>
            <input className="input-field" type="text" placeholder="e.g. Alex Johnson" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="input-label">Email Address</label>
            <input className="input-field" type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <label className="input-label">Password</label>
            <input className="input-field" type="password" placeholder="Min. 6 characters" value={password} onChange={e => setPassword(e.target.value)} />
          </div>
          <button type="submit" className="btn-glow" style={{ width: "100%", marginTop: 4 }}>
            Create Account →
          </button>
        </form>

        <p style={{ textAlign: "center", color: "var(--muted)", fontSize: 14, marginTop: 24 }}>
          Already have an account?{" "}
          <span onClick={() => navigate("/")} style={{ color: "var(--cyan)", fontWeight: 700, cursor: "pointer" }}>
            Sign in →
          </span>
        </p>
      </div>
    </div>
  );
}
