import { Search } from "react-feather";

const SearchBar = () => {
  return (
    <div className="flex gap-3 mt-6">
      <input
        type="text"
        placeholder="Search city..."
        className="
          flex-1
          bg-white/10
          backdrop-blur-lg
          rounded-2xl
          px-5
          py-4
          text-white
          outline-none
        "
      />

      <button
        className="
          bg-blue-500
          hover:bg-blue-600
          px-5
          rounded-2xl
          text-white
        "
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;