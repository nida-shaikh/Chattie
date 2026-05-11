import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const EmptyState = () => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center bg-gradient-to-br from-neon-dark via-[#0d0d1a] to-neon-dark text-center px-4">
      {/* Floating Animated Icon */}
      <motion.div
        initial={{ scale: 0, rotate: -20 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 12 }}
        className="w-28 h-28 bg-gradient-to-br from-neon-purple to-neon-cyan rounded-full flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(168,85,247,0.3)]"
      >
        <MessageCircle size={52} className="text-white drop-shadow-lg" />
      </motion.div>
      
      {/* App Name */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-4xl font-black text-white mb-3"
      >
        Welcome to{" "}
        <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan text-transparent bg-clip-text">
          Chattie
        </span>
      </motion.h2>
      
      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="text-gray-500 text-sm max-w-sm"
      >
        Select a chat from the sidebar to start messaging. Your conversations are end-to-end encrypted with neon vibes! ✨
      </motion.p>
    </div>
  );
};

export default EmptyState;