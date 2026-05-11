import { motion } from "framer-motion";

const TypingIndicator = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex items-center gap-2 mb-3"
    >
      <div className="glass px-4 py-3 rounded-2xl flex gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.1)]">
        <span className="w-2 h-2 bg-neon-cyan rounded-full dot-1"></span>
        <span className="w-2 h-2 bg-neon-cyan rounded-full dot-2"></span>
        <span className="w-2 h-2 bg-neon-cyan rounded-full dot-3"></span>
      </div>
    </motion.div>
  );
};

export default TypingIndicator;