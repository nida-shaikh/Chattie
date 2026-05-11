import { useState } from "react";
import { motion } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { registerUser, loginUser } from "../features/auth/authSlice";
import { MessageCircle } from "lucide-react"; // ✅ Changed Icon

const avatars = [
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Neon1",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Cyber2",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Future3",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Glitch4",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Matrix5",
  "https://api.dicebear.com/7.x/avataaars/svg?seed=Hacker6",
];

const Welcome = () => {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(avatars[0]);

  const handleRegister = (e) => {
    e.preventDefault();
    dispatch(registerUser({ name, email, password }));
  };

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(loginUser({ email, password }));
  };

  return (
    <div className="h-screen w-screen bg-neon-dark flex items-center justify-center relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/30 rounded-full blur-[150px]"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/20 rounded-full blur-[150px]"></div>

      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="glass bg-neon-panel/50 rounded-3xl p-8 w-[450px] z-10 border border-white/10 shadow-2xl"
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <MessageCircle className="text-neon-cyan" size={28} /> {/* ✅ New Icon */}
          <h1 className="text-3xl font-black tracking-tighter bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan text-transparent bg-clip-text">
            Chattie {/* ✅ Name Changed */}
          </h1>
        </div>

        <p className="text-gray-400 text-center text-sm mb-6">Enter the Grid. Create your identity.</p>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-sm px-4 py-2 rounded-lg mb-4 text-center">
            {error}
          </div>
        )}

        <form className="space-y-4">
          <div className="flex justify-center gap-3 flex-wrap">
            {avatars.map((avatar) => (
              <img key={avatar} src={avatar} alt="avatar" onClick={() => setSelectedAvatar(avatar)}
                className={`w-12 h-12 rounded-full cursor-pointer transition-all ${selectedAvatar === avatar ? "border-2 border-neon-cyan scale-110 shadow-[0_0_15px_rgba(6,182,212,0.5)]" : "border-2 border-transparent opacity-60 hover:opacity-100"}`}
              />
            ))}
          </div>

          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name" className="w-full glass bg-neon-surface px-4 py-2.5 rounded-xl text-white text-sm outline-none focus:border-neon-cyan" required />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full glass bg-neon-surface px-4 py-2.5 rounded-xl text-white text-sm outline-none focus:border-neon-cyan" required />
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password (min 6 chars)" className="w-full glass bg-neon-surface px-4 py-2.5 rounded-xl text-white text-sm outline-none focus:border-neon-cyan" required />

          <button 
            type="submit" 
            onClick={handleRegister}
            disabled={loading}
            className="w-full py-3 bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-bold text-lg rounded-xl hover:opacity-90 disabled:opacity-50 shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center gap-2"
          >
            {loading ? "Connecting..." : "Initialize"} <MessageCircle size={18} />
          </button>

          <button 
            type="button"
            onClick={handleLogin}
            className="w-full py-3 border border-neon-cyan text-neon-cyan font-bold text-lg rounded-xl hover:bg-neon-cyan/10 transition flex items-center justify-center gap-2"
          >
            Already Initialized? Login
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Welcome;