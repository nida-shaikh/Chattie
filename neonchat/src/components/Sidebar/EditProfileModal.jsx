import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux"; // ✅ Redux hooks

const EditProfileModal = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.currentUser);
  const [name, setName] = useState(currentUser?.name || "");

  const handleSave = () => {
    // Note: Backend update API abhi complete nahi hai, isliye abhi local hi update karenge
    onClose();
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
            className="bg-neon-panel border border-white/10 rounded-2xl p-6 w-96 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20}/></button>
            </div>
            
            <div className="flex flex-col items-center mb-6">
              <img src={currentUser?.avatar} className="w-24 h-24 rounded-full border-2 border-neon-cyan/50 mb-4" alt="avatar" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full glass bg-neon-surface px-4 py-2.5 rounded-xl text-white text-center outline-none focus:border-neon-cyan transition"
              />
            </div>
            
            <button
              onClick={handleSave}
              className="w-full py-2.5 bg-gradient-to-r from-neon-purple to-neon-cyan text-white rounded-xl font-medium hover:opacity-90 transition"
            >
              Save Changes
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EditProfileModal;