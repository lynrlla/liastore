import { Link } from "react-router-dom";
import { Heart, ShoppingBag } from "lucide-react";

import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

const getWishlistCategory = (product) => {
  if (product.isMine) {
    return product.category === "fashion" ? "Fashion" : "Beauty";
  }

  const fashionCategories = [
    "fashion",
    "mens-shirts",
    "mens-shoes",
    "mens-watches",
    "sunglasses",
    "tops",
    "womens-bags",
    "womens-dresses",
    "womens-jewellery",
    "womens-shoes",
  ];

  return fashionCategories.includes(product.category)
    ? "Fashion"
    : "Beauty";
};

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <div className="wishlist-page">
      <section className="catalog-heading">
        <span className="welcome-label">MY FAVORITES</span>
        <h1>Wishlist</h1>
        <p>Kumpulan produk favorit yang kamu sukai di LiaStore.</p>
      </section>

      <section className="wishlist-content">
        <div className="wishlist-heading">
          <div>
            <h2>Produk Favoritku</h2>
            <p>{wishlist.length} produk tersimpan</p>
          </div>
          <Heart size={25} />
        </div>

        {wishlist.length === 0 ? (
          <div className="wishlist-empty">
            <Heart size={45} />
            <h3>Wishlist masih kosong</h3>
            <p>
              Yuk, temukan produk favoritmu dan simpan dengan
              menekan ikon hati!
            </p>
            <Link to="/produk" className="wishlist-shop-button">
              <ShoppingBag size={17} />
              Jelajahi Produk
            </Link>
          </div>
        ) : (
          <div className="catalog-grid">
            {wishlist.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                category={getWishlistCategory(product)}
                favorite={true}
                onWishlist={() => removeFromWishlist(product.id)}
                showManageActions={false}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Wishlist;
