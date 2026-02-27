import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

function generateQuestions(jobData, analysis) {
  const domain = jobData?.domain || "Software Engineering";
  const jobTitle = jobData?.jobTitle || "Developer";
  const missingSkills = analysis?.missingSkills || [];

  const questionBanks = {
    "Software Engineering": [
      { skill: "API Design", q: "Explain the difference between REST and GraphQL APIs." },
      { skill: "System Design", q: "How would you design a scalable URL shortener?" },
      { skill: "TypeScript", q: "What are the benefits of TypeScript over JavaScript? Give a real example." },
      { skill: "Docker", q: "Explain how Docker containers differ from virtual machines." },
      { skill: "CI/CD", q: "Describe your ideal CI/CD pipeline for a microservices app." },
      { skill: "Database", q: "When would you choose PostgreSQL vs Redis for caching?" },
    ],
    "Data Science": [
      { skill: "ML Concepts", q: "Explain the bias-variance tradeoff with a practical example." },
      { skill: "Feature Engineering", q: "How do you handle missing values in a dataset?" },
      { skill: "Statistics", q: "What is the difference between Type I and Type II errors?" },
      { skill: "Model Evaluation", q: "When would you use F1-score vs Accuracy as a metric?" },
      { skill: "Python", q: "How would you optimize a Pandas pipeline for large datasets?" },
      { skill: "A/B Testing", q: "How do you determine statistical significance in an A/B test?" },
    ],
    "DevOps / Cloud": [
      { skill: "Kubernetes", q: "Explain the difference between a Deployment and a StatefulSet in Kubernetes." },
      { skill: "Docker", q: "How do multi-stage Docker builds reduce image size?" },
      { skill: "Infrastructure", q: "What is Infrastructure as Code and why is it important?" },
      { skill: "Monitoring", q: "How would you set up alerting for a production service?" },
      { skill: "CI/CD", q: "Describe a blue-green deployment strategy and its benefits." },
      { skill: "Cloud", q: "How do you manage secrets securely in AWS/GCP?" },
    ],
  };

  const bank = questionBanks[domain] || questionBanks["Software Engineering"];
  return bank.slice(0, 6);
}

export default function TestPage() {
  const navigate = useNavigate();
  const jobData = JSON.parse(localStorage.getItem("sgJob") || "{}");
  const analysis = JSON.parse(localStorage.getItem("sgAnalysis") || "{}");
  const questions = generateQuestions(jobData, analysis);

  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(Array(questions.length).fill(""));
  const [timeLeft, setTimeLeft] = useState(120); // 2 min per question
  const [totalTime, setTotalTime] = useState(0);
  const startTime = useRef(Date.now());
  const timerRef = useRef();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) return 120; // auto-next not forced, just reset
        return t - 1;
      });
      setTotalTime(Math.floor((Date.now() - startTime.current) / 1000));
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, []);

  // Reset timer on question change
  useEffect(() => { setTimeLeft(120); }, [current]);

  const handleNext = () => {
    if (current < questions.length - 1) setCurrent(c => c + 1);
  };
  const handlePrev = () => {
    if (current > 0) setCurrent(c => c - 1);
  };

  const handleSubmit = () => {
    const elapsed = Math.floor((Date.now() - startTime.current) / 1000);
    const mins = Math.floor(elapsed / 60);
    const secs = elapsed % 60;

    // Score based on answer length and content
    const scores = answers.map(a => {
      const len = a.trim().length;
      if (len === 0) return 0;
      if (len < 50) return 30;
      if (len < 150) return 55;
      if (len < 300) return 72;
      return 85 + Math.floor(Math.random() * 10);
    });

    const avgScore = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    const analysisScore = analysis.resumeScore || 70;
    const overallScore = Math.round((avgScore + analysisScore) / 2);
    const jobReadiness = Math.round(overallScore * 1.06);

    const result = {
      testScore: Math.min(avgScore, 99),
      overallScore: Math.min(overallScore, 99),
      jobReadiness: Math.min(jobReadiness, 99),
      elapsed: `${mins}m ${secs}s`,
      answers,
      questions,
      scores,
    };
    localStorage.setItem("sgResult", JSON.stringify(result));
    navigate("/result");
  };

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
  const warning = timeLeft <= 30;
  const q = questions[current];
  const answered = answers.filter(a => a.trim().length > 0).length;

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={2} done={[0, 1]} />

      {/* Sub-header */}
      <div style={{ position: "fixed", top: 60, left: 0, right: 0, zIndex: 50, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 32px", background: "rgba(5,5,14,0.7)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <span style={{ fontSize: 13, color: "var(--muted)" }}>
          Mock Interview · <span style={{ color: "var(--cyan)", fontWeight: 700 }}>{jobData.jobTitle || "Developer"} @ {jobData.company || "23"}</span>
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div className={`timer-box ${warning ? "warning" : ""}`}>⏱ {formatTime(timeLeft)}</div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ width: 120, height: 4, background: "rgba(255,255,255,0.1)", borderRadius: 100, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(answered / questions.length) * 100}%`, background: "linear-gradient(90deg, #00d4ff, #3b82f6)", borderRadius: 100, transition: "width 0.3s" }} />
            </div>
            <span style={{ fontSize: 12, color: "var(--muted)" }}>{answered}/{questions.length}</span>
          </div>
        </div>
      </div>

      <div style={{ position: "relative", zIndex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-start", minHeight: "calc(100vh - 100px)", padding: "80px 24px 40px" }}>
        <div style={{ width: "100%", maxWidth: 560 }}>

          {/* Question header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <span className="tag-cyan">{q.skill}</span>
            <span style={{ fontSize: 13, color: "var(--muted)" }}>{current + 1} / {questions.length}</span>
          </div>

          {/* Question card */}
          <div className="question-card" style={{ marginBottom: 20 }}>
            {/* Progress bar inside card */}
            <div style={{ height: 3, background: "rgba(255,255,255,0.07)", borderRadius: 100, marginBottom: 28, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${((timeLeft) / 120) * 100}%`, background: "linear-gradient(90deg, #00d4ff, #7c3aed)", transition: "width 1s linear" }} />
            </div>

            <h2 style={{ fontSize: 20, fontWeight: 700, lineHeight: 1.5, marginBottom: 24 }}>{q.q}</h2>

            <textarea
              className="answer-box"
              rows={7}
              placeholder="Type your answer here — be detailed and use real examples..."
              value={answers[current]}
              onChange={e => {
                const newAnswers = [...answers];
                newAnswers[current] = e.target.value;
                setAnswers(newAnswers);
              }}
            />
            <div style={{ fontSize: 11, color: "var(--faint)", textAlign: "right", marginTop: 6 }}>{answers[current].length} chars</div>
          </div>

          {/* Dot navigation */}
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 20 }}>
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  width: 36, height: 36, borderRadius: "50%",
                  background: i === current ? "linear-gradient(135deg, #00d4ff, #3b82f6)" : answers[i].trim() ? "rgba(16,185,129,0.2)" : "rgba(255,255,255,0.08)",
                  border: `1px solid ${i === current ? "transparent" : answers[i].trim() ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.12)"}`,
                  color: i === current ? "#fff" : answers[i].trim() ? "#6ee7b7" : "rgba(255,255,255,0.4)",
                  fontWeight: 700, fontSize: 13, cursor: "pointer", fontFamily: "inherit",
                  boxShadow: i === current ? "0 4px 15px rgba(0,212,255,0.4)" : "none"
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* Navigation */}
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={handlePrev}
              disabled={current === 0}
              style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 20px", color: "rgba(255,255,255,0.7)", fontSize: 14, cursor: current === 0 ? "not-allowed" : "pointer", fontFamily: "inherit", fontWeight: 600, opacity: current === 0 ? 0.4 : 1 }}
            >
              ← Prev
            </button>

            {current < questions.length - 1 ? (
              <button className="btn-glow" style={{ flex: 1 }} onClick={handleNext}>
                Next →
              </button>
            ) : (
              <button
                className="btn-glow"
                style={{ flex: 1, background: "linear-gradient(135deg, #10b981, #34d399)" }}
                onClick={handleSubmit}
              >
                Submit & See Results →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
