import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setChatWallpaper } from "../../features/ui/uiSlice";

const wallpapers = [
  { id: "default", name: "Neon Grid", bg: "bg-gradient-to-br from-neon-dark via-[#0d0d1a] to-neon-dark" },
  { id: "cyber", name: "Cyber City", bg: "bg-gradient-to-br from-indigo-900 via-purple-900 to-gray-900" },
  { id: "matrix", name: "Matrix", bg: "bg-gradient-to-br from-green-900 via-black to-gray-900" },
];

const WallpaperPicker = ({ isOpen, onClose }) => {
  const dispatch = useDispatch();
  const currentWallpaper = useSelector((state) => state.ui.chatWallpaper);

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
              <h2 className="text-lg font-bold text-white">Chat Wallpaper</h2>
              <button onClick={onClose} className="text-gray-400 hover:text-white"><X size={20} /></button>
            </div>

            <div className="space-y-3">
              {wallpapers.map((wp) => (
                <div 
                  key={wp.id} 
                  onClick={() => { dispatch(setChatWallpaper(wp.id)); onClose(); }}
                  className={`relative rounded-xl overflow-hidden cursor-pointer border-2 transition-all ${
                    currentWallpaper === wp.id ? "border-neon-cyan shadow-[0_0_15px_rgba(6,182,212,0.4)]" : "border-transparent hover:border-white/20"
                  }`}
                >
                  <div className={`${wp.bg} h-24 w-full relative`}>
                    {/* Fake chat bubbles for preview */}
                    <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm rounded-lg p-1.5 w-20"></div>
                    <div className="absolute bottom-3 left-3 bg-white/10 backdrop-blur-sm rounded-lg p-1.5 w-28"></div>
                  </div>
                  <div className="p-2 bg-neon-dark/50 flex items-center justify-between">
                    <span className="text-sm text-gray-300">{wp.name}</span>
                    {currentWallpaper === wp.id && <span className="text-neon-cyan text-xs font-bold">Applied</span>}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default WallpaperPicker;