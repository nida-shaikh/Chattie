import { Router } from "express";
import { updateProfile, updateSettings, getAllUsers } from "../controllers/user.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = Router();

// Profile update route
router.patch("/profile", protectRoute, updateProfile);

// Settings update route
router.patch("/settings", protectRoute, updateSettings);

// ✅ NEW: Ye route protected hai, sirf login user hi sab users dekh sakta hai
router.get("/", protectRoute, getAllUsers);

export default router;