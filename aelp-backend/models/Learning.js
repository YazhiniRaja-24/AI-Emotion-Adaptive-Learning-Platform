// import mongoose from "mongoose";

// const topicSchema = new mongoose.Schema({
//   title: String,
//   video: String,
//   description: String
// });

// const learningSchema = new mongoose.Schema({
//   category: String,
//   difficulty: String,
//   topics: [topicSchema]
// });

// export default mongoose.model("Learning", learningSchema);

import mongoose from "mongoose";

const topicSchema = new mongoose.Schema({
  title: String,
  video: String,
  description: String
});

const learningSchema = new mongoose.Schema({
  category: String,
  difficulty: String,
  topics: [topicSchema]
});

export default mongoose.model("Learning", learningSchema);
