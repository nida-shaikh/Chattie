import { useState } from "react";
import { Play, Pause } from "lucide-react";

const VoiceMessage = ({ isMine, isSecretMode }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  // Random bars for waveform effect
  const bars = Array.from({ length: 20 }, () => Math.random() * 100);

  return (
    <div className={`flex items-center gap-3 min-w-[250px] p-2 rounded-xl backdrop-blur-xl border ${
      isMine 
        ? isSecretMode ? "bg-red-600/10 border-red-500/20" : "bg-neon-purple/10 border-neon-purple/20" 
        : "glass"
    }`}>
      <button
        onClick={() => setIsPlaying(!isPlaying)}
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-all ${
          isMine ? "bg-white/10 hover:bg-white/20" : "bg-neon-cyan/10 hover:bg-neon-cyan/20"
        }`}
      >
        {isPlaying ? (
          <Pause size={18} className={isMine ? "text-white" : "text-neon-cyan"} />
        ) : (
          <Play size={18} className={isMine ? "text-white ml-0.5" : "text-neon-cyan ml-0.5"} />
        )}
      </button>

      <div className="flex items-center gap-[2px] flex-1 h-8">
        {bars.map((height, i) => (
          <div
            key={i}
            className={`w-[3px] rounded-full transition-all duration-300 ${
              isPlaying ? "animate-pulse" : ""
            } ${
              isMine ? "bg-purple-300/60" : "bg-gray-400/60"
            }`}
            style={{ height: `${height}%` }}
          ></div>
        ))}
      </div>

      <span className="text-[10px] text-gray-400 shrink-0">0:12</span>
    </div>
  );
};

export default VoiceMessage;