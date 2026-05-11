import { User } from "../models/User.model.js";

// ✅ UPDATE PROFILE (Name, About, Avatar)
export const updateProfile = async (req, res) => {
  try {
    const { name, about, avatar } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, about, avatar },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "Profile updated successfully!",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ UPDATE SETTINGS (Theme, Notifications)
export const updateSettings = async (req, res) => {
  try {
    const { theme, notifications } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { theme, notifications },
      { new: true, runValidators: true }
    ).select("-password");

    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      message: "Settings updated!",
      data: user,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ NEW: Get all users except the logged-in user (Sidebar ke liye)
export const getAllUsers = async (req, res) => {
  try {
    // Sab users lo, par jo login hai usko chhod kar ($ne = Not Equal)
    const users = await User.find({ _id: { $ne: req.user.id } }).select("-password");
    
    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};