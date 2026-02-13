

import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  category: String,
  difficulty: String,
  type: {
    type: String,
    enum: ["MCQ", "CODE"],
    required: true
  },

  // MCQ fields
  question: String,
  options: [String],
  correctAnswer: Number,

  // CODING fields
  problemStatement: String,
  starterCode: String,
  expectedOutput: String
});

export default mongoose.model("Question", questionSchema);
