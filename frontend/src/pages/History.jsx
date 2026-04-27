import { useNavigate } from "react-router-dom";

const RISK_COLORS = {
  DANGEROUS: "#e74c3c",
  SUSPICIOUS: "#f39c12",
  SAFE: "#2ecc71",
};

export default function History({ scanHistory }) {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#F5F2EE", fontFamily: "'Georgia', serif" }}>

      {/* Nav */}
      <nav style={{
        background: "#1a1a1a", padding: "0 2.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "56px", position: "sticky", top: 0, zIndex: 100
      }}>
        <span onClick={() => navigate("/")} style={{ color: "#F5F2EE", fontWeight: "900", fontSize: "1.2rem", letterSpacing: "0.05em", cursor: "pointer" }}>
          SAFE<span style={{ color: "#7c3aed" }}>READ</span>
        </span>
        <div style={{ display: "flex", gap: "2rem" }}>
          {[["Analyze", "/analyze"], ["History", "/history"], ["About", "/"]].map(([label, path]) => (
            <span key={label} onClick={() => navigate(path)}
              style={{ color: label === "History" ? "#fff" : "#aaa", fontSize: "0.8rem", cursor: "pointer", letterSpacing: "0.1em" }}>
              {label.toUpperCase()}
            </span>
          ))}
        </div>
      </nav>

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "3rem 1.5rem" }}>
        <h1 style={{ fontSize: "2rem", fontWeight: "900", color: "#1a1a1a", marginBottom: "0.5rem" }}>
          Scan History
        </h1>
        <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: "2rem" }}>
          {scanHistory.length === 0
            ? "No scans yet this session. Analyze a message to get started."
            : `${scanHistory.length} message${scanHistory.length > 1 ? "s" : ""} analyzed this session.`}
        </p>

        {scanHistory.length === 0 ? (
          <div style={{
            background: "#fff", borderRadius: "14px", padding: "3rem",
            textAlign: "center", boxShadow: "0 2px 16px rgba(0,0,0,0.06)"
          }}>
            <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>🔍</div>
            <p style={{ color: "#aaa", fontSize: "0.95rem" }}>
              Your analyzed messages will appear here.
            </p>
            <button
              onClick={() => navigate("/analyze")}
              style={{
                marginTop: "1.5rem", padding: "12px 28px",
                background: "#1a1a1a", color: "#F5F2EE", border: "none",
                borderRadius: "10px", fontSize: "0.85rem", fontWeight: "700",
                cursor: "pointer", letterSpacing: "0.1em", fontFamily: "inherit"
              }}
              onMouseEnter={e => e.target.style.background = "#7c3aed"}
              onMouseLeave={e => e.target.style.background = "#1a1a1a"}
            >
              ANALYZE A MESSAGE →
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {scanHistory.map(item => (
                <div key={item.id} style={{
                  background: "#fff", borderRadius: "14px", padding: "1.25rem 1.5rem",
                  boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
                  display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem"
                }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "0.75rem", color: "#aaa", marginBottom: "0.3rem" }}>{item.date}</div>
                    <div style={{
                      fontSize: "0.9rem", color: "#1a1a1a", lineHeight: 1.4,
                      overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap"
                    }}>
                      {item.preview}
                    </div>
                  </div>
                  <div style={{ textAlign: "right", flexShrink: 0 }}>
                    <div style={{ color: RISK_COLORS[item.risk_level], fontWeight: "800", fontSize: "1.1rem" }}>
                      {item.risk_score}
                    </div>
                    <div style={{ fontSize: "0.68rem", color: RISK_COLORS[item.risk_level], letterSpacing: "0.08em", fontWeight: "600" }}>
                      {item.risk_level}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button
              onClick={() => navigate("/analyze")}
              style={{
                marginTop: "2rem", width: "100%", padding: "14px",
                background: "#1a1a1a", color: "#F5F2EE", border: "none",
                borderRadius: "10px", fontSize: "0.9rem", fontWeight: "700",
                cursor: "pointer", letterSpacing: "0.1em", fontFamily: "inherit"
              }}
              onMouseEnter={e => e.target.style.background = "#7c3aed"}
              onMouseLeave={e => e.target.style.background = "#1a1a1a"}
            >
              + ANALYZE ANOTHER MESSAGE
            </button>
          </>
        )}
      </div>
    </div>
  );
}