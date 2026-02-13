import { useLocation, useNavigate } from "react-router-dom";

export default function Result() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const accuracy = Math.round(
    (state.score / state.total) * 100
  );

  const recommend =
    accuracy < 50
      ? "Revise Basics"
      : accuracy < 80
      ? "Practice Medium Level"
      : "Try Advanced Topics";

  return (
    <div style={{ padding: "40px", textAlign: "center" }}>
      <h1>Quiz Result</h1>
      <p>Score: {state.score} / {state.total}</p>
      <p>Accuracy: {accuracy}%</p>

      <h2>🤖 AI Recommendation</h2>
      <p>{recommend}</p>

      <button onClick={() => navigate("/quiz")}>
        Take Another Quiz
      </button>
    </div>
  );
}
