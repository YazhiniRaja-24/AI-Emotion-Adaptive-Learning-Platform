export function getRecommendation(emotion) {
  if (emotion === "stressed") {
    return {
      level: "Easy",
      message: "Take a short break and revise basics."
    };
  }

  if (emotion === "confused") {
    return {
      level: "Medium",
      message: "Continue with guided examples."
    };
  }

  if (emotion === "confident") {
    return {
      level: "Hard",
      message: "Try advanced quizzes and challenges!"
    };
  }

  return {
    level: "Medium",
    message: "Start learning at a comfortable pace."
  };
}
