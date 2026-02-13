
// // // // export default function QuizCategory({ onStart }) {
// // // //   const categories = ["OOPS", "DBMS", "DSA", "OS"];
// // // //   const difficulties = ["Easy", "Medium", "Hard"];

// // // //   return (
// // // //     <div style={{ padding: "40px", textAlign: "center" }}>
// // // //       <h2>Select Category</h2>

// // // //       {categories.map((cat) => (
// // // //         <div key={cat} style={{ marginBottom: "20px" }}>
// // // //           <h3>{cat}</h3>

// // // //           {difficulties.map((level) => (
// // // //             <button
// // // //               key={level}
// // // //               style={{ margin: "5px" }}
// // // //               onClick={() => onStart(cat, level)}  // ✅ PASS BOTH
// // // //             >
// // // //               {level}
// // // //             </button>
// // // //           ))}
// // // //         </div>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // }

// // // import "../styles/quiz.css";

// // // export default function QuizCategory({ onStart }) {
// // //   const categories = ["OOPS", "DBMS", "DSA", "OS"];
// // //   const difficulties = ["Easy", "Medium", "Hard"];

// // //   return (
// // //     <div className="quiz-center">
// // //       <div className="quiz-card">
// // //         <h2 className="category-title">Select Category</h2>

// // //         {categories.map((cat) => (
// // //           <div key={cat} className="category-block">
// // //             <h3>{cat}</h3>

// // //             <div className="difficulty-row">
// // //               {difficulties.map((level) => (
// // //                 <button
// // //                   key={level}
// // //                   className="difficulty-btn"
// // //                   onClick={() => onStart(cat, level)}
// // //                 >
// // //                   {level}
// // //                 </button>
// // //               ))}
// // //             </div>
// // //           </div>
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // export default function QuizCategory({ onStart }) {
// //   const categories = ["OOPS", "DBMS", "DSA", "OS"];
// //   const difficulties = ["Easy", "Medium", "Hard"];

// //   return (
// //     <div className="quiz-wrapper">
// //       <div className="quiz-card">
// //         <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
// //           Select Category
// //         </h2>

// //         {categories.map((cat) => (
// //           <div key={cat} style={{ marginBottom: "25px" }}>
// //             <h3>{cat}</h3>
// //             <div style={{ display: "flex", gap: "10px" }}>
// //               {difficulties.map((level) => (
// //                 <button
// //                   key={level}
// //                   className="difficulty-btn"
// //                   onClick={() => onStart(cat, level)}
// //                 >
// //                   {level}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>
// //         ))}
// //       </div>
// //     </div>
// //   );
// // }

// import "../styles/quizCategory.css";

// export default function QuizCategory({ onStart }) {
//   const categories = [
//     { name: "OOPS", icon: "💻" },
//     { name: "DBMS", icon: "🗄" },
//     { name: "DSA", icon: "📊" },
//     { name: "OS", icon: "⚙" }
//   ];

//   const difficulties = ["Easy", "Medium", "Hard"];

//   return (
//     <div className="category-wrapper">
//       <h1 className="category-title">Select Your Challenge 🚀</h1>

//       <div className="category-grid">
//         {categories.map((cat) => (
//           <div key={cat.name} className="category-card">
//             <div className="category-icon">{cat.icon}</div>
//             <h2>{cat.name}</h2>

//             <div className="difficulty-group">
//               {difficulties.map((level) => (
//                 <button
//                   key={level}
//                   className="difficulty-btn"
//                   onClick={() => onStart(cat.name, level)}
//                 >
//                   {level}
//                 </button>
//               ))}
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }

import "../styles/quizCategory.css";

export default function QuizCategory({ onStart }) {
  const categories = [
    { name: "OOPS", icon: "💻" },
    { name: "DBMS", icon: "🗄️" },
    { name: "DSA", icon: "📊" },
    { name: "OS", icon: "⚙️" }
  ];

  const levels = ["Easy", "Medium", "Hard"];

  return (
    <div className="quiz-category-wrapper">
      <h1 className="quiz-title">Select Your Challenge 🚀</h1>

      <div className="quiz-grid">
        {categories.map((cat) => (
          <div className="quiz-card" key={cat.name}>
            <div className="quiz-icon">{cat.icon}</div>

            <h2>{cat.name}</h2>

            <div className="quiz-levels">
              {levels.map((lvl) => (
                <button
                  key={lvl}
                  className={`level-btn ${lvl.toLowerCase()}`}
                  onClick={() => onStart(cat.name, lvl)}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
