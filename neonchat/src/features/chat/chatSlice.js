import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../../api/axios";

// MESSAGES FETCH KARNA
export const fetchMessages = createAsyncThunk(
  "chat/fetchMessages",
  async (otherUserId, { rejectWithValue }) => {
    try {
      const res = await API.get(`/messages/${otherUserId}`);
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch");
    }
  }
);

// ✅ REAL USERS FETCH KARNA
export const fetchContacts = createAsyncThunk(
  "chat/fetchContacts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await API.get("/users");
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data?.message || "Failed to fetch contacts");
    }
  }
);

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    contacts: [],
    activeContact: null,
    currentMessages: [],
    isTyping: false,
    onlineUsers: [],
  },
  reducers: {
    setActiveContact: (state, action) => {
      state.activeContact = action.payload;
    },
    addMessage: (state, action) => {
      state.currentMessages.push(action.payload);
    },
    setTyping: (state, action) => {
      state.isTyping = action.payload;
    },
    clearMessages: (state) => {
      state.currentMessages = [];
    },
    setOnlineUsers: (state, action) => {
      state.onlineUsers = action.payload;
    },
    // ✅ NEW: Sidebar mein last message aur time update karna
    updateContactLastMessage: (state, action) => {
      const { contactId, text, time } = action.payload;
      const contact = state.contacts.find(c => c.id === contactId);
      if (contact) {
        contact.lastMessage = text;
        contact.time = time;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.currentMessages = action.payload;
      })
      .addCase(fetchContacts.fulfilled, (state, action) => {
        const users = action.payload.map(user => ({
          id: user._id,
          name: user.name,
          avatar: user.avatar,
          mood: "available",
          lastMessage: "",
          time: ""
        }));
        state.contacts = users;
      });
  },
});

export const { setActiveContact, addMessage, setTyping, clearMessages, setOnlineUsers, updateContactLastMessage } = chatSlice.actions;
export default chatSlice.reducer;