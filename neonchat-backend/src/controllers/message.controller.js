import { Message } from "../models/Message.model.js";

// ✅ GET: Do users ke beech ki saari chat laana
export const getMessages = async (req, res) => {
  try {
    const myId = req.user._id; // Middleware se aa raha hai
    const otherUserId = req.params.otherUserId; // URL se aa raha hai

    // Wo saare messages laao jisme main sender hoon aur wo receiver, ya wo sender aur main receiver
    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: otherUserId },
        { senderId: otherUserId, receiverId: myId },
      ],
    }).sort({ createdAt: 1 }); // Time ke order mein sort karo

    res.status(200).json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};

// ✅ POST: Naya message bhejna aur Database mein save karna
export const sendMessage = async (req, res) => {
  try {
    // ✅ ADDED replyTo here
    const { receiverId, text, type, imageUrl, replyTo } = req.body;
    const senderId = req.user.id;

    if (!receiverId || (!text && !imageUrl)) {
      return res.status(400).json({ success: false, message: "Message data incomplete" });
    }

    const newMessage = await Message.create({
      senderId,
      receiverId,
      text,
      type: type || "text",
      imageUrl: imageUrl || "",
      replyTo: replyTo || { text: "", senderId: "" }, // ✅ Save reply data
    });

    res.status(201).json({ success: true, data: newMessage });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error", error: error.message });
  }
};
