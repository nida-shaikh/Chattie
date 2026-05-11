const moodColors = {
  available: "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]",
  busy: "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]",
  gaming: "bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]",
};

const MoodRing = ({ mood, children }) => {
  return (
    <div className="relative inline-block">
      {children}
      <span
        className={`absolute bottom-0 right-0 block h-3 w-3 rounded-full border-2 border-neon-panel ${moodColors[mood]}`}
      />
    </div>
  );
};

export default MoodRing;