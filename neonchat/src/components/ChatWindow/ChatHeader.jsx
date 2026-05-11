import { useState } from "react";
import {
  Phone,
  Video,
  MoreVertical,
  Menu,
  UserCircle,
  Search,
  X,
  Palette,
} from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import {
  setSidebarOpen,
  setSearchQuery,
  setInfoPanel,
} from "../../features/ui/uiSlice";
import SecretToggle from "../UI/SecretToggle";
import WallpaperPicker from "./WallpaperPicker"; // ✅ NEW IMPORT
import { motion, AnimatePresence } from "framer-motion";

const ChatHeader = () => {
  const dispatch = useDispatch();
  const activeContact = useSelector((state) => state.chat.activeContact);
  const isSecretMode = useSelector((state) => state.ui.isSecretMode);
  const searchQuery = useSelector((state) => state.ui.searchQuery);
  const onlineUsers = useSelector((state) => state.chat.onlineUsers); 

  const [isSearchOpen, setIsSearchOpen] = useState(false); // ✅ FIXED: Duplicate removed
  const [showWallpaper, setShowWallpaper] = useState(false); // ✅ NEW

  if (!activeContact) {
    return (
      <div className="p-4 bg-neon-panel/50 border-b border-white/5 text-gray-500 text-center">
        Select a chat to start messaging
      </div>
    );
  }

  const isOnline = onlineUsers.includes(activeContact.id);

  return (
    <div
      className={`flex flex-col border-b backdrop-blur-xl transition-colors duration-500 ${
        isSecretMode
          ? "bg-red-900/10 border-red-500/20"
          : "bg-neon-panel/50 border-white/5"
      }`}
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => dispatch(setSidebarOpen(true))}
            className="md:hidden text-gray-400 hover:text-white transition mr-2"
          >
            <Menu size={24} />
          </button>
          <div
            className="relative cursor-pointer"
            onClick={() => dispatch(setInfoPanel(true))}
          >
            <img
              src={activeContact.avatar}
              alt=""
              className="w-10 h-10 rounded-full bg-gray-700 border-2 border-neon-cyan/30"
            />
            <span
              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-neon-panel ${isOnline ? "bg-green-500" : "bg-gray-500"}`}
            ></span>
          </div>
          <div
            onClick={() => dispatch(setInfoPanel(true))}
            className="cursor-pointer"
          >
            <h2 className="font-bold text-white tracking-wide">
              {activeContact.name}
            </h2>
            <p
              className={`text-xs font-medium ${isSecretMode ? "text-red-400 animate-pulse" : isOnline ? "text-green-400" : "text-gray-500"}`}
            >
              {isSecretMode
                ? "🔒 Secured Mode"
                : isOnline
                  ? "🟢 Online"
                  : "Offline"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <SecretToggle />
          <div className="hidden md:flex items-center gap-5 text-gray-400">
            <button
              onClick={() => {
                setIsSearchOpen(!isSearchOpen);
                if (isSearchOpen) dispatch(setSearchQuery(""));
              }}
              className="hover:text-neon-cyan transition"
            >
              {isSearchOpen ? <X size={18} /> : <Search size={18} />}
            </button>
            <Phone
              size={18}
              className="hover:text-neon-cyan transition cursor-pointer"
            />
            <Video
              size={18}
              className="hover:text-neon-cyan transition cursor-pointer"
            />
            {/* ✅ NEW: Wallpaper Button */}
            <Palette 
              size={18} 
              onClick={() => setShowWallpaper(true)} 
              className="hover:text-neon-cyan transition cursor-pointer" 
            />
            <UserCircle
              size={18}
              className="hover:text-neon-cyan transition cursor-pointer"
            />
            <MoreVertical
              size={18}
              className="hover:text-neon-cyan transition cursor-pointer"
            />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-4 pb-3 overflow-hidden"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => dispatch(setSearchQuery(e.target.value))}
              placeholder="Search in chat..."
              autoFocus
              className="w-full glass rounded-xl px-4 py-2 text-white text-sm outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.2)] transition-all"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* ✅ NEW: Wallpaper Picker Component */}
      <WallpaperPicker isOpen={showWallpaper} onClose={() => setShowWallpaper(false)} />
    </div>
  );
};

export default ChatHeader;