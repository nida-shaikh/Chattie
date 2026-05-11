import { useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import { fetchMessages, addMessage, setTyping, setOnlineUsers, fetchContacts, updateContactLastMessage } from "./features/chat/chatSlice";
import socket from "./api/socket";
import SearchBar from "./components/Sidebar/SearchBar";
import ContactList from "./components/Sidebar/ContactList";
import ChatHeader from "./components/ChatWindow/ChatHeader";
import MessageList from "./components/ChatWindow/MessageList";
import MessageInput from "./components/ChatWindow/MessageInput";
import ContactInfo from "./components/ChatWindow/ContactInfo";
import ImageViewer from "./components/ChatWindow/ImageViewer";
import Welcome from "./components/Welcome";
import EmptyState from "./components/EmptyState";
import { playSound } from "./utils/playSound";
import { AnimatePresence, motion } from "framer-motion";

const AppLayout = () => {
  const dispatch = useDispatch();
  const isSidebarOpen = useSelector((state) => state.ui.isSidebarOpen);
  const activeContact = useSelector((state) => state.chat.activeContact);
  const currentUser = useSelector((state) => state.auth.currentUser);
  const unreadRef = useRef(0); // ✅ Tab Badge ke liye

  // ✅ TASK 1: Messages fetch karo
  useEffect(() => {
    if (activeContact?.id) {
      dispatch(fetchMessages(activeContact.id));
      unreadRef.current = 0;
      document.title = "Chattie"; // Contact change pe title reset
    }
  }, [activeContact, dispatch]);

  // ✅ TASK 2: Contacts fetch karo
  useEffect(() => {
    if (currentUser) {
      dispatch(fetchContacts());
    }
  }, [currentUser, dispatch]);

  // ✅ TASK 3: Socket.io Events (Messages, Typing, Tab Badge)
  useEffect(() => {
    if (!currentUser) return;

    socket.on("receive_message", (newMessage) => {
      // ✅ DUPLICATE FIX: Agar maine bheja hai toh Redux mein DOBARA mat dalo
      if (newMessage.senderId === currentUser._id) {
        const time = new Date(newMessage.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        dispatch(updateContactLastMessage({ contactId: newMessage.receiverId, text: `You: ${newMessage.text}`, time }));
        return;
      }

      // Agar dusre ne bheja hai
      if (newMessage.senderId === activeContact?.id || newMessage.receiverId === activeContact?.id) {
        dispatch(addMessage(newMessage));
        playSound(400, 0.2, "triangle");
      }

      // ✅ TAB BADGE LOGIC
      if (newMessage.senderId !== activeContact?.id) {
        unreadRef.current++;
        document.title = `(${unreadRef.current}) Chattie`;
      }

      const isSentByMe = newMessage.senderId === currentUser._id;
      const contactId = isSentByMe ? newMessage.receiverId : newMessage.senderId;
      const text = isSentByMe ? `You: ${newMessage.text}` : newMessage.text;
      const time = new Date(newMessage.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

      dispatch(updateContactLastMessage({ contactId, text: text || "📷 Image", time }));
    });

    socket.on("typing", (data) => {
      if (data.senderId === activeContact?.id) {
        dispatch(setTyping(true));
        setTimeout(() => { dispatch(setTyping(false)); }, 2000);
      }
    });

    return () => {
      socket.off("receive_message");
      socket.off("typing");
    };
  }, [currentUser, activeContact, dispatch]);

  // ✅ TASK 4: Online/Offline Status
  useEffect(() => {
    if (!currentUser) return;
    socket.emit("setup", currentUser._id);
    socket.on("getOnlineUsers", (users) => {
      dispatch(setOnlineUsers(users));
    });
    return () => socket.off("getOnlineUsers");
  }, [currentUser, dispatch]);

  return (
    <div className="flex h-screen bg-neon-dark overflow-hidden relative">
      <div className="absolute top-0 left-0 w-96 h-96 bg-neon-purple/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* SIDEBAR */}
      <div className={`absolute z-20 md:relative transition-transform duration-300 h-full w-[320px] md:w-[380px] bg-neon-panel/90 backdrop-blur-xl border-r border-white/5 flex flex-col ${
        isSidebarOpen ? "translate-x-0 shadow-2xl shadow-black/50" : "-translate-x-full md:translate-x-0"
      }`}>
        <div className="p-4 border-b border-white/5 flex items-center justify-between">
          <h1 className="text-2xl font-black tracking-tighter bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan text-transparent bg-clip-text drop-shadow-[0_0_10px_rgba(168,85,247,0.4)]">
            Chattie
          </h1>
        </div>
        <SearchBar />
        <ContactList />
      </div>

      {isSidebarOpen && <div className="absolute inset-0 bg-black/50 z-10 md:hidden" onClick={() => dispatch({type: 'ui/toggleSidebar'})}></div>}

      {/* CHAT WINDOW */}
      <div className="flex-1 flex flex-col z-10 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeContact ? (
            <motion.div 
              key={activeContact.id}
              initial={{ opacity: 0, x: 30 }} 
              animate={{ opacity: 1, x: 0}} 
              exit={{ opacity: 0, x: -30}}
              transition={{ duration: 0.2 }}
              className="flex flex-col h-full"
            >
              <ChatHeader />
              <MessageList />
              <MessageInput />
              <ContactInfo />
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col">
              <EmptyState />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ImageViewer />
    </div>
  );
};

function App() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  return currentUser ? <AppLayout /> : <Welcome />;
}

export default App;