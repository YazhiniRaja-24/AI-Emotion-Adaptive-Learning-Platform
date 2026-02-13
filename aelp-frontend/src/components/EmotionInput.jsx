

import { useState } from "react";

function EmotionInput({ onEmotionDetect }) {
  const [emotion, setEmotion] = useState("");

  function handleClick() {
    if (!emotion) {
      alert("Please select an emotion");
      return;
    }
    onEmotionDetect(emotion);
  }

  return (
    <div style={{ marginTop: "20px" }}>
      <select onChange={(e) => setEmotion(e.target.value)}>
        <option value="">Select Emotion</option>
        <option value="Happy">Happy</option>
        <option value="Confident">Confident</option>
        <option value="Confused">Confused</option>
        <option value="Stressed">Stressed</option>
      </select>

      <br /><br />

      <button onClick={handleClick}>
        Analyze Emotion
      </button>
    </div>
  );
}

export default EmotionInput;
