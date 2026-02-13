

import express from "express";
import { saveEmotion, getEmotionHistory } from "../controllers/emotionController.js";

const router = express.Router();
router.post("/save", saveEmotion);
router.get("/:userId", getEmotionHistory);
export default router;
