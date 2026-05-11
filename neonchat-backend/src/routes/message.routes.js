import { Router } from "express";
import { getMessages, sendMessage } from "../controllers/message.controller.js";
import { protectRoute } from "../middlewares/auth.middleware.js";

const router = Router();

// Dono routes protected hain (Login ke bina message nahi dekhoge/bhejoge)
router.get("/:otherUserId", protectRoute, getMessages);
router.post("/send", protectRoute, sendMessage);

export default router;