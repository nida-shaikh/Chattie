import { useState } from "react";
import { Settings, LogOut } from "lucide-react";
import { useSelector, useDispatch } from "react-redux"; // ✅ NEW
import { logout } from "../../features/auth/authSlice"; // ✅ Auth Slice
import EditProfileModal from "./EditProfileModal";

const UserProfile = () => {
  const dispatch = useDispatch();
  const currentUser = useSelector((state) => state.auth.currentUser); // ✅ User data lo
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="p-4 border-t border-white/5 bg-neon-panel/50 backdrop-blur-xl flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-1 rounded-lg transition" onClick={() => setIsModalOpen(true)}>
          <div className="relative">
            <img 
              src={currentUser?.avatar} 
              alt="Me" 
              className="w-10 h-10 rounded-full bg-gray-700 border-2 border-neon-purple/50" 
            />
            <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-neon-panel"></span>
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">{currentUser?.name}</h3>
            <p className="text-[10px] text-neon-cyan/80">🟢 Online</p>
          </div>
        </div>
        
        <div className="flex items-center gap-3 text-gray-400">
          <button className="hover:text-neon-purple transition"><Settings size={18} /></button>
          <button onClick={() => dispatch(logout())} className="hover:text-red-400 transition" title="Logout & Clear Data"> 
            <LogOut size={18} /> {/* ✅ Logout ab Redux se hoga */}
          </button>
        </div>
      </div>

      <EditProfileModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </>
  );
};

export default UserProfile;