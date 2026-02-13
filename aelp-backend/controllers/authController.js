// import User from "../models/User.js";

// export const registerUser = async (req, res) => {
//   const { fullName, email, password } = req.body;
//   const exists = await User.findOne({ email });
//   if (exists) return res.status(400).json({ message: "User exists" });

//   await new User({ fullName, email, password }).save();
//   res.json({ message: "Registered successfully" });
// };

// export const loginUser = async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email, password });
//   if (!user) return res.status(401).json({ message: "Invalid credentials" });

//   res.json({
//     userId: user._id,
//     fullName: user.fullName
//   });
// };

import User from "../models/User.js";

// REGISTER
export const register = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const user = new User({ fullName, email, password });
    await user.save();

    res.json({ message: "Registered successfully" });
  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
};

// LOGIN
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (!user)
      return res.status(400).json({ message: "Invalid credentials" });

    res.json({
      userId: user._id,
      fullName: user.fullName
    });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};
