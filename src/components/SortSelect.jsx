
const SortSelect = ({ value, onChange }) => {
  return (
    <select
      aria-label="Urutkan produk"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="default">Urutkan: Default</option>
      <option value="name">Nama A - Z</option>
      <option value="price-low">Harga Terendah</option>
      <option value="price-high">Harga Tertinggi</option>
      <option value="rating">Rating Tertinggi</option>
    </select>
  );
};

export default SortSelect;
