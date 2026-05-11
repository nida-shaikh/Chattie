import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import ContextMenu from "./ContextMenu";
import VoiceMessage from "./VoiceMessage";
import MessageInfoModal from "./MessageInfoModal"; // ✅ NEW IMPORT
import { Check, CheckCheck, Ban, Reply, Info } from "lucide-react"; // ✅ ADDED Info
import { setReplyingTo, setViewImage } from "../../features/ui/uiSlice";
import { playSound } from "../../utils/playSound";

const reactions = ["🔥", "❤️", "😂", "👀"];

const HighlightText = ({ text, highlight }) => {
  if (!text) return null;
  if (!highlight || !highlight.trim()) return <>{text}</>;
  const regex = new RegExp(`(${highlight})`, "gi");
  const parts = text.split(regex);
  return (
    <>
      {parts.map((part, i) =>
        regex.test(part) ? (
          <span
            key={i}
            className="bg-neon-cyan/30 text-neon-cyan rounded-sm px-0.5 shadow-[0_0_8px_rgba(6,182,212,0.4)]"
          >
            {part}
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
};

const MessageBubble = ({ message, isGrouped }) => {
  if (message.type === "date-separator") {
    return (
      <div className="flex items-center justify-center my-6">
        <div className="glass px-4 py-1 rounded-full shadow-lg">
          <span className="text-xs font-bold tracking-wider text-neon-cyan/80">
            {message.text}
          </span>
        </div>
      </div>
    );
  }
  if (message.type === "unread-separator") {
    return (
      <div className="flex items-center justify-center my-6 gap-3">
        <div className="h-px flex-1 bg-neon-cyan/30"></div>
        <span className="text-xs font-bold tracking-wider text-neon-cyan bg-neon-cyan/10 px-3 py-1 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.2)]">
          {message.count} New Messages
        </span>
        <div className="h-px flex-1 bg-neon-cyan/30"></div>
      </div>
    );
  }

  if (message.isDeleted) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className={`flex ${message.senderId === "me" ? "justify-end" : "justify-start"} mb-4`}
      >
        <div className="max-w-[70%] px-4 py-2.5 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/5 italic text-gray-500 text-sm flex items-center gap-2">
          <Ban size={14} /> This message was deleted
        </div>
      </motion.div>
    );
  }

  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.currentUser);
  const activeContact = useSelector((state) => state.chat.activeContact); // ✅ NEW: For Avatar & Name
  const isSecretMode = useSelector((state) => state.ui.isSecretMode);
  const searchQuery = useSelector((state) => state.ui.searchQuery);

  const isMine =
    message.senderId === currentUser?._id || message.senderId === "me";
  const [showReactions, setShowReactions] = useState(false);
  const [reaction, setReaction] = useState(null);
  const [contextMenu, setContextMenu] = useState(null);
  const [showInfo, setShowInfo] = useState(false); // ✅ NEW: Info Modal state

  const handleContextMenu = (e) => {
    e.preventDefault();
    setContextMenu({ x: e.pageX, y: e.pageY });
  };
  const handleCopy = () => {
    if (message.text) navigator.clipboard.writeText(message.text);
    setContextMenu(null);
  };
  const handleDelete = () => {
    setContextMenu(null);
  };
  const handleReplyClick = () => {
    dispatch(setReplyingTo(message));
    playSound(500, 0.05, "sine");
  };
  const handleInfoClick = () => { // ✅ NEW: Info Click Handler
    setContextMenu(null);
    setShowInfo(true);
  };

  const renderTicks = () => {
    if (!isMine) return null;
    if (message.status === "sent")
      return <Check size={12} className="text-gray-400" />;
    if (message.status === "delivered")
      return <CheckCheck size={12} className="text-gray-400" />;
    if (message.status === "read")
      return <CheckCheck size={12} className="text-blue-400" />;
    return null;
  };

  const x = useMotionValue(0);
  const swipeOpacity = useTransform(x, [0, 40], [0, 1]);

  const handleDragEnd = (event, info) => {
    if (info.offset.x > 50) {
      handleReplyClick();
    }
  };

  const handleDoubleClick = () => {
    handleReplyClick();
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        className={`relative flex ${isMine ? "justify-end" : "justify-start"} ${isGrouped ? "mb-0.5" : "mb-3"}`}
        onContextMenu={handleContextMenu}
      >
        {/* ✅ NEW: Flex Container for Avatar + Bubble */}
        <div className={`flex items-end gap-2 ${isMine ? "justify-end" : "justify-start"} max-w-[80%]`}>
          
          {/* ✅ NEW: Profile Picture for received messages */}
          {!isMine && !isGrouped && activeContact && (
            <img 
              src={activeContact.avatar} 
              alt="" 
              className="w-8 h-8 rounded-full bg-gray-700 border border-gray-600 self-start mt-1 shrink-0" 
            />
          )}
          {/* Spacer for grouped messages to align them properly */}
          {!isMine && isGrouped && <div className="w-8 shrink-0"></div>}

          <div className="relative"> {/* Bubble + Reactions wrapper */}
            <AnimatePresence>
              {showReactions && !contextMenu && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.8 }}
                  className={`absolute bottom-full mb-2 flex gap-1 glass rounded-full px-2 py-1 shadow-lg z-30 ${isMine ? "right-0" : "left-0"}`}
                >
                  {reactions.map((emoji) => (
                    <button
                      key={emoji}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setReaction(emoji);
                        setShowReactions(false);
                      }}
                      className="hover:scale-125 transition-transform text-sm p-0.5"
                    >
                      {emoji}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.div
              style={{ x }}
              drag="x"
              dragDirectionLock
              dragConstraints={{ left: 0, right: 80 }}
              dragElastic={0.15}
              onDragEnd={handleDragEnd}
              onDoubleClick={handleDoubleClick}
              whileDrag={{ scale: 1.02, cursor: "grabbing" }}
              onClick={() => setShowReactions(!showReactions)}
              className={`relative backdrop-blur-xl border overflow-visible transition-colors duration-200 cursor-grab active:cursor-grabbing ${
                isMine
                  ? isSecretMode
                    ? "bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/20 text-red-100 " +
                      (isGrouped
                        ? "rounded-2xl"
                        : "rounded-t-2xl rounded-bl-2xl rounded-br-sm")
                    : "bg-gradient-to-br from-purple-500/15 to-pink-500/5 border-purple-500/20 text-purple-50 " +
                      (isGrouped
                        ? "rounded-2xl"
                        : "rounded-t-2xl rounded-bl-2xl rounded-br-sm")
                  : "bg-gradient-to-br from-gray-700/20 to-gray-800/10 border-gray-600/20 text-gray-100 " +
                    (isGrouped
                      ? "rounded-2xl"
                      : "rounded-t-2xl rounded-br-2xl rounded-bl-sm")
              }`}
            >
              {!isMine && (
                <motion.div
                  style={{ opacity: swipeOpacity }}
                  className="absolute left-[-30px] top-1/2 -translate-y-1/2 text-neon-cyan"
                >
                  <Reply size={18} className="transform -scale-x-100" />
                </motion.div>
              )}

              {message.replyTo && message.replyTo.text && (
                <div
                  className={`px-3 py-2 mb-1 border-l-4 ${isMine ? "border-white/60 bg-white/5" : "border-neon-cyan/60 bg-neon-cyan/5"}`}
                >
                  <p
                    className={`text-[11px] font-bold ${message.replyTo.senderId === currentUser?._id ? "text-purple-300" : "text-neon-cyan"}`}
                  >
                    {message.replyTo.senderId === currentUser?._id
                      ? "You"
                      : activeContact?.name || "Them"}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {message.replyTo.text}
                  </p>
                </div>
              )}
              {message.type === "voice" && (
                <VoiceMessage isMine={isMine} isSecretMode={isSecretMode} />
              )}

              {message.type === "image" && (
                <div
                  className="mb-1 overflow-hidden cursor-pointer rounded-t-2xl"
                  onClick={(e) => {
                    e.stopPropagation();
                    dispatch(setViewImage(message.imageUrl));
                  }}
                >
                  <img
                    src={message.imageUrl}
                    alt="Shared media"
                    className="w-full h-56 object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              {reaction && (
                <span
                  className="absolute -top-3 left-4 text-sm bg-neon-dark border border-gray-700 rounded-full px-1.5 py-0.5 shadow-md z-20 cursor-pointer"
                  onClick={(e) => {
                    e.stopPropagation();
                    setReaction(null);
                  }}
                >
                  {reaction}
                </span>
              )}

              {message.text && (
                <p
                  className={`text-sm leading-relaxed ${message.type === "image" ? "px-3 pb-2 pt-1" : "px-4 py-2.5"}`}
                >
                  <HighlightText text={message.text} highlight={searchQuery} />
                </p>
              )}

              {!isGrouped && (
                <div
                  className={`flex items-center gap-1 justify-end ${message.type === "image" ? "absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full" : "px-4 pb-2 pt-0"}`}
                >
                  <p className="text-[10px] text-white/70">
                    {message.time ||
                      new Date(message.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                  </p>
                  {renderTicks()}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {contextMenu && (
          <ContextMenu
            x={contextMenu.x}
            y={contextMenu.y}
            onCopy={handleCopy}
            onDelete={handleDelete}
            onReply={handleReplyClick}
            onInfo={handleInfoClick} // ✅ ADDED
          />
        )}
      </AnimatePresence>

      {/* ✅ NEW: Message Info Modal */}
      <MessageInfoModal 
        message={message} 
        isOpen={showInfo} 
        onClose={() => setShowInfo(false)} 
      />
    </>
  );
};

export default MessageBubble;