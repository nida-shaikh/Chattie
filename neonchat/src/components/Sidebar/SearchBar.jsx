import { Search } from "lucide-react";
import { useDispatch } from "react-redux";
import { setSearchQuery } from "../../features/ui/uiSlice";

const SearchBar = () => {
  const dispatch = useDispatch();

  return (
    <div className="p-3">
      <div className="flex items-center bg-neon-surface rounded-xl px-4 py-2 border border-transparent focus-within:border-neon-cyan focus-within:shadow-neon-cyan transition-all">
        <Search size={18} className="text-gray-400 mr-3" />
        <input
          type="text"
          onChange={(e) => dispatch(setSearchQuery(e.target.value))}
          placeholder="Search or start new chat"
          className="bg-transparent outline-none text-white text-sm w-full placeholder-gray-500"
        />
      </div>
    </div>
  );
};

export default SearchBar;