
const CategoryFilter = ({ value, onChange }) => {
  return (
    <select
      aria-label="Filter kategori"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      <option value="Semua">Semua Kategori</option>
      <option value="Beauty">Beauty</option>
      <option value="Fashion">Fashion</option>
    </select>
  );
};

export default CategoryFilter;
