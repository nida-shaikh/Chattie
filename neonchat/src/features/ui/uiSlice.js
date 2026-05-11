import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isSidebarOpen: false,
  isInfoOpen: false,
  isSecretMode: false,
  searchQuery: "",
  viewImage: null,
  replyingTo: null,
  chatWallpaper: "default", // ✅ NEW: 'default', 'cyber', 'nature'
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    toggleSidebar: (state) => { state.isSidebarOpen = !state.isSidebarOpen; },
    setSidebarOpen: (state, action) => { state.isSidebarOpen = action.payload; },
    toggleInfoPanel: (state) => { state.isInfoOpen = !state.isInfoOpen; },
    setInfoPanel: (state, action) => { state.isInfoOpen = action.payload; },
    toggleSecretMode: (state) => { state.isSecretMode = !state.isSecretMode; },
    setSearchQuery: (state, action) => { state.searchQuery = action.payload; },
    setViewImage: (state, action) => { state.viewImage = action.payload; },
    setReplyingTo: (state, action) => { state.replyingTo = action.payload; },
    // ✅ NEW
    setChatWallpaper: (state, action) => { state.chatWallpaper = action.payload; },
  },
});

export const { 
  toggleSidebar, setSidebarOpen, 
  toggleInfoPanel, setInfoPanel, 
  toggleSecretMode, setSearchQuery, 
  setViewImage, setReplyingTo, setChatWallpaper // ✅ Exported
} = uiSlice.actions;

export default uiSlice.reducer;