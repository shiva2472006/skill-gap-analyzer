import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function generateRoadmap(analysis, jobData) {
  const missing = analysis?.missingSkills || ["Docker", "Kubernetes", "TypeScript", "CI/CD"];
  const domain = jobData?.domain || "Software Engineering";

  const priorityMap = { 0: "High", 1: "High", 2: "Medium", 3: "Medium", 4: "Low", 5: "Low" };
  const weeksMap = { "High": "~2w", "Medium": "~1w", "Low": "~1w" };
  const progressMap = { "High": 30, "Medium": 45, "Low": 60 };

  const courseLibrary = {
    Docker: { title: "Docker & Kubernetes for Dev", platform: "Udemy", level: "Beginner", hours: "12 hrs", color: "#3b82f6" },
    Kubernetes: { title: "Kubernetes Mastery", platform: "Udemy", level: "Intermediate", hours: "14 hrs", color: "#7c3aed" },
    TypeScript: { title: "TypeScript for React Devs", platform: "Frontend Masters", level: "Intermediate", hours: "8 hrs", color: "#00d4ff" },
    "CI/CD": { title: "CI/CD with GitHub Actions", platform: "Pluralsight", level: "Beginner", hours: "6 hrs", color: "#10b981" },
    Python: { title: "Python for Data Science", platform: "Coursera", level: "Beginner", hours: "20 hrs", color: "#f59e0b" },
    AWS: { title: "AWS Solutions Architect", platform: "A Cloud Guru", level: "Intermediate", hours: "30 hrs", color: "#ef4444" },
    GraphQL: { title: "Full Stack GraphQL", platform: "Apollo", level: "Intermediate", hours: "8 hrs", color: "#7c3aed" },
    Redis: { title: "Redis University", platform: "Redis", level: "Beginner", hours: "5 hrs", color: "#ef4444" },
    TensorFlow: { title: "Deep Learning Specialization", platform: "Coursera", level: "Advanced", hours: "40 hrs", color: "#f59e0b" },
    PostgreSQL: { title: "PostgreSQL for Developers", platform: "Udemy", level: "Intermediate", hours: "10 hrs", color: "#3b82f6" },
  };

  const roadmap = missing.slice(0, 4).map((skill, i) => ({
    skill,
    priority: priorityMap[i] || "Low",
    weeks: weeksMap[priorityMap[i] || "Low"],
    progress: progressMap[priorityMap[i] || "Low"],
    color: i === 0 ? "#ef4444" : i === 1 ? "#ef4444" : i === 2 ? "#f59e0b" : "#f59e0b",
  }));

  const courses = missing.slice(0, 4).map(skill => courseLibrary[skill] || {
    title: `Master ${skill}`,
    platform: "Udemy",
    level: "Intermediate",
    hours: "8 hrs",
    color: "#3b82f6",
  });

  const totalWeeks = roadmap.reduce((acc, r) => acc + parseInt(r.weeks.replace("~", "").replace("w", "")), 0);

  return { roadmap, courses, totalWeeks };
}

export default function RecommendationPage() {
  const navigate = useNavigate();
  const analysis = JSON.parse(localStorage.getItem("sgAnalysis") || "{}");
  const jobData = JSON.parse(localStorage.getItem("sgJob") || "{}");
  const { roadmap, courses, totalWeeks } = generateRoadmap(analysis, jobData);

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={4} done={[0, 1, 2, 3]} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", minHeight: "calc(100vh - 60px)", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 520 }}>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#c4b5fd", marginBottom: 24 }}>
            ● Personalized For You
          </div>

          <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
            Your <span className="grad-text">Learning Roadmap</span>
          </h1>
          <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
            Focus on these skills to maximize your chances of landing {jobData.jobTitle || "your target role"}.
          </p>

          {/* Roadmap */}
          <div className="glass" style={{ padding: 24, marginBottom: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
              <div className="section-heading" style={{ margin: 0 }}><span className="section-dot" style={{ background: "var(--blue)" }} />Learning Roadmap</div>
              <span style={{ fontSize: 12, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 100, padding: "4px 12px", color: "var(--muted)" }}>~{totalWeeks} weeks total</span>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {roadmap.map((item, i) => (
                <div key={item.skill} className="roadmap-item">
                  <div style={{ width: 32, height: 32, borderRadius: "50%", background: `rgba(${item.color === "#ef4444" ? "239,68,68" : item.color === "#f59e0b" ? "245,158,11" : "59,130,246"},0.15)`, border: `1px solid ${item.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 13, color: item.color, flexShrink: 0 }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ fontWeight: 700, fontSize: 14 }}>{item.skill}</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 100, background: item.priority === "High" ? "rgba(239,68,68,0.15)" : "rgba(245,158,11,0.15)", border: `1px solid ${item.priority === "High" ? "rgba(239,68,68,0.3)" : "rgba(245,158,11,0.3)"}`, color: item.priority === "High" ? "#fca5a5" : "#fcd34d" }}>
                          {item.priority}
                        </span>
                        <span style={{ fontSize: 12, color: "var(--muted)" }}>{item.weeks}</span>
                      </div>
                    </div>
                    <div className="progress-track" style={{ height: 4 }}>
                      <div style={{ height: "100%", width: `${item.progress}%`, borderRadius: 100, background: `linear-gradient(90deg, ${item.color}, ${item.color}88)` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommended Courses */}
          <div className="glass" style={{ padding: 24, marginBottom: 24 }}>
            <div className="section-heading"><span className="section-dot" style={{ background: "var(--violet)" }} />Recommended Courses</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {courses.map((course, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 16px", borderRadius: 14, background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.25s" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, background: `${course.color}22`, border: `1px solid ${course.color}44`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
                    📚
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{course.title}</div>
                    <div style={{ fontSize: 12, color: "var(--muted)" }}>{course.platform} · {course.level} · {course.hours}</div>
                  </div>
                  <button
                    style={{ background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.25)", borderRadius: 10, padding: "8px 16px", color: "var(--cyan)", fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", flexShrink: 0 }}
                    onClick={() => window.open("#", "_blank")}
                  >
                    View →
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => navigate("/result")} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 24px", color: "rgba(255,255,255,0.7)", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
              ← Back to Result
            </button>
            <button className="btn-glow" style={{ flex: 1 }} onClick={() => navigate("/certification")}>
              View Certifications →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
