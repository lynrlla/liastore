
import { Link } from "react-router-dom";
import useProducts from "../hooks/useProducts";
import { formatRupiah } from "../services/productService";

const Dashboard = () => {
  const { products, loading, error } = useProducts();

  return (
    <div className="dashboard">
      {/* Banner utama */}
      <section className="welcome-section">
        <div className="welcome-content">
          <span className="welcome-label">
            LIASTORE COLLECTION
          </span>

          <h1>
            Temukan Pilihan
            <br />
            Favoritmu di Sini.
          </h1>

          <p>
            Berbagai pilihan Beauty dan Fashion
            untuk melengkapi kebutuhan dan gayamu.
          </p>

          <Link to="/produk" className="primary-button">
            Jelajahi Koleksi
          </Link>
        </div>

        <div className="welcome-decoration">
          <span>Beauty</span>
          <span>&</span>
          <span>Fashion</span>
        </div>
      </section>

      {/* Ringkasan */}
      <section className="stats-section">
        <div className="stat-card">
          <span className="stat-number">
            {loading ? "..." : products.length}
          </span>
          <div>
            <h3>Total Produk</h3>
            <p>Koleksi tersedia</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-symbol">♡</span>
          <div>
            <h3>Wishlist</h3>
            <p>Simpan produk favorit</p>
          </div>
        </div>

        <div className="stat-card">
          <span className="stat-symbol">＋</span>
          <div>
            <h3>Koleksi Pribadi</h3>
            <p>Tambahkan produk sendiri</p>
          </div>
        </div>
      </section>

      {/* Produk pilihan */}
      <section className="featured-section">
        <div className="section-heading">
          <div>
            <span className="section-label">OUR COLLECTION</span>
            <h2>Produk Pilihan</h2>
            <p>Jelajahi beberapa produk dari LiaStore.</p>
          </div>

          <Link to="/produk" className="view-all-link">
            Lihat Semua →
          </Link>
        </div>

        {loading && (
          <p className="status-message">Memuat produk...</p>
        )}

        {error && (
          <p className="status-message">
            Gagal mengambil data: {error}
          </p>
        )}

        {!loading && !error && products.length === 0 && (
          <p className="status-message">
            Belum ada produk tersedia.
          </p>
        )}

        {!loading && !error && (
          <div className="product-preview-grid">
            {products.slice(0, 4).map((product) => (
              <Link
                to={`/produk/${product.id}`}
                className="preview-card"
                key={product.id}
              >
                <div className="preview-image">
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                  />
                </div>

                <div className="preview-info">
                  <h3>{product.title}</h3>
                  <p>{formatRupiah(product.price)}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
