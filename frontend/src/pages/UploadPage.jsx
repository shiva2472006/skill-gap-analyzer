import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const DOMAINS = ["Software Engineering", "Data Science", "DevOps / Cloud", "Product Management", "UI/UX Design", "Cybersecurity", "Mobile Development", "Machine Learning"];
const LEVELS = ["Entry Level (0–2 yrs)", "Mid Level (2–5 yrs)", "Senior (5–10 yrs)", "Lead / Principal (10+ yrs)"];

export default function UploadPage() {
  const navigate = useNavigate();
  const fileRef = useRef();
  const [step, setStep] = useState(1); // 1 = upload, 2 = job details
  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);

  // Job details
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [level, setLevel] = useState("");
  const [domain, setDomain] = useState("");
  const [skills, setSkills] = useState("");
  const [jd, setJd] = useState("");
  const [error, setError] = useState("");

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f && f.type === "application/pdf") setFile(f);
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) setFile(f);
  };

  const handleContinue = () => {
    if (!file) { setError("Please upload your resume PDF first."); return; }
    setError("");
    setStep(2);
  };

  const handleAnalyze = async () => {
  if (!jobTitle || !level || !domain || !jd) {
    setError("Please fill in all required fields.");
    return;
  }

  setError("");

  try {
    const res = await fetch("http://127.0.0.1:5001/analyze", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        resume_text: skills,
        job_description: jd,
      }),
    });

    const data = await res.json();  // ✅ ONLY ONCE
    console.log(data);

    // Save BOTH
    localStorage.setItem("analysis", JSON.stringify(data));
    localStorage.setItem(
      "sgJob",
      JSON.stringify({
        jobTitle,
        company,
        level,
        domain,
        skills,
        jd,
        fileName: file?.name,
      })
    );

    navigate("/dashboard");

  } catch (err) {
    console.error(err);
    setError("Something went wrong. Try again.");
  }
};

  const extractedItems = [
    ["Skills & tech stack", "Work experience & years"],
    ["Education & degrees", "Projects & achievements"],
    ["Certifications held", "Tools & frameworks"],
  ];

  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", paddingTop: 60 }}>
      <div className="bg-animated"><div className="orb3" /></div>
      <div className="grid-bg" />
      <Navbar current={0} done={[]} />

      <div style={{ position: "relative", zIndex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", minHeight: "calc(100vh - 60px)", padding: "40px 24px" }}>
        <div style={{ width: "100%", maxWidth: 540 }}>

          {/* Step badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(0,212,255,0.1)", border: "1px solid rgba(0,212,255,0.25)", borderRadius: 100, padding: "6px 16px", fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--cyan)", marginBottom: 24 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--cyan)", display: "inline-block" }} />
            Step {step} of 2 — {step === 1 ? "Upload Resume" : "Job Details"}
          </div>

          {step === 1 ? (
            <>
              <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
                Upload Your <span className="grad-text">Resume</span>
              </h1>
              <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
                Drop your PDF and we'll extract skills, experience & achievements automatically.
              </p>

              {/* Drop zone */}
              <div
                className={`drop-zone ${dragging ? "dragging" : ""} ${file ? "has-file" : ""}`}
                style={{ padding: "60px 40px", textAlign: "center", marginBottom: 20 }}
                onClick={() => fileRef.current.click()}
                onDragOver={e => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={handleDrop}
              >
                <input ref={fileRef} type="file" accept=".pdf" style={{ display: "none" }} onChange={handleFileChange} />
                {file ? (
                  <>
                    <div style={{ fontSize: 40, marginBottom: 12 }}>✅</div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: "#6ee7b7" }}>{file.name}</div>
                    <div style={{ color: "var(--muted)", fontSize: 13 }}>Click to replace</div>
                  </>
                ) : (
                  <>
                    <div style={{ width: 64, height: 64, borderRadius: 16, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: 28 }}>📄</div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Drag & drop your resume here</div>
                    <div style={{ color: "var(--muted)", fontSize: 13 }}>or click to browse · PDF only</div>
                    <div style={{ display: "flex", justifyContent: "center", gap: 20, marginTop: 16, fontSize: 12, color: "var(--faint)" }}>
                      <span>✦ Max 10MB</span><span>✦ PDF only</span><span>✦ AES-256 encrypted</span>
                    </div>
                  </>
                )}
              </div>

              {/* Extracted items */}
              <div className="glass" style={{ padding: 20, marginBottom: 24 }}>
                <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.12em", color: "var(--muted)", marginBottom: 14 }}>
                  Automatically Extracted From Your Resume
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {extractedItems.flat().map(item => (
                    <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "rgba(255,255,255,0.7)" }}>
                      <span style={{ color: "var(--cyan)" }}>✦</span> {item}
                    </div>
                  ))}
                </div>
              </div>

              {error && <div style={{ color: "#fca5a5", fontSize: 13, marginBottom: 12 }}>{error}</div>}
              <button className="btn-glow" style={{ width: "100%" }} onClick={handleContinue} disabled={!file}>
                Continue → Add Job Details
              </button>
            </>
          ) : (
            <>
              <h1 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12 }}>
                Target <span className="grad-text">Job Details</span>
              </h1>
              <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 28 }}>
                Tell us about the role you're targeting for a fully personalized analysis.
              </p>

              <div className="glass" style={{ padding: 28, marginBottom: 20, display: "flex", flexDirection: "column", gap: 20 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label className="input-label">Target Job Title *</label>
                    <input className="input-field" placeholder="e.g. React Developer" value={jobTitle} onChange={e => setJobTitle(e.target.value)} />
                  </div>
                  <div>
                    <label className="input-label">Company (Optional)</label>
                    <input className="input-field" placeholder="e.g. Google" value={company} onChange={e => setCompany(e.target.value)} />
                  </div>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label className="input-label">Experience Level *</label>
                    <select className="input-field" value={level} onChange={e => setLevel(e.target.value)}>
                      <option value="">Select...</option>
                      {LEVELS.map(l => <option key={l}>{l}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="input-label">Domain *</label>
                    <select className="input-field" value={domain} onChange={e => setDomain(e.target.value)}>
                      <option value="">Select...</option>
                      {DOMAINS.map(d => <option key={d}>{d}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="input-label">Your Current Skills <span style={{ textTransform: "none", fontWeight: 400 }}>(comma-separated)</span></label>
                  <input className="input-field" placeholder="e.g. React, Node.js, Python, SQL, Git, Docker" value={skills} onChange={e => setSkills(e.target.value)} />
                </div>
                <div>
                  <label className="input-label">Job Description * <span style={{ textTransform: "none", fontWeight: 400, color: "var(--faint)" }}>— paste full JD for best results</span></label>
                  <textarea
                    className="answer-box"
                    rows={6}
                    placeholder="Paste the full job description — responsibilities, requirements, tech stack, nice-to-haves..."
                    value={jd}
                    onChange={e => setJd(e.target.value)}
                  />
                  <div style={{ fontSize: 11, color: "var(--faint)", textAlign: "right", marginTop: 4 }}>{jd.length} chars</div>
                </div>
              </div>

              {error && <div style={{ color: "#fca5a5", fontSize: 13, marginBottom: 12 }}>{error}</div>}

              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => setStep(1)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 14, padding: "14px 24px", color: "rgba(255,255,255,0.7)", fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
                  ← Back
                </button>
                <button className="btn-glow" style={{ flex: 1 }} onClick={handleAnalyze}>
                  Analyze My Profile →
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
