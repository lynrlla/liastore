
const BASE_URL = "https://dummyjson.com";

// Mengambil semua produk
export const getProducts = async () => {
  const response = await fetch(`${BASE_URL}/products?limit=0`);

  if (!response.ok) {
    throw new Error("Gagal mengambil data produk");
  }

  const data = await response.json();
  return data.products;
};

// Mengambil detail produk berdasarkan ID
export const getProductById = async (id) => {
  const response = await fetch(`${BASE_URL}/products/${id}`);

  if (!response.ok) {
    throw new Error("Produk tidak ditemukan");
  }

  return await response.json();
};

// Mengambil daftar kategori
export const getCategories = async () => {
  const response = await fetch(`${BASE_URL}/products/category-list`);

  if (!response.ok) {
    throw new Error("Gagal mengambil kategori");
  }

  return await response.json();
};

// Mencari produk berdasarkan kata kunci
export const searchProducts = async (keyword) => {
  const response = await fetch(
    `${BASE_URL}/products/search?q=${encodeURIComponent(keyword)}`
  );

  if (!response.ok) {
    throw new Error("Gagal mencari produk");
  }

  const data = await response.json();
  return data.products;
};

// Konversi harga USD ke Rupiah
const USD_TO_IDR = 16000;

export const formatRupiah = (price) => {
  const rupiah = price * USD_TO_IDR;

  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(rupiah);
};
