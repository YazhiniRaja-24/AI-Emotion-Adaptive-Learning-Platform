// // // // function AIRecommendation({ accuracy, message, onNext, onRevise }) {
// // // //   return (
// // // //     <div className="ai-card">
// // // //       <h2>🤖 AI Learning Recommendation</h2>

// // // //       <p>
// // // //         <strong>Accuracy:</strong> {accuracy}%
// // // //       </p>

// // // //       <p>
// // // //         <strong>Suggestion:</strong> {message}
// // // //       </p>

// // // //       <div className="ai-actions">
// // // //         <button onClick={onNext}>Start Next Level</button>
// // // //         <button onClick={onRevise}>Revise Basics</button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // // export default AIRecommendation;

// // // import "../styles/aiRecommendation.css";

// // // export default function AIRecommendation({
// // //   accuracy,
// // //   message,
// // //   onNext,
// // //   onRevise
// // // }) {
// // //   const getColor = () => {
// // //     if (accuracy >= 70) return "#22c55e";
// // //     if (accuracy >= 40) return "#f59e0b";
// // //     return "#ef4444";
// // //   };

// // //   return (
// // //     <div className="result-page">
// // //       <div className="result-card">

// // //         <h2 className="result-heading">
// // //           🤖 AI Learning Recommendation
// // //         </h2>

// // //         {/* Accuracy Section */}
// // //         <div
// // //           className="accuracy-box"
// // //           style={{ borderColor: getColor() }}
// // //         >
// // //           <div
// // //             className="accuracy-circle"
// // //             style={{ background: getColor() }}
// // //           >
// // //             {accuracy}%
// // //           </div>
// // //           <p>Your Accuracy</p>
// // //         </div>

// // //         {/* Suggestion */}
// // //         <div className="suggestion-box">
// // //           <h4>AI Suggestion</h4>
// // //           <p>{message}</p>
// // //         </div>

// // //         {/* Buttons */}
// // //         <div className="result-actions">
// // //           <button className="btn-primary" onClick={onNext}>
// // //             🚀 Start Next Level
// // //           </button>

// // //           <button className="btn-secondary" onClick={onRevise}>
// // //             🔁 Revise Basics
// // //           </button>
// // //         </div>

// // //       </div>
// // //     </div>
// // //   );
// // // }

// // import { useEffect, useRef } from "react";
// // import confetti from "canvas-confetti";
// // import "../styles/aiRecommendation.css";

// // export default function AIRecommendation({
// //   accuracy,
// //   message,
// //   onNext,
// //   onRevise,
// //   total = 10,
// //   score = 0
// // }) {
// //   const circleRef = useRef(null);

// //   const correct = score;
// //   const wrong = total - score;

// //   const getLevel = () => {
// //     if (accuracy >= 80) return "Master 🏆";
// //     if (accuracy >= 50) return "Pro 🚀";
// //     return "Beginner 🌱";
// //   };

// //   const getColor = () => {
// //     if (accuracy >= 70) return "#22c55e";
// //     if (accuracy >= 40) return "#f59e0b";
// //     return "#ef4444";
// //   };

// //   // 🎯 Animate Circle
// //   useEffect(() => {
// //     const circle = circleRef.current;
// //     const radius = circle.r.baseVal.value;
// //     const circumference = 2 * Math.PI * radius;

// //     circle.style.strokeDasharray = `${circumference}`;
// //     circle.style.strokeDashoffset = circumference;

// //     const offset =
// //       circumference - (accuracy / 100) * circumference;

// //     setTimeout(() => {
// //       circle.style.strokeDashoffset = offset;
// //     }, 300);

// //     // 🎉 Confetti
// //     if (accuracy >= 70) {
// //       confetti({
// //         particleCount: 150,
// //         spread: 90,
// //         origin: { y: 0.6 }
// //       });
// //     }
// //   }, [accuracy]);

// //   return (
// //     <div className="result-page">
// //       <div className="result-card">

// //         <h2>🤖 AI Learning Recommendation</h2>

// //         {/* LEVEL BADGE */}
// //         <div className="level-badge">
// //           {getLevel()}
// //         </div>

// //         {/* PROGRESS CIRCLE */}
// //         <div className="circle-wrapper">
// //           <svg width="160" height="160">
// //             <circle
// //               cx="80"
// //               cy="80"
// //               r="70"
// //               stroke="#1e293b"
// //               strokeWidth="12"
// //               fill="none"
// //             />
// //             <circle
// //               ref={circleRef}
// //               cx="80"
// //               cy="80"
// //               r="70"
// //               stroke={getColor()}
// //               strokeWidth="12"
// //               fill="none"
// //               strokeLinecap="round"
// //               style={{
// //                 transition: "stroke-dashoffset 1.5s ease"
// //               }}
// //             />
// //           </svg>
// //           <div className="circle-text">{accuracy}%</div>
// //         </div>

// //         {/* BREAKDOWN */}
// //         <div className="breakdown">
// //           <div className="break-card correct">
// //             <h4>Correct</h4>
// //             <p>{correct}</p>
// //           </div>

// //           <div className="break-card wrong">
// //             <h4>Wrong</h4>
// //             <p>{wrong}</p>
// //           </div>
// //         </div>

// //         {/* MESSAGE */}
// //         <div className="suggestion-box">
// //           <p>{message}</p>
// //         </div>

// //         {/* BUTTONS */}
// //         <div className="result-actions">
// //           <button className="btn-primary" onClick={onNext}>
// //             🚀 Start Next Level
// //           </button>

// //           <button className="btn-secondary" onClick={onRevise}>
// //             🔁 Revise Basics
// //           </button>
// //         </div>

// //       </div>
// //     </div>
// //   );
// // }

// import { useEffect, useRef } from "react";
// import confetti from "canvas-confetti";
// import "../styles/aiRecommendation.css";

// export default function AIRecommendation({
//   accuracy,
//   message,
//   onNext,
//   onRevise,
//   total = 10,
//   score = 0
// }) {
//   const circleRef = useRef(null);

//   const correct = score;
//   const wrong = total - score;

//   const getLevel = () => {
//     if (accuracy >= 80) return "Master 🏆";
//     if (accuracy >= 50) return "Pro 🚀";
//     return "Beginner 🌱";
//   };

//   const getColor = () => {
//     if (accuracy >= 70) return "#22c55e";
//     if (accuracy >= 40) return "#f59e0b";
//     return "#ef4444";
//   };

//   /* ===== ANIMATE CIRCLE ===== */
//   useEffect(() => {
//     const circle = circleRef.current;
//     const radius = circle.r.baseVal.value;
//     const circumference = 2 * Math.PI * radius;

//     circle.style.strokeDasharray = `${circumference}`;
//     circle.style.strokeDashoffset = circumference;

//     const offset = circumference - (accuracy / 100) * circumference;

//     setTimeout(() => {
//       circle.style.strokeDashoffset = offset;
//     }, 300);

//     if (accuracy >= 70) {
//       confetti({
//         particleCount: 150,
//         spread: 90,
//         origin: { y: 0.6 }
//       });
//     }
//   }, [accuracy]);

//   /* ===== PERFORMANCE TEXT ===== */
//   const getAnalysis = () => {
//     if (accuracy >= 80)
//       return "You have strong understanding of this topic. You are ready for more complex problems.";
//     if (accuracy >= 50)
//       return "You understand the basics but need more practice to gain confidence.";
//     return "Core concepts are not clear yet. Focus on fundamentals before moving ahead.";
//   };

//   const getRecommendation = () => {
//     if (accuracy >= 80) return "Move to higher difficulty level";
//     if (accuracy >= 50) return "Practice same level once more";
//     return "Revise Easy level topics";
//   };

//   return (
//     <div className="result-page">
//       <div className="result-card">

//         <h2>🤖 AI Learning Recommendation</h2>

//         {/* LEVEL BADGE */}
//         <div className="level-badge">{getLevel()}</div>

//         {/* CIRCLE PROGRESS */}
//         <div className="circle-wrapper">
//           <svg width="160" height="160">
//             <circle
//               cx="80"
//               cy="80"
//               r="70"
//               stroke="#1e293b"
//               strokeWidth="12"
//               fill="none"
//             />
//             <circle
//               ref={circleRef}
//               cx="80"
//               cy="80"
//               r="70"
//               stroke={getColor()}
//               strokeWidth="12"
//               fill="none"
//               strokeLinecap="round"
//               style={{ transition: "stroke-dashoffset 1.5s ease" }}
//             />
//           </svg>
//           <div className="circle-text">{accuracy}%</div>
//         </div>

//         {/* BREAKDOWN */}
//         <div className="breakdown">
//           <div className="break-card correct">
//             <h4>Correct</h4>
//             <p>{correct}</p>
//           </div>

//           <div className="break-card wrong">
//             <h4>Wrong</h4>
//             <p>{wrong}</p>
//           </div>
//         </div>

//         {/* PERFORMANCE ANALYSIS */}
//         <div className="analysis-box">
//           <h3>🧠 Performance Analysis</h3>
//           <p>{getAnalysis()}</p>
//         </div>

//         {/* NEXT STEP */}
//         <div className="next-step">
//           <h3>📚 Recommended Action</h3>
//           <p>{getRecommendation()}</p>
//         </div>

//         {/* LEARNING PROGRESS */}
//         <div className="progress-learn">
//           <h3>📈 Learning Confidence</h3>
//           <div className="progress-bar">
//             <div
//               className="progress-fill"
//               style={{ width: `${accuracy}%` }}
//             />
//           </div>
//           <span>{accuracy}% mastery</span>
//         </div>

//         {/* ACTION BUTTONS */}
//         <div className="result-actions">
//           <button className="btn-primary" onClick={onNext}>
//             🚀 Start Next Level
//           </button>

//           <button className="btn-secondary" onClick={onRevise}>
//             🔁 Revise Basics
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import confetti from "canvas-confetti";
import "../styles/aiRecommendation.css";

export default function AIRecommendation({
  accuracy,
  onNext,
  onRevise,
  total = 10,
  score = 0
}) {
  const circleRef = useRef(null);

  const correct = score;
  const wrong = total - score;

  const getLevel = () => {
    if (accuracy >= 80) return "Master 🏆";
    if (accuracy >= 50) return "Pro 🚀";
    return "Beginner 🌱";
  };

  const getColor = () => {
    if (accuracy >= 70) return "#22c55e";
    if (accuracy >= 40) return "#f59e0b";
    return "#ef4444";
  };

  const getAnalysis = () => {
    if (accuracy >= 80)
      return "You have strong understanding of this topic. You are ready for more complex problems.";
    if (accuracy >= 50)
      return "You understand the basics but need more practice to gain confidence.";
    return "Core concepts are not clear yet. Focus on fundamentals before moving ahead.";
  };

  const getRecommendation = () => {
    if (accuracy >= 80) return "Move to higher difficulty level";
    if (accuracy >= 50) return "Practice same level once more";
    return "Revise Easy level topics";
  };

  useEffect(() => {
    if (!circleRef.current) return;

    const circle = circleRef.current;
    const radius = circle.r.baseVal.value;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = `${circumference}`;
    circle.style.strokeDashoffset = circumference;

    const offset = circumference - (accuracy / 100) * circumference;

    setTimeout(() => {
      circle.style.strokeDashoffset = offset;
    }, 300);

    if (accuracy >= 70) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.65 }
      });
    }
  }, [accuracy]);

  return (
    <div className="result-page">
      <div className="result-card">

        <h2>🤖 AI Learning Recommendation</h2>

        <div className="level-badge">{getLevel()}</div>

        <div className="circle-wrapper">
          <svg width="160" height="160">
            <circle cx="80" cy="80" r="70" stroke="#1e293b" strokeWidth="12" fill="none" />
            <circle
              ref={circleRef}
              cx="80"
              cy="80"
              r="70"
              stroke={getColor()}
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              style={{ transition: "stroke-dashoffset 1.5s ease" }}
            />
          </svg>
          <div className="circle-text">{accuracy}%</div>
        </div>

        <div className="breakdown">
          <div className="break-card correct">
            <h4>Correct</h4>
            <p>{correct}</p>
          </div>

          <div className="break-card wrong">
            <h4>Wrong</h4>
            <p>{wrong}</p>
          </div>
        </div>

        <div className="analysis-box">
          <h3>🧠 Performance Analysis</h3>
          <p>{getAnalysis()}</p>
        </div>

        <div className="next-step">
          <h3>📚 Recommended Action</h3>
          <p>{getRecommendation()}</p>
        </div>

        <div className="progress-learn">
          <h3>📈 Learning Confidence</h3>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${accuracy}%` }} />
          </div>
          <span>{accuracy}% mastery</span>
        </div>

        <div className="result-actions">
          <button className="btn-primary" onClick={onNext}>
            🚀 Start Next Level
          </button>

          <button className="btn-secondary" onClick={onRevise}>
            🔁 Revise Basics
          </button>
        </div>

      </div>
    </div>
  );
}
