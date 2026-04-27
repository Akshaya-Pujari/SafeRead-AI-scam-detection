import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#F5F2EE", fontFamily: "'Georgia', serif", display: "flex", flexDirection: "column" }}>

      {/* Nav */}
      <nav style={{
        background: "#1a1a1a", padding: "0 2.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "56px"
      }}>
        <span onClick={() => navigate("/")} style={{ color: "#F5F2EE", fontWeight: "900", fontSize: "1.2rem", letterSpacing: "0.05em", cursor: "pointer" }}>
          SAFE<span style={{ color: "#7c3aed" }}>READ</span>
        </span>
      </nav>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "2rem" }}>
        <div style={{
          background: "#fff", borderRadius: "20px", padding: "2.5rem",
          boxShadow: "0 2px 32px rgba(0,0,0,0.09)", width: "100%", maxWidth: "400px"
        }}>
          <h1 style={{ fontSize: "1.8rem", fontWeight: "900", color: "#1a1a1a", marginBottom: "0.5rem" }}>
            Sign in
          </h1>
          <p style={{ color: "#888", fontSize: "0.9rem", marginBottom: "2rem" }}>
            Save your scan history and access SafeRead across devices.
          </p>

          <div style={{ marginBottom: "1rem" }}>
            <label style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "#999", display: "block", marginBottom: "6px" }}>
              EMAIL
            </label>
            <input
              type="email"
              placeholder="you@email.com"
              style={{
                width: "100%", padding: "12px", border: "1.5px solid #e5e0d8",
                borderRadius: "10px", fontSize: "0.95rem", fontFamily: "inherit",
                background: "#FDFBF8", boxSizing: "border-box", outline: "none"
              }}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ fontSize: "0.75rem", letterSpacing: "0.1em", color: "#999", display: "block", marginBottom: "6px" }}>
              PASSWORD
            </label>
            <input
              type="password"
              placeholder="••••••••"
              style={{
                width: "100%", padding: "12px", border: "1.5px solid #e5e0d8",
                borderRadius: "10px", fontSize: "0.95rem", fontFamily: "inherit",
                background: "#FDFBF8", boxSizing: "border-box", outline: "none"
              }}
            />
          </div>

          <button
            onClick={() => navigate("/analyze")}
            style={{
              width: "100%", padding: "14px", background: "#1a1a1a",
              color: "#F5F2EE", border: "none", borderRadius: "10px",
              fontSize: "0.9rem", fontWeight: "700", cursor: "pointer",
              letterSpacing: "0.1em", fontFamily: "inherit"
            }}
            onMouseEnter={e => e.target.style.background = "#7c3aed"}
            onMouseLeave={e => e.target.style.background = "#1a1a1a"}
          >
            SIGN IN →
          </button>

          <p style={{ textAlign: "center", marginTop: "1.25rem", fontSize: "0.85rem", color: "#aaa" }}>
            Don't have an account?{" "}
            <span style={{ color: "#7c3aed", cursor: "pointer", fontWeight: "600" }}>Sign up</span>
          </p>
        </div>
      </div>
    </div>
  );
}