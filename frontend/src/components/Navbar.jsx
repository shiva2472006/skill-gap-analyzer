import { useNavigate } from "react-router-dom";

const STEPS = ["Upload", "Analysis", "Test", "Result", "Recommend", "Certifications"];

export default function Navbar({ current = 0, done = [] }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("sgUser") || "{}");

  const handleLogout = () => {
    localStorage.removeItem("sgUser");
    navigate("/");
  };

  return (
    <nav className="navbar">
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }} onClick={() => navigate("/upload")}>
        <div className="logo-mark" style={{ width: 32, height: 32, fontSize: 14 }}>S</div>
        <span style={{ fontSize: 16, fontWeight: 800 }}>SkillGap<span style={{ color: "var(--cyan)" }}>.ai</span></span>
      </div>

      {/* Steps */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {STEPS.map((step, i) => {
          const isDone = done.includes(i);
          const isActive = current === i;
          return (
            <div key={step} style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div
                className={`step-dot ${isDone ? "done" : isActive ? "active" : "idle"}`}
                style={{ fontSize: 11, cursor: isDone ? "pointer" : "default" }}
              >
                {isDone ? "✓" : i + 1}
              </div>
              <span style={{
                fontSize: 12,
                fontWeight: 600,
                color: isActive ? "var(--cyan)" : isDone ? "#6ee7b7" : "rgba(255,255,255,0.3)"
              }}>
                {step}
              </span>
              {i < STEPS.length - 1 && (
                <div style={{ width: 20, height: 1, background: isDone ? "rgba(16,185,129,0.4)" : "rgba(255,255,255,0.1)", margin: "0 4px" }} />
              )}
            </div>
          );
        })}
      </div>

      {/* User + Logout */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg, #00d4ff, #7c3aed)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13 }}>
          {(user.name || user.email || "U")[0].toUpperCase()}
        </div>
        <button
          onClick={handleLogout}
          style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "6px 16px", color: "rgba(255,255,255,0.7)", fontSize: 13, cursor: "pointer", fontFamily: "inherit" }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
