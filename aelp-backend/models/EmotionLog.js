import mongoose from "mongoose";

const emotionSchema = new mongoose.Schema({
  userId: String,
  emotion: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("EmotionLog", emotionSchema);
