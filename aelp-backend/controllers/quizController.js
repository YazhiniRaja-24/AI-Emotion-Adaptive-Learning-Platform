import Question from "../models/Question.js";
import QuizResult from "../models/QuizResult.js";

/**
 * GET RANDOM QUESTIONS
 */
export const getQuizQuestions = async (req, res) => {
  try {
    const { category, difficulty, limit } = req.query;

    const questions = await Question.aggregate([
      { $match: { category, difficulty } },
      { $sample: { size: Number(limit) || 5 } }
    ]);

    res.json(questions);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch questions" });
  }
};


/**
 * SUBMIT QUIZ RESULT + AI ADAPTIVE LOGIC
 */
export const submitQuiz = async (req, res) => {
  try {
    const { userId, category, difficulty, score, total } = req.body;

    const accuracy = Math.round((score / total) * 100);

    const result = new QuizResult({
      userId,
      category,
      difficulty,
      score,
      totalQuestions: total,
      accuracy
    });

    await result.save();

    /* ================= AI DECISION ENGINE ================= */

    const levels = ["Easy", "Medium", "Hard"];
    let nextDifficulty = difficulty;
    let action = "revise";

    if (accuracy >= 80) {
      action = "advance";
      const index = levels.indexOf(difficulty);
      nextDifficulty = levels[Math.min(index + 1, 2)];
    }
    else if (accuracy >= 50) {
      action = "practice";
      nextDifficulty = difficulty;
    }
    else {
      action = "revise";
      nextDifficulty = "Easy";
    }

    res.json({
      accuracy,
      action,
      nextCategory: category,
      nextDifficulty
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to submit quiz" });
  }
};

/**
 * CODE CHECK (BASIC)
 */
export const submitCodeAnswer = async (req, res) => {
  try {
    const { userCode, expectedOutput } = req.body;

    const isCorrect = userCode.includes(expectedOutput);

    res.json({
      success: true,
      result: isCorrect ? "Correct" : "Wrong"
    });
  } catch (err) {
    res.status(500).json({ message: "Code evaluation failed" });
  }
};
