
import { Link } from "react-router-dom";
import {
  Heart,
  Eye,
  Star,
  Pencil,
  Trash2,
} from "lucide-react";

import { formatRupiah } from "../services/productService";

const formatLocalRupiah = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
};

const ProductCard = ({
  product,
  category,
  favorite,
  onWishlist,
  onDelete,
  showManageActions = false,
}) => {
  const price = product.isMine
    ? formatLocalRupiah(product.price)
    : formatRupiah(product.price);

  return (
    <article className="product-card">
      <div className="product-image">
        <img
          src={product.thumbnail || product.images?.[0]}
          alt={product.title}
        />

        <span className="product-category">{category}</span>

        {showManageActions && product.isMine && (
          <div className="product-manage-buttons">
            <Link
              to={`/kelola-produk?edit=${encodeURIComponent(product.id)}`}
              className="product-edit-button"
              aria-label="Edit produk"
              title="Edit produk"
            >
              <Pencil size={17} />
            </Link>

            <button
              type="button"
              className="product-delete-button"
              onClick={onDelete}
              aria-label="Hapus produk"
              title="Hapus produk"
            >
              <Trash2 size={17} />
            </button>
          </div>
        )}

        <button
          type="button"
          className={`favorite-button ${
            favorite ? "favorite-active" : ""
          }`}
          onClick={onWishlist}
          aria-label={
            favorite
              ? "Hapus dari wishlist"
              : "Tambahkan ke wishlist"
          }
        >
          <Heart
            size={20}
            fill={favorite ? "currentColor" : "none"}
          />
        </button>
      </div>

      <div className="product-info">
        <h3>{product.title}</h3>

        <div className="product-bottom">
          <div>
            <p className="product-price">{price}</p>

            <span className="product-rating">
              <Star size={14} fill="currentColor" />
              {Number(product.rating || 0).toFixed(2)}
            </span>
          </div>

          <Link
            to={`/produk/${product.id}`}
            className="detail-button"
          >
            <Eye size={16} />
            Detail
          </Link>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
