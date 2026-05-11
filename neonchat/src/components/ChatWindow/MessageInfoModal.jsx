import { motion, AnimatePresence } from "framer-motion";
import { X, Clock, Check, CheckCheck } from "lucide-react";

const MessageInfoModal = ({ message, isOpen, onClose }) => {
  if (!message) return null;

  const formatTime = (dateStr) => {
    if (!dateStr) return "--:--";
    return new Date(dateStr).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-neon-panel border border-white/10 rounded-2xl p-6 w-[350px] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-white">Message Info</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Sent</p>
                  <p className="text-gray-400 text-xs">{formatTime(message.createdAt)}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Check size={20} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Delivered</p>
                  <p className="text-gray-400 text-xs">
                    {message.status === "sent" ? "Not yet" : formatTime(message.createdAt)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center text-neon-cyan">
                  <CheckCheck size={20} />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">Read</p>
                  <p className="text-gray-400 text-xs">
                    {message.status === "read" ? formatTime(message.createdAt) : "Not yet"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MessageInfoModal;