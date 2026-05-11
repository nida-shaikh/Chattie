import { useDispatch, useSelector } from "react-redux";
import { setActiveContact } from "../../features/chat/chatSlice";
import MoodRing from "../UI/MoodRing";
import { motion } from "framer-motion";

const ContactItem = ({ contact, index }) => {
  const dispatch = useDispatch();
  const activeContact = useSelector((state) => state.chat.activeContact);
  const onlineUsers = useSelector((state) => state.chat.onlineUsers);
  
  const isActive = activeContact?.id === contact.id;
  const isOnline = onlineUsers.includes(contact.id);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => dispatch(setActiveContact(contact))}
      className={`flex items-center gap-3 p-3 cursor-pointer transition-all duration-200 border-l-4 group ${
        isActive
          ? "bg-neon-purple/10 border-neon-purple shadow-[0_0_15px_rgba(168,85,247,0.1)]"
          : "border-transparent hover:bg-white/5 hover:border-neon-cyan/30"
      }`}
    >
      <MoodRing mood={isOnline ? "available" : "busy"}>
        <img src={contact.avatar} alt={contact.name} className="w-11 h-11 rounded-full bg-gray-700" />
      </MoodRing>
      
      <div className="flex-1 truncate">
        <div className="flex justify-between items-center">
          <h3 className={`font-semibold text-sm ${isActive ? "text-neon-purple" : "text-gray-200"}`}>
            {contact.name}
          </h3>
          <span className="text-[10px] text-gray-500 font-medium">{contact.time}</span>
        </div>
        <p className={`text-xs truncate mt-0.5 ${isOnline ? "text-green-400" : "text-gray-500"}`}>
          {isOnline ? "🟢 Online" : "Offline"}
        </p>
      </div>

      {contact.unread > 0 && (
        <span className="bg-gradient-to-r from-neon-cyan to-blue-500 text-neon-dark text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-[0_0_10px_rgba(6,182,212,0.4)]">
          {contact.unread}
        </span>
      )}
    </motion.div>
  );
};

export default ContactItem;