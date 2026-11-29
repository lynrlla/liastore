import { useSearchParams } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { useWishlist } from "../context/WishlistContext";
import { useMyProducts } from "../context/ProductContext";
import ProductCard from "../components/ProductCard";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortSelect from "../components/SortSelect";
import Pagination from "../components/Pagination";
import EmptyState from "../components/EmptyState";

import {
  Search,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const getMainCategory = (category) => {
  const beautyCategories = ["beauty", "fragrances", "skin-care"];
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

  if (beautyCategories.includes(category)) return "Beauty";
  if (fashionCategories.includes(category)) return "Fashion";

  return null;
};

const Products = () => {
  const { products, loading, error } = useProducts();
  const { myProducts, deleteProduct } = useMyProducts();
  const { addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();

  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get("q") || "";
  const category = searchParams.get("kategori") || "Semua";
  const sort = searchParams.get("sort") || "default";
  const currentPage = Math.max(
    1,
    Number(searchParams.get("page")) || 1
  );

  const productsPerPage = 9;

  // Gabungkan produk API dan produk milik sendiri
  const allProducts = [
    ...products,
    ...myProducts,
  ];

  const updateParams = (key, value) => {
    const newParams = new URLSearchParams(searchParams);

    if (
      value === "" ||
      value === "Semua" ||
      value === "default" ||
      value === 1
    ) {
      newParams.delete(key);
    } else {
      newParams.set(key, String(value));
    }

    if (key !== "page") {
      newParams.delete("page");
    }

    setSearchParams(newParams);
  };

  const filteredProducts = allProducts
    .filter((product) => getMainCategory(product.category) !== null)
    .filter((product) => {
      const mainCategory = getMainCategory(product.category);

      const matchesCategory =
        category === "Semua" || mainCategory === category;

      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sort) {
      case "price-low":
        return a.price - b.price;
      case "price-high":
        return b.price - a.price;
      case "name":
        return a.title.localeCompare(b.title);
      case "rating":
        return b.rating - a.rating;
      default:
        return 0;
    }
  });

  const totalPages = Math.ceil(
    sortedProducts.length / productsPerPage
  );

  const safePage = Math.min(
    currentPage,
    Math.max(totalPages, 1)
  );

  const startIndex = (safePage - 1) * productsPerPage;

  const displayedProducts = sortedProducts.slice(
    startIndex,
    startIndex + productsPerPage
  );

  const handleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleDelete = (product) => {
    const confirmed = window.confirm(
      `Yakin ingin menghapus "${product.title}"?`
    );

    if (confirmed) {
      deleteProduct(product.id);
    }
  };

  return (
    <div className="products-page">
      <section className="catalog-heading">
        <span className="welcome-label">LIASTORE COLLECTION</span>
        <h1>Katalog Produk</h1>
        <p>
          Temukan berbagai pilihan Beauty dan Fashion
          yang sesuai dengan gayamu.
        </p>
      </section>

      <section className="catalog-controls">
       <SearchBar
          value={search}
          onChange={(value) => updateParams("q", value)}
        />

        <CategoryFilter
  value={category}
  onChange={(value) => updateParams("kategori", value)}
/>

        <SortSelect
          value={sort}
          onChange={(value) => updateParams("sort", value)}
        />
      </section>

      <section className="catalog-results">
        <div className="catalog-result-heading">
          <div>
            <h2>Semua Koleksi</h2>
            <p>Temukan produk pilihan dari LiaStore.</p>
          </div>

          <span>{sortedProducts.length} produk ditemukan</span>
        </div>

        {loading && (
          <p className="status-message">Memuat produk...</p>
        )}

        {error && (
          <p className="status-message">
            Gagal mengambil produk: {error}
          </p>
        )}

        {!loading && !error && sortedProducts.length === 0 && (
          <EmptyState />
      )}

        {!loading && !error && sortedProducts.length > 0 && (
          <div className="catalog-grid">
{displayedProducts.map((product) => {
  const favorite = isInWishlist(product.id);

  return (
    <ProductCard
      key={product.id}
      product={product}
      category={getMainCategory(product.category)}
      favorite={favorite}
      onWishlist={() => handleWishlist(product)}
      onDelete={() => handleDelete(product)}
      showManageActions={true}
    />
  );
})}
          </div>
        )}

        {!loading && !error && (
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => updateParams("page", page)}
          />
    )}
      </section>
    </div>
  );
};

export default Products;
