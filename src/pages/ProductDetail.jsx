
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Heart, Star, ShoppingBag } from "lucide-react";

import { getProductById, formatRupiah } from "../services/productService";
import { useMyProducts } from "../context/ProductContext";
import { useWishlist } from "../context/WishlistContext";

const formatLocalRupiah = (price) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
};

const ProductDetail = () => {
  const { id } = useParams();
  const { myProducts } = useMyProducts();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const localProduct = myProducts.find(
    (item) => String(item.id) === String(id)
  );

  useEffect(() => {
    let isActive = true;

    const fetchProduct = async () => {
      setLoading(true);
      setError("");

      if (localProduct) {
        setProduct(localProduct);
        setLoading(false);
        return;
      }

      try {
        const result = await getProductById(id);

        if (isActive) {
          setProduct(result);
        }
      } catch (err) {
        if (isActive) {
          setError("Produk tidak ditemukan atau gagal dimuat.");
          setProduct(null);
        }
      } finally {
        if (isActive) {
          setLoading(false);
        }
      }
    };

    fetchProduct();

    return () => {
      isActive = false;
    };
  }, [id, localProduct]);

  if (loading) {
    return <div className="detail-status">Memuat detail produk...</div>;
  }

  if (error || !product) {
    return (
      <div className="detail-status">
        <h2>Produk tidak ditemukan</h2>
        <p>{error}</p>
        <Link to="/produk" className="detail-back-button">
          <ArrowLeft size={17} /> Kembali ke Katalog
        </Link>
      </div>
    );
  }

  const favorite = isInWishlist(product.id);
  const image = product.thumbnail || product.images?.[0];

  const price = product.isMine
    ? formatLocalRupiah(product.price)
    : formatRupiah(product.price);

  const handleWishlist = () => {
    if (favorite) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <div className="product-detail-page">
      <Link to="/produk" className="detail-back-button">
        <ArrowLeft size={18} />
        Kembali ke Katalog
      </Link>

      <section className="detail-content">
        <div className="detail-image-wrapper">
          <img src={image} alt={product.title} />
        </div>

        <div className="detail-information">
          <span className="detail-category">
            {product.isMine
              ? product.category === "fashion"
                ? "Fashion"
                : "Beauty"
              : product.category}
          </span>

          <h1>{product.title}</h1>

          <p className="detail-price">{price}</p>

          <div className="detail-rating">
            <Star size={18} fill="currentColor" />
            <span>{Number(product.rating || 0).toFixed(2)}</span>
            {product.stock !== undefined && (
              <span className="detail-stock">
                Stok: {product.stock}
              </span>
            )}
          </div>

          <div className="detail-description">
            <h3>Deskripsi Produk</h3>
            <p>
              {product.description ||
                "Belum ada deskripsi untuk produk ini."}
            </p>
          </div>

          <button
            type="button"
            className="detail-wishlist-button"
            onClick={handleWishlist}
          >
            <Heart
              size={19}
              fill={favorite ? "currentColor" : "none"}
            />
            {favorite
              ? "Hapus dari Wishlist"
              : "Tambahkan ke Wishlist"}
          </button>

          <div className="detail-note">
            <ShoppingBag size={18} />
            <span>Temukan produk favoritmu di LiaStore.</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
