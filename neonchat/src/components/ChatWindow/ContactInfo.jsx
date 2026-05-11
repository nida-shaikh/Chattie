import { motion, AnimatePresence } from "framer-motion";
import { X, Image, Trash2 } from "lucide-react";
import { useSelector, useDispatch } from "react-redux"; // ✅ NEW
import { setInfoPanel } from "../../features/ui/uiSlice"; // ✅ UI Slice
import { clearMessages } from "../../features/chat/chatSlice"; // ✅ Chat Slice

const ContactInfo = () => {
  const dispatch = useDispatch(); // ✅ Action bhejne ke liye
  const activeContact = useSelector((state) => state.chat.activeContact); // ✅ Active contact
  const isInfoOpen = useSelector((state) => state.ui.isInfoOpen); // ✅ Panel state

  return (
    <AnimatePresence>
      {isInfoOpen && activeContact && (
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="w-[350px] h-screen bg-neon-panel/80 backdrop-blur-xl border-l border-white/5 flex flex-col z-30 absolute right-0 top-0"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/5">
            <h3 className="font-bold text-lg text-white">Contact Info</h3>
            <button onClick={() => dispatch(setInfoPanel(false))} className="text-gray-400 hover:text-white transition">
              <X size={20} />
            </button>
          </div>

          {/* Profile Section */}
          <div className="flex flex-col items-center p-6 border-b border-white/5">
            <div className="relative mb-4">
              <img src={activeContact.avatar} alt="" className="w-24 h-24 rounded-full bg-gray-700 border-2 border-neon-cyan/30" />
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-neon-panel"></span>
            </div>
            <h2 className="text-xl font-bold text-white">{activeContact.name}</h2>
            <p className="text-sm text-neon-cyan/80 mt-1">Mood: {activeContact.mood}</p>
          </div>

          {/* Media Section */}
          <div className="p-4 flex-1 overflow-y-auto">
            <h4 className="text-gray-400 text-sm font-semibold mb-3 flex items-center gap-2">
              <Image size={16} /> Shared Media
            </h4>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="w-full h-20 bg-neon-surface rounded-lg border border-white/5 hover:border-neon-cyan/30 transition cursor-pointer overflow-hidden">
                  <img src={`https://picsum.photos/200?random=${activeContact.id}${i}`} className="w-full h-full object-cover" alt="" />
                </div>
              ))}
            </div>
          </div>

          {/* Clear Chat Button */}
          <div className="p-4 border-t border-white/5">
            <button 
              onClick={() => { 
                dispatch(clearMessages()); // ✅ Chat khali karo
                dispatch(setInfoPanel(false)); // ✅ Panel band karo
              }}
              className="w-full py-2.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 rounded-xl font-medium transition-all flex items-center justify-center gap-2"
            >
              <Trash2 size={16} /> Clear Chat
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ContactInfo;