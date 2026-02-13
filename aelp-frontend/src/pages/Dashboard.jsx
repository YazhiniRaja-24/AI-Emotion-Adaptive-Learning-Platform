// import { useNavigate } from "react-router-dom";
// import { useState } from "react";
// import "../styles/dashboard.css";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [emotion, setEmotion] = useState(null);
//   const [open, setOpen] = useState(false);

//   const emotions = [
//     { label: "Happy", icon: "😊", difficulty: "Medium" },
//     { label: "Confident", icon: "💪", difficulty: "Hard" },
//     { label: "Stressed", icon: "😓", difficulty: "Easy" },
//     { label: "Confused", icon: "😕", difficulty: "Easy" }
//   ];

//   const analyzeEmotion = () => {
//     if (!emotion) {
//       alert("Please select your emotion");
//       return;
//     }

//     navigate("/quiz", {
//       state: { difficulty: emotion.difficulty }
//     });
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="glass-card dashboard-card">

//         <h1>Welcome Back 👋</h1>
//         <p className="sub">Your learning experience will adapt based on your mood.</p>

//         <h3>How are you feeling today?</h3>

//         {/* CUSTOM DROPDOWN */}
//         <div className="emotion-dropdown">

//           <div
//             className="emotion-selected"
//             onClick={() => setOpen(!open)}
//           >
//             {emotion ? (
//               <span>{emotion.icon} {emotion.label}</span>
//             ) : (
//               "Select Emotion"
//             )}
//           </div>

//           {open && (
//             <div className="emotion-menu">
//               {emotions.map((e) => (
//                 <div
//                   key={e.label}
//                   className="emotion-item"
//                   onClick={() => {
//                     setEmotion(e);
//                     setOpen(false);
//                   }}
//                 >
//                   {e.icon} {e.label}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <button className="primary-btn start-btn" onClick={analyzeEmotion}>
//           Start Adaptive Quiz 🚀
//         </button>

//       </div>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "../styles/dashboard.css";

export default function Dashboard() {
  const navigate = useNavigate();
  const [emotion, setEmotion] = useState(null);
  const [open, setOpen] = useState(false);

  const emotions = [
    { label: "Happy", icon: "😊", difficulty: "Medium", desc: "Balanced learning challenge" },
    { label: "Confident", icon: "💪", difficulty: "Hard", desc: "Higher difficulty problems" },
    { label: "Stressed", icon: "😓", difficulty: "Easy", desc: "Gentle learning mode" },
    { label: "Confused", icon: "😕", difficulty: "Easy", desc: "Concept revision focus" }
  ];

  const analyzeEmotion = () => {
    if (!emotion) {
      alert("Please select your emotion");
      return;
    }

    navigate("/quiz", {
      state: { difficulty: emotion.difficulty }
    });
  };

  return (
    <div className="dashboard-wrapper">

      {/* INTRO SECTION */}
      <div className="dashboard-info glass-card">
        <h1>Adaptive Learning Engine</h1>
        <p>
          This system personalizes your learning path by understanding your
          emotional readiness. Based on your mood, the platform decides whether
          to challenge you with advanced problems or help you strengthen basics.
        </p>

        <div className="info-grid">
          <div className="info-box">
            <h3>😊 Happy</h3>
            <p>You are comfortable → Medium level questions</p>
          </div>

          <div className="info-box">
            <h3>💪 Confident</h3>
            <p>You are ready → Hard level problems</p>
          </div>

          <div className="info-box">
            <h3>😓 Stressed</h3>
            <p>Reduce pressure → Easy practice</p>
          </div>

          <div className="info-box">
            <h3>😕 Confused</h3>
            <p>Focus on concepts → Revision mode</p>
          </div>
        </div>
      </div>

      {/* SELECT EMOTION */}
      <div className="glass-card emotion-card">

        <h2>How are you feeling right now?</h2>

        <div className="emotion-dropdown">

          <div
            className="emotion-selected"
            onClick={() => setOpen(!open)}
          >
            {emotion ? (
              <span>{emotion.icon} {emotion.label}</span>
            ) : (
              "Select Emotion"
            )}
          </div>

          {open && (
            <div className="emotion-menu">
              {emotions.map((e) => (
                <div
                  key={e.label}
                  className="emotion-item"
                  onClick={() => {
                    setEmotion(e);
                    setOpen(false);
                  }}
                >
                  <strong>{e.icon} {e.label}</strong>
                  <small>{e.desc}</small>
                </div>
              ))}
            </div>
          )}
        </div>

        <button className="primary-btn start-btn" onClick={analyzeEmotion}>
          Start Adaptive Quiz 🚀
        </button>

      </div>

    </div>
  );
}
