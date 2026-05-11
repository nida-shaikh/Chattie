import { User } from "../models/User.model.js";
import jwt from "jsonwebtoken";

// JWT Token generate karne ka shortcut
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// =================== REGISTER ===================
export const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: "Email already registered!" });
    }

    // Create new user
    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);

    // Fetch user without password
    const createdUser = await User.findById(user._id).select("-password");

    res.status(201).json({
      success: true,
      message: "User registered successfully! 🎉",
      data: { user: createdUser, token },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// =================== LOGIN ===================
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user WITH password
    const user = await User.findOne({ email }).select("+password");
    if (!user) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    // Check password
    const isMatch = await user.isPasswordCorrect(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: "Invalid email or password" });
    }

    const token = generateToken(user._id);
    const loggedInUser = await User.findById(user._id).select("-password");

    res.status(200).json({
      success: true,
      message: "Login successful! 👋",
      data: { user: loggedInUser, token },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

