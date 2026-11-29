
import { Search } from "lucide-react";

const EmptyState = ({
  title = "Produk tidak ditemukan",
  message = "Coba gunakan kata kunci atau kategori lainnya.",
}) => {
  return (
    <div className="empty-products">
      <Search size={35} />
      <h3>{title}</h3>
      <p>{message}</p>
    </div>
  );
};

export default EmptyState;
