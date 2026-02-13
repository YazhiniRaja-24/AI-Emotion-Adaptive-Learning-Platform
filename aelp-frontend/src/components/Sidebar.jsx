import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div style={{
      width: "220px",
      height: "100vh",
      background: "#111827",
      color: "white",
      padding: "20px",
      position: "fixed"
    }}>
      <h2>🧠 AELP</h2>
      <p style={{ color: "#9ca3af" }}>Emotion Adaptive Learning</p>

      <nav style={{ marginTop: "40px" }}>
        <p><Link to="/dashboard" style={{ color: "white" }}>Dashboard</Link></p>
        <p><Link to="/quiz" style={{ color: "white" }}>Quiz</Link></p>
        <p><Link to="/login" style={{ color: "white" }}>Login</Link></p>
        <p><Link to="/register" style={{ color: "white" }}>Register</Link></p>
      </nav>
    </div>
  );
}
