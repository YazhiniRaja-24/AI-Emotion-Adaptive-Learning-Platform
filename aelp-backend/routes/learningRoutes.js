// import express from "express";
// import Learning from "../models/Learning.js";

// const router = express.Router();

// router.get("/:category/:difficulty", async (req, res) => {
//   try {
//     const data = await Learning.findOne({
//       category: req.params.category,
//       difficulty: req.params.difficulty
//     });

//     if (!data) {
//       return res.status(404).json({ message: "No content found" });
//     }

//     res.json(data);
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// export default router;

import express from "express";
import Learning from "../models/Learning.js";

const router = express.Router();

// GET learning content
router.get("/:category/:difficulty", async (req, res) => {
  try {
    const data = await Learning.findOne({
      category: req.params.category,
      difficulty: req.params.difficulty
    });

    if (!data) {
      return res.status(404).json({ message: "No content found" });
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
