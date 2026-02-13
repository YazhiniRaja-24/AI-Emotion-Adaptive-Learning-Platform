import { useState, useRef, useEffect } from "react";
import "../styles/aiTutor.css";

export default function AITutor() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hi 👋 I'm your AI Tutor. Ask me anything about this topic!"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/ai/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ message: input })
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "ai", text: data.reply }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ AI not responding. Check backend." }
      ]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") sendMessage();
  };

  return (
    <div className="ai-container">
      <div className="ai-header">AI Tutor 🤖</div>

      <div className="ai-chat">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`bubble ${msg.role === "user" ? "user" : "ai"}`}
          >
            {msg.text}
          </div>
        ))}

        {loading && <div className="bubble ai">Typing...</div>}

        <div ref={chatEndRef} />
      </div>

      <div className="ai-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
          placeholder="Ask your doubt..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
