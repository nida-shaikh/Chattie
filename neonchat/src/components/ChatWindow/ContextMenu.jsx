import { motion } from "framer-motion";
import { Copy, Trash2, Reply, Info } from "lucide-react";

const ContextMenu = ({ x, y, onCopy, onDelete, onReply, onInfo }) => {
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={() => {}} />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.8 }}
        style={{ top: y, left: x }}
        className="absolute z-50 glass bg-neon-panel/90 border-white/10 rounded-xl shadow-2xl shadow-black/50 py-2 w-48 overflow-hidden"
      >
        <button onClick={onReply} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 hover:bg-neon-cyan/20 transition-colors">
          <Reply size={16} /> Reply
        </button>
        <button onClick={onInfo} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 hover:bg-neon-purple/20 transition-colors">
          <Info size={16} /> Info
        </button>
        <button onClick={onCopy} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-200 hover:bg-white/5 transition-colors">
          <Copy size={16} /> Copy Text
        </button>
        <div className="my-1 border-t border-white/5" />
        <button onClick={onDelete} className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/20 transition-colors">
          <Trash2 size={16} /> Delete
        </button>
      </motion.div>
    </>
  );
};

export default ContextMenu;