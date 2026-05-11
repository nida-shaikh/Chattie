import { motion } from "framer-motion";

const emojis = ["😀", "😂", "🥹", "😍", "🤩", "😎", "🤯", "🥳", "🤖", "👽", "🔥", "✨", "💜", "🚀", "👀", "💯", "🎉", "🫡", "💀", "🤝"];

const EmojiPicker = ({ onEmojiClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      className="absolute bottom-full right-0 mb-2 glass bg-neon-panel/90 rounded-2xl shadow-2xl shadow-black/50 p-3 z-50 w-[280px]"
    >
      <div className="grid grid-cols-5 gap-1">
        {emojis.map((emoji) => (
          <button
            type="button" // ✅ FIXED: Ab auto-submit nahi hoga!
            key={emoji}
            onClick={(e) => {
              e.preventDefault(); // ✅ Extra safety
              onEmojiClick(emoji);
            }}
            className="text-2xl hover:bg-neon-purple/20 p-2 rounded-xl transition-all hover:scale-110"
          >
            {emoji}
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default EmojiPicker;