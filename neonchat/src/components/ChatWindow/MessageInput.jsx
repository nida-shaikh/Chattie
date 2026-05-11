import { useState, useRef } from "react";
import { Send, Smile, Plus, Image, FileText, Camera, CornerDownRight, X } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { addMessage, updateContactLastMessage } from "../../features/chat/chatSlice";
import { setReplyingTo } from "../../features/ui/uiSlice";
import { AnimatePresence, motion } from "framer-motion";
import EmojiPicker from "./EmojiPicker";
import socket from "../../api/socket";
import API from "../../api/axios";
import { playSound } from "../../utils/playSound";

const MessageInput = () => {
  const dispatch = useDispatch();
  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const [showAttach, setShowAttach] = useState(false);
  
  const currentUser = useSelector((state) => state.auth.currentUser);
  const activeContact = useSelector((state) => state.chat.activeContact);
  const replyingTo = useSelector((state) => state.ui.replyingTo);
  const fileInputRef = useRef(null);

  const handleTyping = () => {
    if (activeContact) {
      socket.emit("typing", { senderId: currentUser?._id, receiverId: activeContact.id });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim() || !activeContact) return;

    try {
      const res = await API.post("/messages/send", {
        senderId: currentUser._id, 
        receiverId: activeContact.id, 
        text: text,
        // ✅ NEW: Backend ko reply ka data bhejo
        replyTo: replyingTo ? { text: replyingTo.text, senderId: replyingTo.senderId } : null,
      });

      dispatch(addMessage(res.data.data));

      const time = new Date(res.data.data.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
      dispatch(updateContactLastMessage({ contactId: activeContact.id, text: `You: ${text}`, time }));

      socket.emit("send_message", res.data.data);

      setText("");
      setShowEmoji(false);
      setShowAttach(false);
      dispatch(setReplyingTo(null));
      playSound(800, 0.1);
    } catch (err) {
      console.error("Failed to send message");
    }
  };

  const handleEmojiClick = (emoji) => { setText(prev => prev + emoji); setShowEmoji(false); };

  const handleAttachmentClick = (type) => {
    setShowAttach(false);
    if (type === 'image' || type === 'camera') {
      fileInputRef.current?.click();
    } else {
      alert(`${type} feature coming soon!`);
    }
  };

  if (!activeContact) return null;

  return (
    <div className="relative">
      <AnimatePresence>
        {replyingTo && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-neon-surface border-t border-l-4 border-neon-cyan px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-2 truncate">
              <CornerDownRight size={16} className="text-neon-cyan shrink-0" />
              <div className="truncate">
                <p className="text-[11px] font-bold text-neon-cyan">Replying to {replyingTo.senderId === currentUser._id ? "You" : "Them"}</p>
                <p className="text-xs text-gray-400 truncate">{replyingTo.text}</p>
            </div>
            </div>
            <button onClick={() => dispatch(setReplyingTo(null))} className="text-gray-400 hover:text-white ml-2 shrink-0"><X size={18} /></button>
          </motion.div>
        )}
      </AnimatePresence>

      <form onSubmit={handleSubmit} className="p-3 bg-neon-panel/80 backdrop-blur-xl border-t border-white/5 flex items-center gap-2">
        <AnimatePresence>
          {showEmoji && <EmojiPicker onEmojiClick={handleEmojiClick} />}
        </AnimatePresence>
        
        <AnimatePresence>
          {showAttach && (
            <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }} className="absolute bottom-full left-4 mb-2 glass bg-neon-panel/95 rounded-2xl shadow-2xl shadow-black/50 p-3 z-50 w-[200px] flex flex-col gap-1">
              <button type="button" onClick={() => handleAttachmentClick('camera')} className="flex items-center gap-3 text-gray-300 hover:text-neon-cyan hover:bg-white/5 p-2.5 rounded-xl transition text-sm"><Camera size={18} /> Camera</button>
              <button type="button" onClick={() => handleAttachmentClick('image')} className="flex items-center gap-3 text-gray-300 hover:text-neon-cyan hover:bg-white/5 p-2.5 rounded-xl transition text-sm"><Image size={18} /> Photos</button>
              <button type="button" onClick={() => handleAttachmentClick('document')} className="flex items-center gap-3 text-gray-300 hover:text-neon-cyan hover:bg-white/5 p-2.5 rounded-xl transition text-sm"><FileText size={18} /> Document</button>
            </motion.div>
          )}
        </AnimatePresence>

        <button type="button" onClick={() => { setShowEmoji(false); setShowAttach(!showAttach) }} className={`${showAttach ? "text-neon-cyan rotate-45" : "text-gray-400"} hover:text-neon-cyan transition-all duration-200`}><Plus size={24} /></button>
        <button type="button" onClick={() => { setShowAttach(false); setShowEmoji(!showEmoji) }} className={`${showEmoji ? "text-neon-cyan" : "text-gray-400"} hover:text-neon-cyan transition`}><Smile size={22} /></button>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" />
        <input type="text" value={text} onChange={(e) => { setText(e.target.value); handleTyping(); }} placeholder={replyingTo ? "Type your reply..." : "Type a message"} className="flex-1 glass rounded-xl px-4 py-2.5 text-white text-sm outline-none focus:border-neon-cyan focus:shadow-[0_0_10px_rgba(6,182,212,0.2)] transition-all" />
        <button type="submit" disabled={!text.trim()} className="bg-gradient-to-r from-neon-purple to-neon-cyan hover:opacity-90 disabled:opacity-30 disabled:cursor-not-allowed text-white p-2.5 rounded-xl transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)]"><Send size={20} /></button>
      </form>
    </div>
  );
};

export default MessageInput;