import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./src/config/db.js";
import authRoutes from "./src/routes/auth.routes.js";
import messageRoutes from "./src/routes/message.routes.js";
import { Message } from "./src/models/Message.model.js";
import userRoutes from "./src/routes/user.routes.js";


dotenv.config({ path: "./.env" });

const app = express();
const server = http.createServer(app);

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/messages", messageRoutes);
app.use("/api/v1/users", userRoutes);


app.get("/", (req, res) => { res.send("🚀 NeonChat Backend is Running!"); });

// =================== SOCKET.IO REAL-TIME ===================
const io = new Server(server, {
  cors: { origin: "http://localhost:5173", methods: ["GET", "POST"] },
});

// Online users ka record rakhne ke liye
const userSocketMap = {}; 

io.on("connection", (socket) => {
  console.log("🟢 User Connected:", socket.id);

  // 1. ✅ Jab user login kare, usko online map mein add karo
  socket.on("setup", (userId) => {
    userSocketMap[userId] = socket.id;
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });

  // 2. ✅ Message bhejne aur database mein save karne ka logic
  socket.on("send_message", async (data) => {
    try {
      const { senderId, receiverId, text, type, imageUrl } = data;

      const newMessage = await Message.create({
        senderId,
        receiverId,
        text,
        type: type || "text",
        imageUrl: imageUrl || "",
      });

      io.emit("receive_message", newMessage);
      
    } catch (error) {
      console.error("Socket message save error:", error);
    }
  });

  // 3. ✅ Typing Indicator ka logic
  socket.on("typing", (data) => {
    socket.broadcast.emit("typing", data);
  });

  // 4. ✅ Disconnect pe map se hata do (Offline status)
  socket.on("disconnect", () => {
    console.log("🔴 User Disconnected:", socket.id);
    const userId = Object.keys(userSocketMap).find(key => userSocketMap[key] === socket.id);
    if (userId) {
      delete userSocketMap[userId];
      io.emit("getOnlineUsers", Object.keys(userSocketMap));
    }
  });
});

// =================== SERVER START ===================
const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    server.listen(PORT, () => {
      console.log(`✅ Server is running on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("❌ Server failed to start:", err);
  });