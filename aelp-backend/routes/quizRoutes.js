

import express from "express";
import {
  getQuizQuestions,
  submitQuiz,
  submitCodeAnswer
} from "../controllers/quizController.js";

const router = express.Router();

// Fetch MCQ + Coding questions
router.get("/questions", getQuizQuestions);

// Submit MCQ quiz result
router.post("/submit", submitQuiz);

// Submit coding question
router.post("/code/submit", submitCodeAnswer);

export default router;
