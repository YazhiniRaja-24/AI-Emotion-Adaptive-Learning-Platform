

import Emotion from "../models/Emotion.js";

export const saveEmotion = async (req, res) => {
  await new Emotion(req.body).save();
  res.json({ message: "Emotion saved" });
};

export const getEmotionHistory = async (req, res) => {
  const data = await Emotion.find({ userId: req.params.userId })
    .sort({ createdAt: -1 });
  res.json(data);
};
