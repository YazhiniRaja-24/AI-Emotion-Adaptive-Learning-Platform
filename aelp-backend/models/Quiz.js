

import mongoose from "mongoose";

const quizSchema = new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  difficulty: String,
  score: Number,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Quiz", quizSchema);
