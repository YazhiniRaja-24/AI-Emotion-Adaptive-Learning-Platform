// // // // // // // import { useState } from "react";
// // // // // // // import QuizCategory from "../components/QuizCategory";
// // // // // // // import Timer from "../components/Timer";
// // // // // // // import AIRecommendation from "../components/AIRecommendation";
// // // // // // // import {
// // // // // // //   fetchQuizQuestions,
// // // // // // //   submitQuizResult
// // // // // // // } from "../services/quizApi";

// // // // // // // function Quiz() {
// // // // // // //   const [questions, setQuestions] = useState([]);
// // // // // // //   const [current, setCurrent] = useState(0);
// // // // // // //   const [score, setScore] = useState(0);
// // // // // // //   const [meta, setMeta] = useState(null);
// // // // // // //   const [aiResult, setAiResult] = useState(null);
// // // // // // //   const [loading, setLoading] = useState(false);

// // // // // // //   // START QUIZ
// // // // // // //   const startQuiz = async (category, difficulty) => {
// // // // // // //     setLoading(true);
// // // // // // //     setQuestions([]);
// // // // // // //     setCurrent(0);
// // // // // // //     setScore(0);
// // // // // // //     setAiResult(null);
// // // // // // //     setMeta({ category, difficulty });

// // // // // // //     const data = await fetchQuizQuestions(category, difficulty);

// // // // // // //     setQuestions(data || []);
// // // // // // //     setLoading(false);
// // // // // // //   };

// // // // // // //   // HANDLE ANSWER
// // // // // // //   const handleAnswer = (index) => {
// // // // // // //     if (index === questions[current].correctAnswer) {
// // // // // // //       setScore((prev) => prev + 1);
// // // // // // //     }
// // // // // // //     next();
// // // // // // //   };

// // // // // // //   const next = () => {
// // // // // // //     if (current + 1 < questions.length) {
// // // // // // //       setCurrent((prev) => prev + 1);
// // // // // // //     } else {
// // // // // // //       finishQuiz();
// // // // // // //     }
// // // // // // //   };

// // // // // // //   // FINISH QUIZ
// // // // // // //   const finishQuiz = async () => {
// // // // // // //     const res = await submitQuizResult({
// // // // // // //       userId: "demo-user",
// // // // // // //       category: meta.category,
// // // // // // //       difficulty: meta.difficulty,
// // // // // // //       score,
// // // // // // //       total: questions.length
// // // // // // //     });

// // // // // // //     setAiResult(res);
// // // // // // //     setQuestions([]);
// // // // // // //     setCurrent(0);
// // // // // // //     setScore(0);
// // // // // // //   };

// // // // // // //   // AI RECOMMENDATION SCREEN
// // // // // // //   if (aiResult) {
// // // // // // //     return (
// // // // // // //       <AIRecommendation
// // // // // // //         accuracy={aiResult.accuracy}
// // // // // // //         message={aiResult.recommendation}
// // // // // // //         onNext={() =>
// // // // // // //           startQuiz(
// // // // // // //             meta.category,
// // // // // // //             meta.difficulty === "Easy"
// // // // // // //               ? "Medium"
// // // // // // //               : meta.difficulty === "Medium"
// // // // // // //               ? "Hard"
// // // // // // //               : "Hard"
// // // // // // //           )
// // // // // // //         }
// // // // // // //         onRevise={() => startQuiz(meta.category, "Easy")}
// // // // // // //       />
// // // // // // //     );
// // // // // // //   }

// // // // // // //   // CATEGORY SELECTION
// // // // // // //   if (questions.length === 0 && !loading) {
// // // // // // //     return <QuizCategory onStart={startQuiz} />;
// // // // // // //   }

// // // // // // //   // LOADING STATE
// // // // // // //   if (loading) {
// // // // // // //     return <h2 style={{ textAlign: "center" }}>Loading questions...</h2>;
// // // // // // //   }

// // // // // // //   const q = questions[current];

// // // // // // //   return (
// // // // // // //     <div className="quiz-page" style={{ padding: "40px" }}>
// // // // // // //       <Timer seconds={90} onTimeUp={finishQuiz} />

// // // // // // //       <h2>{q.question}</h2>

// // // // // // //       {q.options.map((opt, i) => (
// // // // // // //         <button
// // // // // // //           key={i}
// // // // // // //           onClick={() => handleAnswer(i)}
// // // // // // //           style={{
// // // // // // //             display: "block",
// // // // // // //             margin: "10px 0",
// // // // // // //             padding: "10px",
// // // // // // //             width: "100%"
// // // // // // //           }}
// // // // // // //         >
// // // // // // //           {opt}
// // // // // // //         </button>
// // // // // // //       ))}

// // // // // // //       <p>
// // // // // // //         Question {current + 1} / {questions.length}
// // // // // // //       </p>
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default Quiz;

// // // // // // import { useState } from "react";
// // // // // // import QuizCategory from "../components/QuizCategory";
// // // // // // import Timer from "../components/Timer";
// // // // // // import AIRecommendation from "../components/AIRecommendation";
// // // // // // import {
// // // // // //   fetchQuizQuestions,
// // // // // //   submitQuizResult
// // // // // // } from "../services/quizApi";

// // // // // // function Quiz() {
// // // // // //   const [questions, setQuestions] = useState([]);
// // // // // //   const [current, setCurrent] = useState(0);
// // // // // //   const [score, setScore] = useState(0);
// // // // // //   const [meta, setMeta] = useState(null);
// // // // // //   const [aiResult, setAiResult] = useState(null);
// // // // // //   const [loading, setLoading] = useState(false);
// // // // // //   const [selected, setSelected] = useState(null);

// // // // // //   // START QUIZ
// // // // // //   const startQuiz = async (category, difficulty) => {
// // // // // //     try {
// // // // // //       setLoading(true);
// // // // // //       setQuestions([]);
// // // // // //       setCurrent(0);
// // // // // //       setScore(0);
// // // // // //       setAiResult(null);
// // // // // //       setSelected(null);
// // // // // //       setMeta({ category, difficulty });

// // // // // //       const data = await fetchQuizQuestions(category, difficulty);

// // // // // //       if (!data || data.length === 0) {
// // // // // //         alert("No questions found for this category/difficulty");
// // // // // //         setLoading(false);
// // // // // //         return;
// // // // // //       }

// // // // // //       setQuestions(data);
// // // // // //       setLoading(false);
// // // // // //     } catch (err) {
// // // // // //       console.error(err);
// // // // // //       alert("Failed to load questions");
// // // // // //       setLoading(false);
// // // // // //     }
// // // // // //   };

// // // // // //   // HANDLE ANSWER
// // // // // //   const handleAnswer = (index) => {
// // // // // //     setSelected(index);

// // // // // //     if (index === questions[current]?.correctAnswer) {
// // // // // //       setScore((prev) => prev + 1);
// // // // // //     }

// // // // // //     setTimeout(() => {
// // // // // //       next();
// // // // // //     }, 500);
// // // // // //   };

// // // // // //   const next = () => {
// // // // // //     if (current + 1 < questions.length) {
// // // // // //       setCurrent((prev) => prev + 1);
// // // // // //       setSelected(null);
// // // // // //     } else {
// // // // // //       finishQuiz();
// // // // // //     }
// // // // // //   };

// // // // // //   // FINISH QUIZ
// // // // // //   const finishQuiz = async () => {
// // // // // //     try {
// // // // // //       const res = await submitQuizResult({
// // // // // //         userId: localStorage.getItem("userId"),
// // // // // //         category: meta?.category,
// // // // // //         difficulty: meta?.difficulty,
// // // // // //         score,
// // // // // //         total: questions.length
// // // // // //       });

// // // // // //       setAiResult(res);
// // // // // //       setQuestions([]);
// // // // // //       setCurrent(0);
// // // // // //       setScore(0);
// // // // // //     } catch (err) {
// // // // // //       console.error(err);
// // // // // //       alert("Failed to submit quiz");
// // // // // //     }
// // // // // //   };

// // // // // //   // AI RECOMMENDATION SCREEN
// // // // // //   if (aiResult) {
// // // // // //     return (
// // // // // //       <AIRecommendation
// // // // // //         accuracy={aiResult.accuracy}
// // // // // //         message={aiResult.recommendation}
// // // // // //         onNext={() =>
// // // // // //           startQuiz(
// // // // // //             meta.category,
// // // // // //             meta.difficulty === "Easy"
// // // // // //               ? "Medium"
// // // // // //               : meta.difficulty === "Medium"
// // // // // //               ? "Hard"
// // // // // //               : "Hard"
// // // // // //           )
// // // // // //         }
// // // // // //         onRevise={() => startQuiz(meta.category, "Easy")}
// // // // // //       />
// // // // // //     );
// // // // // //   }

// // // // // //   // CATEGORY SELECTION
// // // // // //   if (!loading && questions.length === 0) {
// // // // // //     return <QuizCategory onStart={startQuiz} />;
// // // // // //   }

// // // // // //   // LOADING STATE
// // // // // //   if (loading) {
// // // // // //     return (
// // // // // //       <div style={{ textAlign: "center", marginTop: "60px" }}>
// // // // // //         <h2>Loading questions...</h2>
// // // // // //       </div>
// // // // // //     );
// // // // // //   }

// // // // // //   // EXTRA SAFETY
// // // // // //   if (!questions[current]) {
// // // // // //     return null;
// // // // // //   }

// // // // // //   const q = questions[current];

// // // // // //   return (
// // // // // //     <div className="quiz-page" style={{ padding: "40px", maxWidth: "700px", margin: "auto" }}>
// // // // // //       <Timer seconds={90} onTimeUp={finishQuiz} />

// // // // // //       <h2 style={{ marginBottom: "20px" }}>{q.question}</h2>

// // // // // //       {q.options?.map((opt, i) => (
// // // // // //         <button
// // // // // //           key={i}
// // // // // //           onClick={() => handleAnswer(i)}
// // // // // //           style={{
// // // // // //             display: "block",
// // // // // //             margin: "12px 0",
// // // // // //             padding: "14px",
// // // // // //             width: "100%",
// // // // // //             borderRadius: "10px",
// // // // // //             border: "1px solid #e5e7eb",
// // // // // //             background: selected === i ? "#6366f1" : "#f9fafb",
// // // // // //             color: selected === i ? "white" : "black",
// // // // // //             cursor: "pointer",
// // // // // //             transition: "0.3s"
// // // // // //           }}
// // // // // //         >
// // // // // //           {opt}
// // // // // //         </button>
// // // // // //       ))}

// // // // // //       <p style={{ marginTop: "20px" }}>
// // // // // //         Question {current + 1} / {questions.length}
// // // // // //       </p>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default Quiz;

// // // // // import { useState } from "react";
// // // // // import QuizCategory from "../components/QuizCategory";
// // // // // import Timer from "../components/Timer";
// // // // // import AIRecommendation from "../components/AIRecommendation";
// // // // // import {
// // // // //   fetchQuizQuestions,
// // // // //   submitQuizResult
// // // // // } from "../services/quizApi";
// // // // // import "../styles/quiz.css";

// // // // // function Quiz() {
// // // // //   const [questions, setQuestions] = useState([]);
// // // // //   const [current, setCurrent] = useState(0);
// // // // //   const [score, setScore] = useState(0);
// // // // //   const [meta, setMeta] = useState(null);
// // // // //   const [aiResult, setAiResult] = useState(null);
// // // // //   const [loading, setLoading] = useState(false);
// // // // //   const [selected, setSelected] = useState(null);

// // // // //   const startQuiz = async (category, difficulty) => {
// // // // //     try {
// // // // //       setLoading(true);
// // // // //       setMeta({ category, difficulty });
// // // // //       setQuestions([]);
// // // // //       setCurrent(0);
// // // // //       setScore(0);
// // // // //       setSelected(null);

// // // // //       const data = await fetchQuizQuestions(category, difficulty);

// // // // //       if (!data || data.length === 0) {
// // // // //         alert("No questions found");
// // // // //         setLoading(false);
// // // // //         return;
// // // // //       }

// // // // //       setQuestions(data);
// // // // //       setLoading(false);
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("Failed to load questions");
// // // // //       setLoading(false);
// // // // //     }
// // // // //   };

// // // // //   const handleAnswer = (index) => {
// // // // //     setSelected(index);

// // // // //     if (index === questions[current]?.correctAnswer) {
// // // // //       setScore((prev) => prev + 1);
// // // // //     }

// // // // //     setTimeout(() => {
// // // // //       if (current + 1 < questions.length) {
// // // // //         setCurrent((prev) => prev + 1);
// // // // //         setSelected(null);
// // // // //       } else {
// // // // //         finishQuiz();
// // // // //       }
// // // // //     }, 600);
// // // // //   };

// // // // //   const finishQuiz = async () => {
// // // // //     try {
// // // // //       const res = await submitQuizResult({
// // // // //         userId: localStorage.getItem("userId"),
// // // // //         category: meta?.category,
// // // // //         difficulty: meta?.difficulty,
// // // // //         score,
// // // // //         total: questions.length
// // // // //       });

// // // // //       setAiResult(res);
// // // // //       setQuestions([]);
// // // // //     } catch (err) {
// // // // //       console.error(err);
// // // // //       alert("Failed to submit quiz");
// // // // //     }
// // // // //   };

// // // // //   if (aiResult) {
// // // // //     return (
// // // // //       <AIRecommendation
// // // // //         accuracy={aiResult.accuracy}
// // // // //         message={aiResult.recommendation}
// // // // //         onNext={() =>
// // // // //           startQuiz(
// // // // //             meta.category,
// // // // //             meta.difficulty === "Easy"
// // // // //               ? "Medium"
// // // // //               : meta.difficulty === "Medium"
// // // // //               ? "Hard"
// // // // //               : "Hard"
// // // // //           )
// // // // //         }
// // // // //         onRevise={() => startQuiz(meta.category, "Easy")}
// // // // //       />
// // // // //     );
// // // // //   }

// // // // //   if (!loading && questions.length === 0) {
// // // // //     return <QuizCategory onStart={startQuiz} />;
// // // // //   }

// // // // //   if (loading) {
// // // // //     return (
// // // // //       <div className="quiz-center">
// // // // //         <div className="quiz-card">
// // // // //           <h2>Loading Questions...</h2>
// // // // //         </div>
// // // // //       </div>
// // // // //     );
// // // // //   }

// // // // //   const q = questions[current];

// // // // //   return (
// // // // //     <div className="quiz-center">
// // // // //       <div className="quiz-card">
// // // // //         <div className="quiz-header">
// // // // //           <h3>
// // // // //             {meta?.category} - {meta?.difficulty}
// // // // //           </h3>
// // // // //           <Timer seconds={90} onTimeUp={finishQuiz} />
// // // // //         </div>

// // // // //         <div className="quiz-progress">
// // // // //           Question {current + 1} / {questions.length}
// // // // //         </div>

// // // // //         <h2 className="quiz-question">{q.question}</h2>

// // // // //         <div className="options">
// // // // //           {q.options?.map((opt, i) => (
// // // // //             <button
// // // // //               key={i}
// // // // //               onClick={() => handleAnswer(i)}
// // // // //               className={`option-btn ${
// // // // //                 selected === i ? "selected" : ""
// // // // //               }`}
// // // // //             >
// // // // //               {opt}
// // // // //             </button>
// // // // //           ))}
// // // // //         </div>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default Quiz;

// // // // import { useState } from "react";
// // // // import QuizCategory from "../components/QuizCategory";
// // // // import Timer from "../components/Timer";
// // // // import AIRecommendation from "../components/AIRecommendation";
// // // // import {
// // // //   fetchQuizQuestions,
// // // //   submitQuizResult
// // // // } from "../services/quizApi";
// // // // import "../styles/quiz.css";

// // // // function Quiz() {
// // // //   const [questions, setQuestions] = useState([]);
// // // //   const [current, setCurrent] = useState(0);
// // // //   const [score, setScore] = useState(0);
// // // //   const [meta, setMeta] = useState(null);
// // // //   const [aiResult, setAiResult] = useState(null);
// // // //   const [loading, setLoading] = useState(false);
// // // //   const [selected, setSelected] = useState(null);

// // // //   const startQuiz = async (category, difficulty) => {
// // // //     try {
// // // //       setLoading(true);
// // // //       setQuestions([]);
// // // //       setCurrent(0);
// // // //       setScore(0);
// // // //       setSelected(null);
// // // //       setMeta({ category, difficulty });

// // // //       const data = await fetchQuizQuestions(category, difficulty);

// // // //       if (!data || data.length === 0) {
// // // //         alert("No questions found");
// // // //         setLoading(false);
// // // //         return;
// // // //       }

// // // //       setQuestions(data);
// // // //       setLoading(false);
// // // //     } catch (err) {
// // // //       console.error(err);
// // // //       alert("Failed to load quiz");
// // // //       setLoading(false);
// // // //     }
// // // //   };

// // // //   const handleAnswer = (index) => {
// // // //     setSelected(index);

// // // //     if (index === questions[current]?.correctAnswer) {
// // // //       setScore((prev) => prev + 1);
// // // //     }

// // // //     setTimeout(() => {
// // // //       if (current + 1 < questions.length) {
// // // //         setCurrent((prev) => prev + 1);
// // // //         setSelected(null);
// // // //       } else {
// // // //         finishQuiz();
// // // //       }
// // // //     }, 500);
// // // //   };

// // // //   const finishQuiz = async () => {
// // // //     try {
// // // //       const res = await submitQuizResult({
// // // //         userId: localStorage.getItem("userId"),
// // // //         category: meta?.category,
// // // //         difficulty: meta?.difficulty,
// // // //         score,
// // // //         total: questions.length
// // // //       });

// // // //       setAiResult(res);
// // // //       setQuestions([]);
// // // //       setCurrent(0);
// // // //       setScore(0);
// // // //     } catch (err) {
// // // //       console.error(err);
// // // //       alert("Failed to submit quiz");
// // // //     }
// // // //   };

// // // //   if (aiResult) {
// // // //     return (
// // // //       <AIRecommendation
// // // //         accuracy={aiResult.accuracy}
// // // //         message={aiResult.recommendation}
// // // //         onNext={() =>
// // // //           startQuiz(
// // // //             meta.category,
// // // //             meta.difficulty === "Easy"
// // // //               ? "Medium"
// // // //               : meta.difficulty === "Medium"
// // // //               ? "Hard"
// // // //               : "Hard"
// // // //           )
// // // //         }
// // // //         onRevise={() => startQuiz(meta.category, "Easy")}
// // // //       />
// // // //     );
// // // //   }

// // // //   if (!loading && questions.length === 0) {
// // // //     return <QuizCategory onStart={startQuiz} />;
// // // //   }

// // // //   if (loading) {
// // // //     return <div className="quiz-loading">Loading questions...</div>;
// // // //   }

// // // //   const q = questions[current];

// // // //   return (
// // // //     <div className="quiz-wrapper">
// // // //       <div className="quiz-card">

// // // //         <div className="quiz-header">
// // // //           <div>
// // // //             <h3>{meta?.category} • {meta?.difficulty}</h3>
// // // //             <p>Score: {score}</p>
// // // //           </div>
// // // //           <Timer seconds={90} onTimeUp={finishQuiz} />
// // // //         </div>

// // // //         <div className="progress-bar">
// // // //           <div
// // // //             className="progress-fill"
// // // //             style={{
// // // //               width: `${((current + 1) / questions.length) * 100}%`
// // // //             }}
// // // //           />
// // // //         </div>

// // // //         <h2 className="quiz-question">{q.question}</h2>

// // // //         <div className="options-container">
// // // //           {q.options.map((opt, i) => (
// // // //             <div
// // // //               key={i}
// // // //               className={`option ${
// // // //                 selected === i ? "selected" : ""
// // // //               }`}
// // // //               onClick={() => handleAnswer(i)}
// // // //             >
// // // //               <span className="option-letter">
// // // //                 {String.fromCharCode(65 + i)}
// // // //               </span>
// // // //               {opt}
// // // //             </div>
// // // //           ))}
// // // //         </div>

// // // //         <div className="question-count">
// // // //           Question {current + 1} of {questions.length}
// // // //         </div>

// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Quiz;

// // // import { useState } from "react";
// // // import QuizCategory from "../components/QuizCategory";
// // // import Timer from "../components/Timer";
// // // import AIRecommendation from "../components/AIRecommendation";
// // // import {
// // //   fetchQuizQuestions,
// // //   submitQuizResult
// // // } from "../services/quizApi";

// // // function Quiz() {
// // //   const [questions, setQuestions] = useState([]);
// // //   const [current, setCurrent] = useState(0);
// // //   const [score, setScore] = useState(0);
// // //   const [meta, setMeta] = useState(null);
// // //   const [aiResult, setAiResult] = useState(null);
// // //   const [loading, setLoading] = useState(false);

// // //   const [setupMode, setSetupMode] = useState(false);
// // //   const [questionCount, setQuestionCount] = useState(5);

// // //   // STEP 1 → After category selection
// // //   const handleCategorySelect = (category, difficulty) => {
// // //     setMeta({ category, difficulty });
// // //     setSetupMode(true); // Show setup screen
// // //   };

// // //   // STEP 2 → After question count selection
// // //   const startQuiz = async () => {
// // //     try {
// // //       setLoading(true);
// // //       setQuestions([]);
// // //       setCurrent(0);
// // //       setScore(0);
// // //       setAiResult(null);

// // //       const data = await fetchQuizQuestions(
// // //         meta.category,
// // //         meta.difficulty
// // //       );

// // //       if (!data || data.length === 0) {
// // //         alert("No questions found");
// // //         setLoading(false);
// // //         return;
// // //       }

// // //       setQuestions(data.slice(0, questionCount)); // limit questions
// // //       setSetupMode(false);
// // //       setLoading(false);
// // //     } catch (err) {
// // //       alert("Failed to load questions");
// // //       setLoading(false);
// // //     }
// // //   };

// // //   const handleAnswer = (index) => {
// // //     if (index === questions[current]?.correctAnswer) {
// // //       setScore((prev) => prev + 1);
// // //     }

// // //     if (current + 1 < questions.length) {
// // //       setCurrent((prev) => prev + 1);
// // //     } else {
// // //       finishQuiz();
// // //     }
// // //   };

// // //   const finishQuiz = async () => {
// // //     const res = await submitQuizResult({
// // //       userId: localStorage.getItem("userId"),
// // //       category: meta.category,
// // //       difficulty: meta.difficulty,
// // //       score,
// // //       total: questions.length
// // //     });

// // //     setAiResult(res);
// // //     setQuestions([]);
// // //   };

// // //   // RESULT SCREEN
// // //   if (aiResult) {
// // //     return (
// // //       <AIRecommendation
// // //         accuracy={aiResult.accuracy}
// // //         message={aiResult.recommendation}
// // //         onNext={() => handleCategorySelect(meta.category, meta.difficulty)}
// // //         onRevise={() => handleCategorySelect(meta.category, "Easy")}
// // //       />
// // //     );
// // //   }

// // //   // SETUP SCREEN (NEW)
// // //   if (setupMode) {
// // //     return (
// // //       <div style={setupStyle.wrapper}>
// // //         <div style={setupStyle.card}>
// // //           <h2>🎯 Customize Your Quiz</h2>
// // //           <p>
// // //             Category: <strong>{meta.category}</strong>
// // //           </p>
// // //           <p>
// // //             Difficulty: <strong>{meta.difficulty}</strong>
// // //           </p>

// // //           <h3>How many questions?</h3>

// // //           <input
// // //             type="range"
// // //             min="5"
// // //             max="20"
// // //             step="5"
// // //             value={questionCount}
// // //             onChange={(e) => setQuestionCount(e.target.value)}
// // //           />

// // //           <p>{questionCount} Questions</p>

// // //           <button onClick={startQuiz} style={setupStyle.button}>
// // //             🚀 Start Quiz
// // //           </button>
// // //         </div>
// // //       </div>
// // //     );
// // //   }

// // //   // CATEGORY SELECTION PAGE
// // //   if (!loading && questions.length === 0) {
// // //     return <QuizCategory onStart={handleCategorySelect} />;
// // //   }

// // //   if (loading) {
// // //     return (
// // //       <div style={{ textAlign: "center", marginTop: "60px" }}>
// // //         <h2>Loading questions...</h2>
// // //       </div>
// // //     );
// // //   }

// // //   const q = questions[current];

// // //   return (
// // //     <div style={quizStyle.wrapper}>
// // //       <div style={quizStyle.card}>
// // //         <Timer seconds={90} onTimeUp={finishQuiz} />

// // //         <h2>{q.question}</h2>

// // //         {q.options.map((opt, i) => (
// // //           <button
// // //             key={i}
// // //             onClick={() => handleAnswer(i)}
// // //             style={quizStyle.option}
// // //           >
// // //             {opt}
// // //           </button>
// // //         ))}

// // //         <p>
// // //           Question {current + 1} / {questions.length}
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // const setupStyle = {
// // //   wrapper: {
// // //     display: "flex",
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //     minHeight: "80vh"
// // //   },
// // //   card: {
// // //     background: "rgba(255,255,255,0.05)",
// // //     padding: "40px",
// // //     borderRadius: "20px",
// // //     textAlign: "center",
// // //     width: "500px"
// // //   },
// // //   button: {
// // //     marginTop: "20px",
// // //     padding: "10px 30px",
// // //     borderRadius: "30px",
// // //     border: "none",
// // //     background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
// // //     color: "white",
// // //     cursor: "pointer"
// // //   }
// // // };

// // // const quizStyle = {
// // //   wrapper: {
// // //     display: "flex",
// // //     justifyContent: "center",
// // //     marginTop: "60px"
// // //   },
// // //   card: {
// // //     background: "rgba(255,255,255,0.05)",
// // //     padding: "40px",
// // //     borderRadius: "20px",
// // //     width: "600px"
// // //   },
// // //   option: {
// // //     width: "100%",
// // //     padding: "12px",
// // //     margin: "10px 0",
// // //     borderRadius: "12px",
// // //     border: "none",
// // //     cursor: "pointer"
// // //   }
// // // };

// // // export default Quiz;

// // import { useState } from "react";
// // import QuizCategory from "../components/QuizCategory";
// // import Timer from "../components/Timer";
// // import AIRecommendation from "../components/AIRecommendation";
// // import {
// //   fetchQuizQuestions,
// //   submitQuizResult
// // } from "../services/quizApi";

// // function Quiz() {
// //   const [questions, setQuestions] = useState([]);
// //   const [current, setCurrent] = useState(0);
// //   const [score, setScore] = useState(0);
// //   const [meta, setMeta] = useState(null);
// //   const [aiResult, setAiResult] = useState(null);
// //   const [loading, setLoading] = useState(false);

// //   const [setupMode, setSetupMode] = useState(false);
// //   const [questionCount, setQuestionCount] = useState(5);
// //   const [selected, setSelected] = useState(null);

// //   // STEP 1 → Category Selected
// //   const handleCategorySelect = (category, difficulty) => {
// //     setMeta({ category, difficulty });
// //     setSetupMode(true);
// //   };

// //   // STEP 2 → Start Quiz After Setup
// //   const startQuiz = async () => {
// //     try {
// //       setLoading(true);
// //       setQuestions([]);
// //       setCurrent(0);
// //       setScore(0);
// //       setAiResult(null);
// //       setSelected(null);

// //       const data = await fetchQuizQuestions(
// //         meta.category,
// //         meta.difficulty
// //       );

// //       if (!data || data.length === 0) {
// //         alert("No questions found");
// //         setLoading(false);
// //         return;
// //       }

// //       setQuestions(data.slice(0, Number(questionCount)));
// //       setSetupMode(false);
// //       setLoading(false);
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to load questions");
// //       setLoading(false);
// //     }
// //   };

// //   // Answer Selection
// //   const handleAnswer = (index) => {
// //     setSelected(index);

// //     if (index === questions[current]?.correctAnswer) {
// //       setScore((prev) => prev + 1);
// //     }

// //     setTimeout(() => {
// //       if (current + 1 < questions.length) {
// //         setCurrent((prev) => prev + 1);
// //         setSelected(null);
// //       } else {
// //         finishQuiz();
// //       }
// //     }, 500);
// //   };

// //   // Finish Quiz
// //   const finishQuiz = async () => {
// //     try {
// //       const res = await submitQuizResult({
// //         userId: localStorage.getItem("userId"),
// //         category: meta.category,
// //         difficulty: meta.difficulty,
// //         score,
// //         total: questions.length
// //       });

// //       setAiResult(res);
// //       setQuestions([]);
// //     } catch (err) {
// //       console.error(err);
// //       alert("Failed to submit quiz");
// //     }
// //   };

// //   /* ================= RESULT SCREEN ================= */

// //   if (aiResult) {
// //     return (
// //       <AIRecommendation
// //         accuracy={aiResult.accuracy}
// //         message={aiResult.recommendation}
// //         score={score}
// //         total={questions.length}
// //         onNext={() =>
// //           handleCategorySelect(meta.category, meta.difficulty)
// //         }
// //         onRevise={() =>
// //           handleCategorySelect(meta.category, "Easy")
// //         }
// //       />
// //     );
// //   }

// //   /* ================= SETUP SCREEN ================= */

// //   if (setupMode) {
// //     return (
// //       <div style={styles.centerWrapper}>
// //         <div style={styles.setupCard}>
// //           <h2>🎯 Customize Your Quiz</h2>

// //           <p>
// //             <strong>Category:</strong> {meta.category}
// //           </p>
// //           <p>
// //             <strong>Difficulty:</strong> {meta.difficulty}
// //           </p>

// //           <h3>Select Number of Questions</h3>

// //           <input
// //             type="range"
// //             min="5"
// //             max="20"
// //             step="5"
// //             value={questionCount}
// //             onChange={(e) =>
// //               setQuestionCount(Number(e.target.value))
// //             }
// //             style={{ width: "100%" }}
// //           />

// //           <p style={{ fontSize: "20px", fontWeight: "bold" }}>
// //             {questionCount} Questions
// //           </p>

// //           <button
// //             onClick={startQuiz}
// //             style={styles.primaryButton}
// //           >
// //             🚀 Start Quiz
// //           </button>
// //         </div>
// //       </div>
// //     );
// //   }

// //   /* ================= CATEGORY PAGE ================= */

// //   if (!loading && questions.length === 0) {
// //     return <QuizCategory onStart={handleCategorySelect} />;
// //   }

// //   /* ================= LOADING ================= */

// //   if (loading) {
// //     return (
// //       <div style={styles.centerWrapper}>
// //         <h2>Loading questions...</h2>
// //       </div>
// //     );
// //   }

// //   const q = questions[current];
// //   if (!q) return null;

// //   /* ================= QUESTION PAGE ================= */

// //   return (
// //     <div style={styles.centerWrapper}>
// //       <div style={styles.quizCard}>
// //         <Timer seconds={90} onTimeUp={finishQuiz} />

// //         <h2 style={{ marginBottom: "25px" }}>
// //           {q.question}
// //         </h2>

// //         {q.options.map((opt, i) => (
// //           <button
// //             key={i}
// //             onClick={() => handleAnswer(i)}
// //             style={{
// //               ...styles.option,
// //               background:
// //                 selected === i
// //                   ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
// //                   : "rgba(255,255,255,0.08)",
// //               color: selected === i ? "white" : "white"
// //             }}
// //           >
// //             {opt}
// //           </button>
// //         ))}

// //         <p style={{ marginTop: "20px" }}>
// //           Question {current + 1} / {questions.length}
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// // /* ================= STYLES ================= */

// // const styles = {
// //   centerWrapper: {
// //     minHeight: "85vh",
// //     display: "flex",
// //     justifyContent: "center",
// //     alignItems: "center"
// //   },

// //   setupCard: {
// //     width: "500px",
// //     padding: "40px",
// //     borderRadius: "25px",
// //     background: "rgba(255,255,255,0.05)",
// //     backdropFilter: "blur(20px)",
// //     textAlign: "center",
// //     boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
// //     color: "white"
// //   },

// //   quizCard: {
// //     width: "650px",
// //     padding: "40px",
// //     borderRadius: "25px",
// //     background: "rgba(255,255,255,0.05)",
// //     backdropFilter: "blur(20px)",
// //     boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
// //     color: "white"
// //   },

// //   option: {
// //     width: "100%",
// //     padding: "15px",
// //     margin: "12px 0",
// //     borderRadius: "14px",
// //     border: "none",
// //     cursor: "pointer",
// //     transition: "0.3s",
// //     fontSize: "15px"
// //   },

// //   primaryButton: {
// //     marginTop: "25px",
// //     padding: "12px 30px",
// //     borderRadius: "30px",
// //     border: "none",
// //     background: "linear-gradient(135deg,#6366f1,#8b5cf6)",
// //     color: "white",
// //     fontWeight: "600",
// //     cursor: "pointer"
// //   }
// // };

// // export default Quiz;

// import { useState, useEffect, useRef } from "react";
// import QuizCategory from "../components/QuizCategory";
// import Timer from "../components/Timer";
// import AIRecommendation from "../components/AIRecommendation";
// //import AppLayout from "../components/AppLayout";

// import {
//   fetchQuizQuestions,
//   submitQuizResult
// } from "../services/quizApi";

// function Quiz() {
//   const [questions, setQuestions] = useState([]);
//   const [current, setCurrent] = useState(0);
//   const [score, setScore] = useState(0);
//   const [meta, setMeta] = useState(null);
//   const [aiResult, setAiResult] = useState(null);
//   const [loading, setLoading] = useState(false);

//   const [setupMode, setSetupMode] = useState(false);
//   const [questionCount, setQuestionCount] = useState(5);
//   const [selected, setSelected] = useState(null);

//   const [xp, setXp] = useState(
//     Number(localStorage.getItem("xp")) || 0
//   );

//   const correctSound = useRef(null);
//   const wrongSound = useRef(null);
//   const finishSound = useRef(null);

//   const handleCategorySelect = (category, difficulty) => {
//     setMeta({ category, difficulty });
//     setSetupMode(true);
//   };

//   const startQuiz = async () => {
//     setLoading(true);
//     const data = await fetchQuizQuestions(
//       meta.category,
//       meta.difficulty
//     );

//     setQuestions(data.slice(0, questionCount));
//     setSetupMode(false);
//     setLoading(false);
//   };

//   const handleAnswer = (index) => {
//     setSelected(index);

//     const isCorrect =
//       index === questions[current]?.correctAnswer;

//     if (isCorrect) {
//       setScore((prev) => prev + 1);
//       correctSound.current.play();
//       setXp((prev) => prev + 10);
//     } else {
//       wrongSound.current.play();
//     }

//     setTimeout(() => {
//       if (current + 1 < questions.length) {
//         setCurrent((prev) => prev + 1);
//         setSelected(null);
//       } else {
//         finishQuiz();
//       }
//     }, 600);
//   };

//   const finishQuiz = async () => {
//     finishSound.current.play();

//     localStorage.setItem("xp", xp);

//     const res = await submitQuizResult({
//       userId: localStorage.getItem("userId"),
//       category: meta.category,
//       difficulty: meta.difficulty,
//       score,
//       total: questions.length
//     });

//     setAiResult(res);
//   };

//   /* ================= RESULT SCREEN ================= */
// if (aiResult) {
//   return (
//     <AIRecommendation
//       accuracy={aiResult.accuracy}
//       score={score}
//       total={questions.length}
//       xp={xp}
//       onNext={() =>
//         navigate("/learning", {
//           state: {
//             category: aiResult.nextCategory,
//             difficulty: aiResult.nextDifficulty
//           }
//         })
//       }
//       onRevise={() =>
//         navigate("/learning", {
//           state: {
//             category: aiResult.nextCategory,
//             difficulty: "Easy"
//           }
//         })
//       }
//     />
//   );
// }

//   /* ================= SETUP ================= */

//   if (setupMode) {
//     return (
//       <div style={styles.center}>
//         <div style={styles.card}>
//           <h2>🎯 Customize Your Quiz</h2>

//           <input
//             type="range"
//             min="5"
//             max="20"
//             step="5"
//             value={questionCount}
//             onChange={(e) =>
//               setQuestionCount(Number(e.target.value))
//             }
//             style={{ width: "100%" }}
//           />

//           <h3>{questionCount} Questions</h3>

//           <button
//             onClick={startQuiz}
//             style={styles.primaryBtn}
//           >
//             🚀 Start Quiz
//           </button>
//         </div>
//       </div>
//     );
//   }

//   if (!loading && questions.length === 0) {
//     return <QuizCategory onStart={handleCategorySelect} />;
//   }

//   const progress =
//     ((current + 1) / questions.length) * 100;

//   const level =
//     xp < 100
//       ? "Beginner"
//       : xp < 300
//       ? "Pro"
//       : "Master";

//   const q = questions[current];
//   if (!q) return null;

//   return (
//     <div style={styles.center}>
//       <div style={styles.quizCard}>

//         {/* 🔥 PROGRESS BAR */}
//         <div style={styles.progressContainer}>
//           <div
//             style={{
//               ...styles.progressBar,
//               width: `${progress}%`
//             }}
//           />
//         </div>

//         <div style={styles.xpBox}>
//           ⭐ XP: {xp} | 🏆 Level: {level}
//         </div>

//         <Timer seconds={90} onTimeUp={finishQuiz} />

//         <h2 style={{ marginBottom: "25px" }}>
//           {q.question}
//         </h2>

//         {q.options.map((opt, i) => (
//           <button
//             key={i}
//             onClick={() => handleAnswer(i)}
//             style={{
//               ...styles.option,
//               background:
//                 selected === i
//                   ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
//                   : "rgba(255,255,255,0.07)"
//             }}
//           >
//             {opt}
//           </button>
//         ))}

//         <p>
//           Question {current + 1} / {questions.length}
//         </p>
//       </div>

//       {/* 🔊 SOUNDS */}
//       <audio
//         ref={correctSound}
//         src="https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg"
//       />
//       <audio
//         ref={wrongSound}
//         src="https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg"
//       />
//       <audio
//         ref={finishSound}
//         src="https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg"
//       />
//     </div>
//   );
// }

// /* ================= STYLES ================= */

// const styles = {
//   center: {
//     minHeight: "85vh",
//     display: "flex",
//     justifyContent: "center",
//     alignItems: "center"
//   },

//   quizCard: {
//     width: "700px",
//     padding: "40px",
//     borderRadius: "25px",
//     background: "rgba(255,255,255,0.05)",
//     backdropFilter: "blur(20px)",
//     boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
//     color: "white"
//   },

//   progressContainer: {
//     height: "10px",
//     width: "100%",
//     background: "rgba(255,255,255,0.1)",
//     borderRadius: "10px",
//     marginBottom: "20px"
//   },

//   progressBar: {
//     height: "100%",
//     background:
//       "linear-gradient(135deg,#6366f1,#8b5cf6)",
//     borderRadius: "10px",
//     transition: "0.4s ease"
//   },

//   xpBox: {
//     marginBottom: "15px",
//     fontWeight: "bold",
//     fontSize: "14px"
//   },

//   option: {
//     width: "100%",
//     padding: "15px",
//     margin: "12px 0",
//     borderRadius: "14px",
//     border: "none",
//     cursor: "pointer",
//     transition: "0.3s ease",
//     fontSize: "15px",
//     color: "white"
//   },

//   primaryBtn: {
//     marginTop: "25px",
//     padding: "12px 30px",
//     borderRadius: "30px",
//     border: "none",
//     background:
//       "linear-gradient(135deg,#6366f1,#8b5cf6)",
//     color: "white",
//     fontWeight: "600",
//     cursor: "pointer"
//   }
// };

// export default Quiz;

import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import QuizCategory from "../components/QuizCategory";
import Timer from "../components/Timer";
import AIRecommendation from "../components/AIRecommendation";

import {
  fetchQuizQuestions,
  submitQuizResult
} from "../services/quizApi";

function Quiz() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [meta, setMeta] = useState(null);
  const [aiResult, setAiResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const [setupMode, setSetupMode] = useState(false);
  const [questionCount, setQuestionCount] = useState(5);
  const [selected, setSelected] = useState(null);

  const [xp, setXp] = useState(Number(localStorage.getItem("xp")) || 0);

  const correctSound = useRef(null);
  const wrongSound = useRef(null);
  const finishSound = useRef(null);

  const handleCategorySelect = (category, difficulty) => {
    setMeta({ category, difficulty });
    setSetupMode(true);
  };

  const startQuiz = async () => {
    setLoading(true);

    const data = await fetchQuizQuestions(
      meta.category,
      meta.difficulty,
      questionCount
    );

    setQuestions(data);
    setCurrent(0);
    setScore(0);
    setSetupMode(false);
    setLoading(false);
  };

  const handleAnswer = (index) => {
    setSelected(index);

    const isCorrect = index === questions[current]?.correctAnswer;

    if (isCorrect) {
      setScore((prev) => prev + 1);
      correctSound.current.play();
      setXp((prev) => prev + 10);
    } else {
      wrongSound.current.play();
    }

    setTimeout(() => {
      if (current + 1 < questions.length) {
        setCurrent((prev) => prev + 1);
        setSelected(null);
      } else {
        finishQuiz();
      }
    }, 600);
  };

  const finishQuiz = async () => {
    finishSound.current.play();

    localStorage.setItem("xp", xp);

    const res = await submitQuizResult({
      userId: localStorage.getItem("userId"),
      category: meta.category,
      difficulty: meta.difficulty,
      score,
      total: questions.length
    });

    setAiResult(res);
  };

  /* RESULT SCREEN */
  if (aiResult) {
    return (
      <AIRecommendation
        accuracy={aiResult.accuracy}
        score={score}
        total={questions.length}
        xp={xp}
        onNext={() =>
          navigate("/learning", {
            state: {
              category: aiResult.nextCategory,
              difficulty: aiResult.nextDifficulty
            }
          })
        }
        onRevise={() =>
          navigate("/learning", {
            state: {
              category: aiResult.nextCategory,
              difficulty: "Easy"
            }
          })
        }
      />
    );
  }

  /* SETUP */
  if (setupMode) {
    return (
      <div style={styles.center}>
        <div style={styles.quizCard}>
          <h2>🎯 Customize Your Quiz</h2>

          <input
            type="range"
            min="5"
            max="20"
            step="5"
            value={questionCount}
            onChange={(e) => setQuestionCount(Number(e.target.value))}
            style={{ width: "100%" }}
          />

          <h3>{questionCount} Questions</h3>

          <button onClick={startQuiz} style={styles.primaryBtn}>
            🚀 Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (!loading && questions.length === 0) {
    return <QuizCategory onStart={handleCategorySelect} />;
  }

  const progress = ((current + 1) / questions.length) * 100;
  const level = xp < 100 ? "Beginner" : xp < 300 ? "Pro" : "Master";
  const q = questions[current];
  if (!q) return null;

  return (
    <div style={styles.center}>
      <div style={styles.quizCard}>

        <div style={styles.progressContainer}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
        </div>

        <div style={styles.xpBox}>⭐ XP: {xp} | 🏆 Level: {level}</div>

        <Timer seconds={90} onTimeUp={finishQuiz} />

        <h2 style={{ marginBottom: "25px" }}>{q.question}</h2>

        {q.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(i)}
            style={{
              ...styles.option,
              background:
                selected === i
                  ? "linear-gradient(135deg,#6366f1,#8b5cf6)"
                  : "rgba(255,255,255,0.07)"
            }}
          >
            {opt}
          </button>
        ))}

        <p>Question {current + 1} / {questions.length}</p>
      </div>

      <audio ref={correctSound} src="https://actions.google.com/sounds/v1/cartoon/clang_and_wobble.ogg" />
      <audio ref={wrongSound} src="https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg" />
      <audio ref={finishSound} src="https://actions.google.com/sounds/v1/cartoon/concussive_hit_guitar_boing.ogg" />
    </div>
  );
}

const styles = {
  center: { minHeight: "85vh", display: "flex", justifyContent: "center", alignItems: "center" },
  quizCard: { width: "700px", padding: "40px", borderRadius: "25px", background: "rgba(255,255,255,0.05)", backdropFilter: "blur(20px)", boxShadow: "0 30px 60px rgba(0,0,0,0.5)", color: "white" },
  progressContainer: { height: "10px", width: "100%", background: "rgba(255,255,255,0.1)", borderRadius: "10px", marginBottom: "20px" },
  progressBar: { height: "100%", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: "10px", transition: "0.4s ease" },
  xpBox: { marginBottom: "15px", fontWeight: "bold", fontSize: "14px" },
  option: { width: "100%", padding: "15px", margin: "12px 0", borderRadius: "14px", border: "none", cursor: "pointer", transition: "0.3s ease", fontSize: "15px", color: "white" },
  primaryBtn: { marginTop: "25px", padding: "12px 30px", borderRadius: "30px", border: "none", background: "linear-gradient(135deg,#6366f1,#8b5cf6)", color: "white", fontWeight: "600", cursor: "pointer" }
};

export default Quiz;
