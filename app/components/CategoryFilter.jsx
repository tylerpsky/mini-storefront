'use client';

export default function CategoryFilter({ value, onChange }) {
  const categories = ["All", "Electronics", "Furniture", "Clothing"];

  return (
    <select
      className="border rounded-xl px-3 py-2"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {categories.map(cat => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
}