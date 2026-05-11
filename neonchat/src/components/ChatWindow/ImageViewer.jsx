import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux"; // ✅ NEW
import { setViewImage } from "../../features/ui/uiSlice"; // ✅ UI Slice se action lo

const ImageViewer = () => {
  const dispatch = useDispatch();
  const viewImage = useSelector((state) => state.ui.viewImage); // ✅ Image URL lo

  return (
    <AnimatePresence>
      {viewImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => dispatch(setViewImage(null))} // ✅ Band karo
        >
          <button 
            className="absolute top-6 right-6 text-white/50 hover:text-white transition z-50"
            onClick={() => dispatch(setViewImage(null))} // ✅ Band karo
          >
            <X size={32} />
          </button>
          
          <motion.img
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            src={viewImage}
            className="max-w-full max-h-[90vh] object-contain rounded-xl shadow-2xl shadow-black/50"
            onClick={(e) => e.stopPropagation()} // Image pe click karne se band nahi hoga
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ImageViewer;