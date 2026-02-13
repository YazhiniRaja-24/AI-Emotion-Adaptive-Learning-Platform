

// // // // // // import { useNavigate } from "react-router-dom";
// // // // // // import "../styles/global.css";
// // // // // // import "../styles/home.css";

// // // // // // export default function Home() {
// // // // // //   const navigate = useNavigate();

// // // // // //   return (
// // // // // //     <div className="page-wrapper">
// // // // // //       <div className="page-container">
// // // // // //         <div className="home-card">
// // // // // //           <h1>AI Emotion Adaptive Learning Platform</h1>

// // // // // //           <p>
// // // // // //             Smart learning powered by mood & performance intelligence.
// // // // // //             Experience personalized quizzes, structured courses,
// // // // // //             and AI-powered tutoring.
// // // // // //           </p>

// // // // // //           <button onClick={() => navigate("/login")}>
// // // // // //             Start Learning 🚀
// // // // // //           </button>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // //import AppLayout from "../components/AppLayout";
// // // // // import { useNavigate } from "react-router-dom";

// // // // // export default function Home(){
// // // // //   return(
// // // // //     <div style={{
// // // // //       minHeight:"90vh",
// // // // //       display:"flex",
// // // // //       justifyContent:"center",
// // // // //       alignItems:"center"
// // // // //     }}>
// // // // //       <div className="glass" style={{padding:"60px",textAlign:"center",width:"600px"}}>
// // // // //         <h1 style={{color:"#818cf8"}}>AI Emotion Adaptive Learning Platform</h1>

// // // // //         <p style={{marginTop:"20px",opacity:.8}}>
// // // // //           Smart learning powered by mood & performance intelligence
// // // // //         </p>

// // // // //         <button className="primary-btn" style={{marginTop:"30px"}}>
// // // // //           Start Learning 🚀
// // // // //         </button>
// // // // //       </div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // import { useNavigate } from "react-router-dom";

// // // // export default function Home() {
// // // //   const navigate = useNavigate();

// // // //   return (
// // // //     <div className="page-wrapper">
// // // //       <div className="glass-card" style={{ maxWidth: "820px", textAlign: "center" }}>
// // // //         <h1 style={{ fontSize: "48px", marginBottom: "20px", color:"#818cf8" }}>
// // // //           AI Emotion Adaptive Learning Platform
// // // //         </h1>

// // // //         <p style={{ opacity: 0.85, lineHeight: "1.7", marginBottom: "35px" }}>
// // // //           Smart learning powered by mood & performance intelligence.
// // // //           Experience personalized quizzes, structured courses,
// // // //           and AI-powered tutoring.
// // // //         </p>

// // // //         <button className="primary-btn" onClick={() => navigate("/dashboard")}>
// // // //           Start Learning 🚀
// // // //         </button>
// // // //       </div>
// // // //     </div>
// // // //   );
// // // // }

// // // import { useNavigate } from "react-router-dom";

// // // export default function Home() {
// // //   const navigate = useNavigate();

// // //   return (
// // //     <div className="glass-card" style={{ maxWidth: "820px", textAlign: "center" }}>
// // //       <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "#818cf8" }}>
// // //         AI Emotion Adaptive Learning Platform
// // //       </h1>

// // //       <p style={{ opacity: 0.85, lineHeight: "1.7", marginBottom: "35px" }}>
// // //         Smart learning powered by mood & performance intelligence.
// // //         Experience personalized quizzes, structured courses,
// // //         and AI-powered tutoring.
// // //       </p>

// // //       <button className="primary-btn" onClick={() => navigate("/dashboard")}>
// // //         Start Learning 🚀
// // //       </button>
// // //     </div>
// // //   );
// // // }

// // import { useNavigate } from "react-router-dom";

// // export default function Home() {
// //   const navigate = useNavigate();

// //   return (
// //     <div className="page-wrapper">
// //       <div className="glass-card" style={{ maxWidth: "820px", textAlign: "center" }}>
// //         <h1 style={{ fontSize: "48px", marginBottom: "20px", color:"#818cf8" }}>
// //           AI Emotion Adaptive Learning Platform
// //         </h1>

// //         <p style={{ opacity: 0.85, lineHeight: "1.7", marginBottom: "35px" }}>
// //           Smart learning powered by mood & performance intelligence.
// //           Experience personalized quizzes, structured courses,
// //           and AI-powered tutoring.
// //         </p>

// //         <button className="primary-btn" onClick={() => navigate("/dashboard")}>
// //           Start Learning 🚀
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }

// import { useNavigate } from "react-router-dom";

// export default function Home() {
//   const navigate = useNavigate();

//   const handleStart = () => {
//     const user = localStorage.getItem("userId");

//     if (!user) navigate("/login");
//     else navigate("/dashboard");
//   };

//   return (
//     <div className="page-wrapper">
//       <div className="glass-card" style={{ maxWidth: "820px", textAlign: "center" }}>
//         <h1 style={{ fontSize: "48px", marginBottom: "20px", color:"#818cf8" }}>
//           AI Emotion Adaptive Learning Platform
//         </h1>

//         <p style={{ opacity: 0.85, lineHeight: "1.7", marginBottom: "35px" }}>
//           Smart learning powered by mood & performance intelligence.
//           Experience personalized quizzes, structured courses,
//           and AI-powered tutoring.
//         </p>

//         <button className="primary-btn" onClick={handleStart}>
//           Start Learning 🚀
//         </button>
//       </div>
//     </div>
//   );
// }

import { useNavigate } from "react-router-dom";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  const handleStart = () => {
    const user = localStorage.getItem("userId");
    if (!user) navigate("/login");
    else navigate("/dashboard");
  };

  return (
    <div className="home-wrapper">

      {/* HERO */}
      <div className="hero glass-card">
        <h1 className="title">
          AI Assisted Adaptive Learning Platform.
        </h1>

        <p className="subtitle">
          A smart learning environment that understands your mood,
          evaluates your performance, and automatically adjusts the
          difficulty level to improve learning efficiency.
          This system provides personalized learning based on student behaviour and performance instead of giving the same content to every learner.
          On the home page, users can understand the purpose of the platform —
it acts like a personal mentor that guides students through learning materials, quizzes, and doubt solving.
        </p>

        <button className="primary-btn start-btn" onClick={handleStart}>
          Start Exploring 🚀
        </button>
      </div>

      {/* ABOUT SECTION */}
      <div className="about-section">

        <div className="about-card">
          <h2>🎯 Purpose of the Platform</h2>
          <p>
            Traditional learning systems provide the same difficulty level
            for every student. This often leads to frustration for beginners
            and boredom for advanced learners. Our platform solves this
            problem by adapting the learning path based on the student's
            emotional state and quiz performance.
          </p>
        </div>

        <div className="about-card">
          <h2>🧠 How AI Adaptation Works</h2>
          <p>
            The system first detects the learner’s mood such as Happy,
            Confident, Stressed or Confused. Based on this emotional input,
            the platform selects an appropriate quiz difficulty. After the
            quiz, performance analytics calculate accuracy and the AI
            recommends the next learning level automatically.
          </p>
        </div>

        <div className="about-card">
          <h2>📊 Intelligent Learning Flow</h2>
          <ul>
            <li>Emotion-based difficulty selection</li>
            <li>Adaptive quiz generation</li>
            <li>Performance analysis</li>
            <li>Automatic topic recommendation</li>
            <li>Continuous skill improvement</li>
          </ul>
        </div>

        <div className="about-card">
          <h2>🚀 Why This Platform is Unique</h2>
          <p>
            Instead of forcing learners into a fixed syllabus, this platform
            personalizes education dynamically. The AI behaves like a tutor
            who understands when to challenge the student and when to help
            them revise fundamentals, improving engagement and retention.
          </p>
        </div>

      </div>

    </div>
  );
}
