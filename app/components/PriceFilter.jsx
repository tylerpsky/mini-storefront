'use client';

export default function PriceFilter({ value, onChange }) {
  return (
    <input
      type="number"
      placeholder="Max Price"
      className="border rounded-xl px-3 py-2 w-32"
      value={value}
      onChange={e => onChange(e.target.value)}
    />
  );
}