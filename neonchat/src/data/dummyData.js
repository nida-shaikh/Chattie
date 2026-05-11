export const currentUser = { id: "me", name: "You" };

export const contacts = [
  {
    id: 1,
    name: "Ahmed Khan",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed",
    mood: "available",
    lastMessage: "Ye design dekho kaisa hai!",
    time: "10:42 AM",
    unread: 2,
  },
  {
    id: 2,
    name: "Sara Ali",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sara",
    mood: "busy",
    lastMessage: "Design file bhej di hai check karo",
    time: "09:15 AM",
    unread: 0,
  },
  {
    id: 3,
    name: "Dev Community",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Dev",
    mood: "gaming",
    lastMessage: "New React 19 features are insane!",
    time: "Yesterday",
    unread: 5,
  },
];

export const messagesData = {
  1: [
    { id: 0, type: "date-separator", text: "YESTERDAY" },
    { id: 1, senderId: 1, text: "Hey, project ka status kya hai?", time: "10:30 AM" },
    { id: 2, senderId: "me", text: "Almost done! Frontend ki styling baaki hai.", time: "10:35 AM" },
    { id: 0.5, type: "date-separator", text: "TODAY" },
    { id: 3, senderId: 1, text: "Accha, Neon theme wala?", time: "10:38 AM" },
    { id: 6, senderId: 1, text: "Sun ye rha audio message...", time: "10:41 AM", type: "voice", duration: "0:12" },
    // ✅ UNREAD DIVIDER ADDED HERE (2 naye messages padhe nahi)
    { id: 0.6, type: "unread-separator", count: 2 }, 
    { id: 4, senderId: "me", text: "Haan bilkul! Bohut mast ban raha hai ✨", time: "10:40 AM" },
    { id: 5, senderId: 1, text: "Ye design dekho kaisa hai!", time: "10:42 AM", type: "image", imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500&q=80" },
  ],
  2: [
    { id: 0, type: "date-separator", text: "TODAY" },
    { id: 1, senderId: 2, text: "Design file bhej di hai check karo", time: "09:15 AM", type: "image", imageUrl: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?w=500&q=80" },
  ],
  3: [
    { id: 0, type: "date-separator", text: "YESTERDAY" },
    { id: 1, senderId: 3, text: "New React 19 features are insane!", time: "Yesterday" },
  ],
};