
import { Search } from "lucide-react";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className="search-box">
      <Search size={20} />
      <input
        type="text"
        placeholder="Cari produk favoritmu..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Cari produk"
      />
    </div>
  );
};

export default SearchBar;
