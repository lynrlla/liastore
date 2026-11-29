import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useMyProducts } from "../context/ProductContext";
import { PlusCircle, Trash2, Pencil, X } from "lucide-react";

const ManageProducts = () => {
  const { myProducts, addProduct, editProduct, deleteProduct } =
    useMyProducts();

  const [form, setForm] = useState({
    title: "",
    price: "",
    category: "beauty",
    thumbnail: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  const resetForm = () => {
    setForm({
      title: "",
      price: "",
      category: "beauty",
      thumbnail: "",
      description: "",
    });
    setEditingId(null);
    setSearchParams((params) => {
      const newParams = new URLSearchParams(params);
      newParams.delete("edit");
    return newParams;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim() || !form.thumbnail.trim() ||
        !form.price || Number(form.price) <= 0) {
      alert("Lengkapi nama, harga, dan URL foto dengan benar.");
      return;
    }

    const productData = {
      ...form,
      price: Number(form.price),
      description: form.description.trim(),
    };

    if (editingId) {
      editProduct(editingId, productData);
    } else {
      addProduct(productData);
    }

    resetForm();
    alert("Produk berhasil disimpan!");
  };

  const handleEdit = (product) => {
    setEditingId(product.id);
    setForm({
      title: product.title,
      price: String(product.price),
      category: product.category,
      thumbnail: product.thumbnail,
      description: product.description || "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
  const editId = searchParams.get("edit");

  if (!editId) return;

  const product = myProducts.find(
    (item) => String(item.id) === editId
  );

  if (product) {
    handleEdit(product);
  }
}, [searchParams, myProducts]);

  const handleDelete = (id) => {
    if (window.confirm("Yakin ingin menghapus produk ini?")) {
      deleteProduct(id);
    }
  };

  return (
    <div className="manage-page">
      <section className="catalog-heading">
        <span className="welcome-label">MY COLLECTION</span>
        <h1>Kelola Produk</h1>
        <p>Tambahkan dan atur koleksi produk pribadimu.</p>
      </section>

      <section className="manage-form-card">
        <div className="manage-form-heading">
          <h2>{editingId ? "Edit Produk" : "Tambah Produk Baru"}</h2>
          {editingId && (
            <button type="button" onClick={resetForm}>
              <X size={18} /> Batal
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="manage-form">
          <label>
            Nama Produk
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              placeholder="Nama produk"
            />
          </label>

          <label>
            Harga (Rupiah)
            <input
              required
              type="number"
              min="1"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              placeholder="150000"
            />
          </label>

          <label>
            Kategori
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="beauty">Beauty</option>
              <option value="fashion">Fashion</option>
            </select>
          </label>

          <label>
            URL Foto Produk
            <input
              required
              type="url"
              value={form.thumbnail}
              onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              placeholder="https://contoh.com/foto.jpg"
            />
          </label>

          <label className="full-width">
            Deskripsi Produk
            <textarea
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Deskripsi produk..."
            />
          </label>

          <button type="submit" className="primary-button">
            <PlusCircle size={18} />
            {editingId ? "Simpan Perubahan" : "Tambah Produk"}
          </button>
        </form>
      </section>

      <section className="my-products-section">
        <h2>Produk Milikku ({myProducts.length})</h2>

        {myProducts.length === 0 ? (
          <p>Belum ada produk pribadi.</p>
        ) : (
          <div className="catalog-grid">
            {myProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.thumbnail} alt={product.title} />
                </div>

                <div className="product-info">
                  <h3>{product.title}</h3>
                  
                 <p className="product-price">
                    {new Intl.NumberFormat("id-ID", {
                    style: "currency",
                    currency: "IDR",
                    maximumFractionDigits: 0,
                   }).format(product.price)}
                </p>

                  <div className="manage-actions">
                    <button type="button" onClick={() => handleEdit(product)}>
                      <Pencil size={16} /> Edit
                    </button>
                    <button type="button" onClick={() => handleDelete(product.id)}>
                      <Trash2 size={16} /> Hapus
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default ManageProducts;
