

import mongoose from "mongoose";

const quizResultSchema = new mongoose.Schema({
  userId: String,
  category: String,
  difficulty: String,
  score: Number,
  totalQuestions: Number,
  accuracy: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("QuizResult", quizResultSchema);
