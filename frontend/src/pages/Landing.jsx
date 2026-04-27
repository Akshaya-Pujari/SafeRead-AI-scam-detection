import { useNavigate } from "react-router-dom";

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: "100vh", background: "#F5F2EE", fontFamily: "'Georgia', serif" }}>

      {/* Nav */}
      <nav style={{
        background: "#1a1a1a", padding: "0 2.5rem",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: "56px"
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

      {/* Hero */}
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "5rem 1.5rem 3rem" }}>
        <div style={{
          display: "inline-block", background: "#ede9e3", color: "#7c3aed",
          fontSize: "0.75rem", fontWeight: "700", letterSpacing: "0.15em",
          padding: "6px 16px", borderRadius: "999px", marginBottom: "1.5rem"
        }}>
          AI DIGITAL SAFETY ASSISTANT
        </div>

        <h1 style={{
          fontSize: "clamp(2.8rem, 7vw, 5rem)", fontWeight: "900",
          color: "#1a1a1a", lineHeight: 1.05, marginBottom: "1.5rem"
        }}>
          Don't get<br />
          <span style={{ color: "#7c3aed" }}>tricked.</span>
        </h1>

        <p style={{
          fontSize: "1.15rem", color: "#555", lineHeight: 1.75,
          maxWidth: "520px", marginBottom: "2.5rem"
        }}>
          SafeRead analyzes suspicious texts, emails, and letters — and explains
          exactly what's wrong, in plain language anyone can understand.
        </p>

        <button
          onClick={() => navigate("/analyze")}
          style={{
            padding: "16px 40px", background: "#1a1a1a", color: "#F5F2EE",
            border: "none", borderRadius: "12px", fontSize: "1rem",
            fontWeight: "700", cursor: "pointer", letterSpacing: "0.08em",
            fontFamily: "inherit", transition: "background 0.2s"
          }}
          onMouseEnter={e => e.target.style.background = "#7c3aed"}
          onMouseLeave={e => e.target.style.background = "#1a1a1a"}
        >
          CHECK A MESSAGE →
        </button>
      </div>

      {/* Who it's for */}
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "2rem 1.5rem" }}>
        <div style={{
          display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
          gap: "1rem"
        }}>
          {[
            { icon: "🌎", title: "Immigrants", desc: "Navigating a new country and a new language at the same time." },
            { icon: "📖", title: "ESL Users", desc: "Scammers target people who may not catch subtle English cues." },
            { icon: "👨‍👩‍👧", title: "Families", desc: "Help your parents and grandparents stay safe online." },
          ].map(({ icon, title, desc }) => (
            <div key={title} style={{
              background: "#fff", borderRadius: "14px", padding: "1.5rem",
              boxShadow: "0 2px 16px rgba(0,0,0,0.06)"
            }}>
              <div style={{ fontSize: "1.8rem", marginBottom: "0.75rem" }}>{icon}</div>
              <div style={{ fontWeight: "800", fontSize: "1rem", marginBottom: "0.5rem", color: "#1a1a1a" }}>{title}</div>
              <div style={{ fontSize: "0.88rem", color: "#666", lineHeight: 1.6 }}>{desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Stats bar */}
      <div style={{ maxWidth: "780px", margin: "2rem auto", padding: "0 1.5rem" }}>
        <div style={{
          background: "#1a1a1a", borderRadius: "14px", padding: "1.5rem 2rem",
          display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "1rem"
        }}>
          {[
            { stat: "$10B+", label: "lost to scams yearly (FTC)" },
            { stat: "2×", label: "more likely to target non-native speakers" },
            { stat: "Grade 6", label: "reading level — by design" },
          ].map(({ stat, label }) => (
            <div key={stat} style={{ textAlign: "center" }}>
              <div style={{ color: "#7c3aed", fontWeight: "900", fontSize: "1.6rem" }}>{stat}</div>
              <div style={{ color: "#aaa", fontSize: "0.78rem", marginTop: "4px" }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}