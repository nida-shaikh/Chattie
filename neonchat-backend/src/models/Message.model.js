import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    receiverId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    text: { type: String, trim: true },
    type: { type: String, enum: ["text", "image", "voice"], default: "text" },
    imageUrl: { type: String },
    // ✅ NEW: Reply Data Schema
    replyTo: {
      text: { type: String, default: "" },
      senderId: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

export const Message = mongoose.model("Message", messageSchema);