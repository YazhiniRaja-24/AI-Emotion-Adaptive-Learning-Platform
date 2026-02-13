

// const API_URL = "http://localhost:5000/api/quiz";

// export const fetchQuizQuestions = async (category, difficulty) => {
//   const res = await fetch(
//     `${API_URL}/questions?category=${category}&difficulty=${difficulty}`
//   );
//   return res.json();
// };

// export const submitQuizResult = async (data) => {
//   const res = await fetch(`${API_URL}/submit`, {
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify(data)
//   });
//   return res.json();
// };

const API_URL = "http://localhost:5000/api/quiz";

export const fetchQuizQuestions = async (category, difficulty, limit) => {
  const res = await fetch(
    `${API_URL}/questions?category=${category}&difficulty=${difficulty}&limit=${limit}`
  );
  return res.json();
};

export const submitQuizResult = async (data) => {
  const res = await fetch(`${API_URL}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
};
