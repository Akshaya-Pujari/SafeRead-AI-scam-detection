import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const TACTIC_INFO = {
  FEAR: { label: "Fear", color: "#c0392b" },
  FALSE_URGENCY: { label: "False Urgency", color: "#e67e22" },
  AUTHORITY_IMPERSONATION: { label: "Authority Impersonation", color: "#8e44ad" },
  REWARD_BAIT: { label: "Reward Bait", color: "#27ae60" },
  NONE: { label: "No Tactics", color: "#7f8c8d" },
};

const RISK_CONFIG = {
  DANGEROUS: { text: "#e74c3c", bar: "#e74c3c", label: "⚠ Dangerous" },
  SUSPICIOUS: { text: "#f39c12", bar: "#f39c12", label: "⚡ Suspicious" },
  SAFE: { text: "#2ecc71", bar: "#2ecc71", label: "✓ Safe" },
};

export default function Analyze({ addScan }) {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const resultsRef = useRef(null);

  async function handleAnalyze() {
    if (!message.trim()) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const response = await fetch("http://localhost:8000/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      const data = await response.json();
      setResult(data);
      addScan(message, data);
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    } catch (err) {
      setError("Could not connect to the server. Make sure the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  const risk = result ? RISK_CONFIG[result.risk_level] : null;

  return (
    <div style={{ minHeight: "100vh", background: "#F5F2EE", fontFamily: "'Georgia', serif" }}>

      {/* Nav */}
      <nav style={{
        background: "#1a1a1a", padding: "0 2.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "56px", position: "sticky", top: 0, zIndex: 100
      }}>
        <span style={{ color: "#F5F2EE", fontWeight: "900", fontSize: "1.2rem", letterSpacing: "0.05em" }}>
          SAFE<span style={{ color: "#7c3aed" }}>READ</span>
        </span>
        <div style={{ display: "flex", gap: "2rem" }}>
           {[["Analyze", "/analyze"], ["History", "/history"], ["About", "/"]].map(([label, path]) => (
  <span key={label} onClick={() => navigate(path)}
    style={{ color: "#aaa", fontSize: "0.8rem", cursor: "pointer", letterSpacing: "0.1em" }}>
    {label.toUpperCase()}
  </span>
))}
        </div>
    </nav>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 1.5rem" }}>

        {/* Header — centered */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1 style={{
            fontSize: "clamp(2.2rem, 5vw, 3.4rem)", fontWeight: "900",
            color: "#1a1a1a", lineHeight: 1.1, marginBottom: "1rem"
          }}>
            Is this message<br />
            <span style={{ color: "#7c3aed" }}>safe to trust?</span>
          </h1>
          <p style={{
            color: "#555", fontSize: "1.1rem", lineHeight: 1.7,
            maxWidth: "520px", margin: "0 auto"
          }}>
            Paste any suspicious text, email, or letter below. SafeRead will
            analyze it and explain what it found — in plain language.
          </p>
        </div>

        {/* Source Badges */}
        <div style={{
          display: "flex", justifyContent: "center",
          gap: "0.6rem", marginBottom: "1.25rem"
        }}>
          {[
            { icon: "📱", label: "Text Message" },
            { icon: "📧", label: "Email" },
            { icon: "📄", label: "Letter" },
          ].map(({ icon, label }) => (
            <span key={label} style={{
              background: "#ede9e3", color: "#666",
              fontSize: "0.78rem", padding: "5px 14px",
              borderRadius: "999px", letterSpacing: "0.03em"
            }}>
              {icon} {label}
            </span>
          ))}
        </div>

        {/* Input Card */}
        <div style={{
          background: "#fff", borderRadius: "16px", padding: "1.5rem",
          boxShadow: "0 2px 24px rgba(0,0,0,0.07)", marginBottom: "1.5rem"
        }}>
          <textarea
            style={{
              width: "100%", height: "160px", border: "1.5px solid #e5e0d8",
              borderRadius: "10px", padding: "1rem", fontSize: "0.95rem",
              color: "#1a1a1a", resize: "none", outline: "none",
              fontFamily: "inherit", background: "#FDFBF8",
              boxSizing: "border-box", lineHeight: 1.6
            }}
            placeholder="Paste a suspicious message here..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onFocus={e => e.target.style.borderColor = "#7c3aed"}
            onBlur={e => e.target.style.borderColor = "#e5e0d8"}
          />
          <button
            onClick={handleAnalyze}
            disabled={loading || !message.trim()}
            style={{
              marginTop: "1rem", width: "100%", padding: "14px",
              background: loading || !message.trim() ? "#ccc" : "#1a1a1a",
              color: "#F5F2EE", border: "none", borderRadius: "10px",
              fontSize: "0.9rem", fontWeight: "700",
              cursor: loading || !message.trim() ? "not-allowed" : "pointer",
              letterSpacing: "0.1em", transition: "background 0.2s"
            }}
            onMouseEnter={e => { if (!loading && message.trim()) e.target.style.background = "#7c3aed"; }}
            onMouseLeave={e => { if (!loading && message.trim()) e.target.style.background = "#1a1a1a"; }}
          >
            {loading ? "ANALYZING..." : "ANALYZE MESSAGE →"}
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{
            background: "#fff", borderRadius: "16px", padding: "1.5rem 2rem",
            boxShadow: "0 2px 24px rgba(0,0,0,0.07)", textAlign: "center"
          }}>
            <div style={{ fontSize: "0.8rem", color: "#999", letterSpacing: "0.12em", marginBottom: "1rem" }}>
              RUNNING 3-LAYER ANALYSIS...
            </div>
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
              {["Layer 1: Heuristic Scan", "Layer 2: Tone Analysis", "Layer 3: Explanation"].map(l => (
                <span key={l} style={{
                  fontSize: "0.7rem", background: "#F5F2EE", color: "#666",
                  padding: "4px 12px", borderRadius: "999px"
                }}>{l}</span>
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div style={{
            background: "#fff0f0", border: "1px solid #fcc",
            borderRadius: "12px", padding: "1rem 1.25rem",
            color: "#c0392b", fontSize: "0.9rem"
          }}>
            {error}
          </div>
        )}

        {/* Results */}
        {result && risk && (
          <div ref={resultsRef} style={{
            background: "#fff", borderRadius: "16px",
            boxShadow: "0 2px 24px rgba(0,0,0,0.07)", overflow: "hidden"
          }}>
            {/* Score Header */}
            <div style={{ background: "#1a1a1a", padding: "1.5rem 2rem" }}>
              <div style={{
                display: "flex", alignItems: "center",
                justifyContent: "space-between", marginBottom: "1rem"
              }}>
                <span style={{ color: risk.text, fontWeight: "900", fontSize: "1.1rem", letterSpacing: "0.04em" }}>
                  {risk.label}
                </span>
                <span style={{ color: "#fff", fontWeight: "900", fontSize: "2.2rem" }}>
                  {result.risk_score}
                  <span style={{ color: "#555", fontSize: "1rem" }}>/100</span>
                </span>
              </div>
              <div style={{ background: "#333", borderRadius: "999px", height: "6px" }}>
                <div style={{
                  width: `${result.risk_score}%`, height: "6px",
                  background: risk.bar, borderRadius: "999px"
                }} />
              </div>
            </div>

            <div style={{ padding: "1.5rem 2rem" }}>
              {/* Tactic Tags */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.12em", color: "#999", marginBottom: "0.6rem" }}>
                  TACTICS DETECTED
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {result.tactics_found.map(tactic => {
                    const info = TACTIC_INFO[tactic] || { label: tactic, color: "#666" };
                    return (
                      <span key={tactic} style={{
                        background: info.color + "15", color: info.color,
                        border: `1px solid ${info.color}40`,
                        padding: "5px 14px", borderRadius: "999px",
                        fontSize: "0.78rem", fontWeight: "600", fontFamily: "monospace"
                      }}>
                        {info.label}
                      </span>
                    );
                  })}
                </div>
              </div>

              {/* Explanation */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ fontSize: "0.7rem", letterSpacing: "0.12em", color: "#999", marginBottom: "0.6rem" }}>
                  WHAT THIS MEANS
                </div>
                <p style={{ color: "#1a1a1a", lineHeight: 1.75, fontSize: "1rem", margin: 0 }}>
                  {result.explanation}
                </p>
              </div>

              {/* Action */}
              <div style={{
                background: "#F5F2EE", borderLeft: "3px solid #7c3aed",
                borderRadius: "0 10px 10px 0", padding: "1rem 1.25rem"
              }}>
                <div style={{
                  fontSize: "0.7rem", letterSpacing: "0.12em",
                  color: "#7c3aed", marginBottom: "0.4rem", fontWeight: "700"
                }}>
                  WHAT SHOULD I DO?
                </div>
                <p style={{ color: "#1a1a1a", fontWeight: "600", lineHeight: 1.6, margin: 0 }}>
                  {result.recommended_action}
                </p>
              </div>

              {/* Analyze another */}
              <button
                onClick={() => { setResult(null); setMessage(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}
                style={{
                  marginTop: "1.25rem", width: "100%", padding: "12px",
                  background: "transparent", border: "1.5px solid #ddd",
                  borderRadius: "10px", fontSize: "0.85rem", color: "#666",
                  cursor: "pointer", letterSpacing: "0.08em", fontFamily: "inherit"
                }}
              >
                ← ANALYZE ANOTHER MESSAGE
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}