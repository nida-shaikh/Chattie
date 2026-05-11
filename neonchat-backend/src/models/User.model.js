import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, select: false }, // Password by default query mein nahi aayega
    avatar: { type: String, default: "https://api.dicebear.com/7.x/avataaars/svg?seed=default" },
    about: { type: String, default: "Hey there! I am using NeonChat" },
    theme: { type: String, enum: ["purple", "blue", "green"], default: "purple" },
    notifications: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Password save hone se pehle hash karna
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return; // ✅ next() hata diya
  this.password = await bcrypt.hash(this.password, 10);
});

// Password check karne ka method
userSchema.methods.isPasswordCorrect = async function (candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

export const User = mongoose.model("User", userSchema);