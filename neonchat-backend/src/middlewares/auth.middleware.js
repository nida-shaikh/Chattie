import jwt from "jsonwebtoken";
import { User } from "../models/User.model.js";

export const protectRoute = async (req, res, next) => {
  try {
    // 1. Token check karo (Header se ya Cookie se)
    const token = req.headers.authorization?.split(" ")[1]; // Format: "Bearer <token>"

    if (!token) {
      return res.status(401).json({ success: false, message: "Not authorized, no token!" });
    }

    // 2. Token verify karo
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3. User dhundho aur req.user mein daal do
    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res.status(401).json({ success: false, message: "User not found!" });
    }

    req.user = user; // ✅ Ab is request ko kaun bhej raha hai, ye pata chal gaya!
    next(); // Aage badho
    
  } catch (error) {
    return res.status(401).json({ success: false, message: "Invalid token!" });
  }
};