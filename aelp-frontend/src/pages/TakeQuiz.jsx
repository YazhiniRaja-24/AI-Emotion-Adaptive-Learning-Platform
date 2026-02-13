
import { useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TakeQuiz() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { topic, level } = state;

  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [time, setTime] = useState(60);

  useEffect(() => {
    fetch(
      `http://localhost:5000/api/quiz/${topic}/${level}`
    )
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch(() => alert("Failed to load questions"));
  }, [topic, level]);

  useEffect(() => {
    if (time === 0) submitQuiz();
    const timer = setInterval(() => setTime((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [time]);

  const submitQuiz = () => {
    let score = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctAnswer) score++;
    });

    navigate("/result", {
      state: { score, total: questions.length, topic, level },
    });
  };

  return (
    <div style={{ padding: "40px" }}>
      <h2>{topic} ({level})</h2>
      <p>⏱ Time Left: {time}s</p>

      {questions.map((q, i) => (
        <div key={i}>
          <p>{q.question}</p>

          {q.options.map((opt, idx) => (
            <label key={idx}>
              <input
                type="radio"
                name={`q${i}`}
                onChange={() =>
                  setAnswers({ ...answers, [i]: idx })
                }
              />
              {opt}
            </label>
          ))}
        </div>
      ))}

      <button onClick={submitQuiz}>Submit Quiz</button>
    </div>
  );
}

