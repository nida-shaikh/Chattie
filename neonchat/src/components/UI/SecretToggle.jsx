import { useSelector, useDispatch } from "react-redux"; // ✅ NEW
import { toggleSecretMode } from "../../features/ui/uiSlice"; // ✅ Action import kiya

const SecretToggle = () => {
  const dispatch = useDispatch();
  const isSecretMode = useSelector((state) => state.ui.isSecretMode); // ✅ State lo

  return (
    <div className="flex items-center gap-2 text-xs">
      <span className={`transition-colors ${isSecretMode ? "text-red-400" : "text-gray-400"}`}>
        Secret Mode
      </span>
      <button
        onClick={() => dispatch(toggleSecretMode())} // ✅ Action dispatch karo
        className={`w-10 h-5 rounded-full relative transition-colors duration-300 ${
          isSecretMode ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" : "bg-gray-600"
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 bg-white w-4 h-4 rounded-full transition-transform duration-300 ${
            isSecretMode ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
};

export default SecretToggle;