// import { useEffect, useState } from "react";
// import { useNavigate, useLocation } from "react-router-dom";
// import "../styles/learningHub.css";

// export default function LearningHub() {
//   const navigate = useNavigate();
//   const location = useLocation();

//   /* ---------------- CATEGORY LIST ---------------- */
//   const categories = ["OOPS", "DBMS", "DSA", "OS"];
//   const difficulties = ["Easy", "Medium", "Hard"];

//   /* ---------------- ADAPTIVE STATE ---------------- */
//   const [category, setCategory] = useState(
//     location.state?.category || "OOPS"
//   );

//   const [difficulty, setDifficulty] = useState(
//     location.state?.difficulty || "Easy"
//   );

//   const [topics, setTopics] = useState([]);
//   const [selectedTopic, setSelectedTopic] = useState(null);

//   /* ---------------- FETCH TOPICS ---------------- */
//   useEffect(() => {
//     fetch(`http://localhost:5000/api/learning/${category}/${difficulty}`)
//       .then((res) => res.json())
//       .then((data) => {
//         setTopics(data?.topics || []);
//         setSelectedTopic(data?.topics?.[0] || null);
//       })
//       .catch(() => setTopics([]));
//   }, [category, difficulty]);

//   /* ---------------- UI ---------------- */
//   return (
//     <div className="hub-wrapper">
//       <div className="hub-grid">

//         {/* LEFT SIDEBAR */}
//         <div className="hub-left">
//           <h2>Learning Structure</h2>

//           {categories.map((cat) => (
//             <div key={cat} className="category-group">

//               <div
//                 className={`category-title ${
//                   category === cat ? "active-cat" : ""
//                 }`}
//                 onClick={() => setCategory(cat)}
//               >
//                 {cat}
//               </div>

//               {category === cat &&
//                 difficulties.map((level) => (
//                   <div
//                     key={level}
//                     className={`difficulty-item ${
//                       difficulty === level ? "active-diff" : ""
//                     }`}
//                     onClick={() => setDifficulty(level)}
//                   >
//                     {level}
//                   </div>
//                 ))}
//             </div>
//           ))}
//         </div>

//         {/* CENTER TOPIC LIST */}
//         <div className="hub-center">
//           <h2>Topics</h2>

//           {topics.map((topic, index) => (
//             <div
//               key={index}
//               className={`topic-card ${
//                 selectedTopic?.title === topic.title
//                   ? "active-topic"
//                   : ""
//               }`}
//               onClick={() => setSelectedTopic(topic)}
//             >
//               {topic.title}
//             </div>
//           ))}
//         </div>

//         {/* RIGHT CONTENT */}
//        <div className="hub-right">
//   {selectedTopic ? (
//     <div className="learning-card">
//       <h2>{selectedTopic.title}</h2>

//       <iframe
//         src={selectedTopic.video}
//         title="Topic Video"
//         allowFullScreen
//       />

//       <p className="topic-description">
//         {selectedTopic.description}
//       </p>

//       <button
//         className="quiz-btn"
//         onClick={() =>
//           navigate("/quiz", {
//             state: { category, difficulty }
//           })
//         }
//       >
//         Take Quiz 🚀
//       </button>
//     </div>
//   ) : (
//     <p>Select a topic to start learning</p>
//   )}
// </div>


//       </div>
//     </div>
//   );
// }

import { useEffect, useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/learningHub.css";

export default function LearningHub() {
  const navigate = useNavigate();
  const location = useLocation();

  /* ---------------- CATEGORY LIST ---------------- */
  const categories = ["OOPS", "DBMS", "DSA", "OS"];
  const difficulties = ["Easy", "Medium", "Hard"];

  /* ---------------- ADAPTIVE STATE ---------------- */
  const [category, setCategory] = useState(
    location.state?.category || "OOPS"
  );

  const [difficulty, setDifficulty] = useState(
    location.state?.difficulty || "Easy"
  );

  const [topics, setTopics] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState(null);

  /* ---------------- AI CHAT ---------------- */
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi 👋 I am your AI Tutor. Ask me any doubt about this topic." }
  ]);
  const [question, setQuestion] = useState("");
  const chatEndRef = useRef(null);

  /* ---------------- FETCH TOPICS ---------------- */
  useEffect(() => {
    fetch(`http://localhost:5000/api/learning/${category}/${difficulty}`)
      .then((res) => res.json())
      .then((data) => {
        setTopics(data?.topics || []);
        setSelectedTopic(data?.topics?.[0] || null);
      })
      .catch(() => setTopics([]));
  }, [category, difficulty]);

  /* ---------------- AUTO SCROLL CHAT ---------------- */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  /* ---------------- ASK AI ---------------- */
  const askAI = async () => {
    if (!question.trim()) return;

    const userMsg = { role: "user", text: question };
    setMessages((prev) => [...prev, userMsg]);
    setQuestion("");

    try {
      const res = await fetch("http://localhost:5000/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          question,
          category,
          topic: selectedTopic?.title
        })
      });

      const data = await res.json();

      const aiMsg = { role: "ai", text: data.answer };
      setMessages((prev) => [...prev, aiMsg]);

    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "AI server not running 😅" }
      ]);
    }
  };

  /* ---------------- UI ---------------- */
  return (
    <div className="hub-wrapper">
      <div className="hub-grid">

        {/* LEFT SIDEBAR */}
        <div className="hub-left">
          <h2>Learning Structure</h2>

          {categories.map((cat) => (
            <div key={cat} className="category-group">

              <div
                className={`category-title ${
                  category === cat ? "active-cat" : ""
                }`}
                onClick={() => setCategory(cat)}
              >
                {cat}
              </div>

              {category === cat &&
                difficulties.map((level) => (
                  <div
                    key={level}
                    className={`difficulty-item ${
                      difficulty === level ? "active-diff" : ""
                    }`}
                    onClick={() => setDifficulty(level)}
                  >
                    {level}
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* CENTER TOPIC LIST */}
        <div className="hub-center">
          <h2>Topics</h2>

          {topics.map((topic, index) => (
            <div
              key={index}
              className={`topic-card ${
                selectedTopic?.title === topic.title
                  ? "active-topic"
                  : ""
              }`}
              onClick={() => setSelectedTopic(topic)}
            >
              {topic.title}
            </div>
          ))}
        </div>

        {/* RIGHT CONTENT */}
        <div className="hub-right">
          {selectedTopic ? (
            <div className="learning-card">

              <h2>{selectedTopic.title}</h2>

              <iframe
                src={selectedTopic.video}
                title="Topic Video"
                allowFullScreen
              />

              <p className="topic-description">
                {selectedTopic.description}
              </p>

              <button
                className="quiz-btn"
                onClick={() =>
                  navigate("/quiz", {
                    state: { category, difficulty }
                  })
                }
              >
                Take Quiz 🚀
              </button>

              {/* ---------------- AI CHAT ---------------- */}
              <div className="ai-chat">

                <h3>🤖 Ask AI Tutor</h3>

                <div className="chat-box">
                  {messages.map((msg, i) => (
                    <div
                      key={i}
                      className={
                        msg.role === "user"
                          ? "chat user"
                          : "chat ai"
                      }
                    >
                      {msg.text}
                    </div>
                  ))}
                  <div ref={chatEndRef}></div>
                </div>

                <div className="chat-input">
                  <input
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    placeholder="Ask your doubt..."
                    onKeyDown={(e) => e.key === "Enter" && askAI()}
                  />
                  <button onClick={askAI}>Send</button>
                </div>

              </div>
            </div>
          ) : (
            <p>Select a topic to start learning</p>
          )}
        </div>

      </div>
    </div>
  );
}
