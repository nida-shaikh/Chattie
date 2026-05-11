import { useEffect, useRef, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import { ChevronDown, Upload } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { addMessage } from "../../features/chat/chatSlice";
import { setViewImage } from "../../features/ui/uiSlice";

const MessageList = () => {
  const dispatch = useDispatch();
  const { currentMessages, activeContact } = useSelector((state) => state.chat);
  const isTyping = useSelector((state) => state.chat.isTyping);
  const currentUser = useSelector((state) => state.auth.currentUser);
  const chatWallpaper = useSelector((state) => state.ui.chatWallpaper); // ✅ MOVED INSIDE COMPONENT
  
  const endRef = useRef(null);
  const containerRef = useRef(null);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const unreadRef = useRef(0);

  useEffect(() => {
    if (activeContact) {
      unreadRef.current = 0;
      document.title = "Chattie";
    }
  }, [activeContact]);

  useEffect(() => {
    if (!showScrollBtn) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [currentMessages, isTyping, showScrollBtn]);

  const handleScroll = (e) => {
    const bottom = e.target.scrollHeight - e.target.scrollTop - e.target.clientHeight < 100;
    setShowScrollBtn(!bottom);
  };

  const scrollToBottom = () => endRef.current?.scrollIntoView({ behavior: "smooth" });

  const handleDragOver = (e) => { e.preventDefault(); setIsDragging(true); };
  const handleDragLeave = (e) => { if (e.relatedTarget === null || !e.currentTarget.contains(e.relatedTarget)) setIsDragging(false); };
  
  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith("image/")) {
      const imageUrl = URL.createObjectURL(file);
      dispatch(addMessage({ _id: Date.now(), senderId: "me", text: "", type: "image", imageUrl, createdAt: new Date().toISOString() }));
    }
  };

  if (!activeContact) return <div className="flex-1 bg-gradient-to-br from-neon-dark via-[#0d0d1a] to-neon-dark"></div>;

  // ✅ NEW: Dynamic Wallpaper Logic
  const getWallpaperClasses = () => {
    switch (chatWallpaper) {
      case "cyber":
        return "bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-gray-900/90";
      case "matrix":
        return "bg-gradient-to-br from-green-900/40 via-black/90 to-gray-900/90";
      default: // 'default'
        return "bg-[#0b141a]";
    }
  };

  return (
    <div 
      ref={containerRef} 
      className={`relative flex-1 overflow-y-auto p-6 transition-colors duration-500 ${getWallpaperClasses()}`} 
      onScroll={handleScroll} 
      onDragOver={handleDragOver} 
      onDragLeave={handleDragLeave} 
      onDrop={handleDrop}
    >
      {/* ✅ NEW: WhatsApp Doodle Background (Shows only on Default Wallpaper) */}
      {chatWallpaper === "default" && (
        <>
          <div className="absolute inset-0 opacity-[0.04] pointer-events-none bg-repeat" style={{backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'200\' height=\'200\' viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Ccircle cx=\'10\' cy=\'10\' r=\'1\'/%3E%3Ccircle cx=\'50\' cy=\'30\' r=\'1\'/%3E%3Ccircle cx=\'90\' cy=\'20\' r=\'1\'/%3E%3Ccircle cx=\'150\' cy=\'60\' r=\'1\'/%3E%3Ccircle cx=\'100\' cy=\'80\' r=\'1\'/%3E%3Ccircle cx=\'30\' cy=\'120\' r=\'1\'/%3E%3Ccircle cx=\'170\' cy=\'140\' r=\'1\'/%3E%3Ccircle cx=\'80\' cy=\'160\' r=\'1\'/%3E%3Ccircle cx=\'140\' cy=\'180\' r=\'1\'/%3E%3Ccircle cx=\'60\' cy=\'190\' r=\'1\'/%3E%3Cpath d=\'M20 50l5 10M80 100l10 5M150 30l5 10M40 150l10 5M180 90l5 10\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/g%3E%3C/svg%3E")'}}></div>
          <div className="absolute inset-0 bg-gradient-to-br from-[#0b141a]/95 via-[#111b21]/90 to-[#0b141a]/95 pointer-events-none"></div>
        </>
      )}

      <div className="max-w-3xl mx-auto relative z-10">
        {currentMessages.map((msg, index) => {
          const prevMsg = currentMessages[index - 1];
          const isGrouped = prevMsg && prevMsg.senderId === msg.senderId && (new Date(msg.createdAt) - new Date(prevMsg.createdAt)) < 60000;
          return <MessageBubble key={msg._id || msg.id} message={msg} isGrouped={isGrouped} />;
        })}
        {isTyping && <TypingIndicator />}
        <div ref={endRef} />
      </div>

      <AnimatePresence>
        {showScrollBtn && (
          <motion.button 
            initial={{ opacity: 0, scale: 0.8 }} 
            animate={{ opacity: 1, scale: 1 }} 
            exit={{ opacity: 0, scale: 0.8 }} 
            onClick={scrollToBottom} 
            className="absolute bottom-4 right-6 bg-neon-panel/90 backdrop-blur-xl border border-white/10 text-neon-cyan p-3 rounded-full shadow-2xl shadow-black/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all z-20"
          >
            <ChevronDown size={20} />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isDragging && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }} 
            className="absolute inset-0 bg-neon-dark/90 backdrop-blur-md z-50 flex items-center justify-center border-4 border-dashed border-neon-cyan rounded-lg m-2"
          >
            <div className="flex flex-col items-center gap-4 text-neon-cyan">
              <Upload size={64} className="animate-bounce" />
              <p className="text-2xl font-bold tracking-wider">Drop Images Here</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MessageList;