'use client';

export default function ProductCard({ product, addToCart }) {
  const { name, price, stock, category } = product;
  const outOfStock = stock <= 0;

  return (
    <div className="border rounded-2xl p-4 shadow-sm bg-white flex flex-col justify-between">
      <div>
        <h2 className="font-semibold text-lg">{name}</h2>
        <p className="text-sm text-gray-500">{category}</p>
        <p className="text-xl font-bold mt-2">${price}</p>
        <p className={`text-sm mt-1 ${outOfStock ? "text-red-500" : "text-green-600"}`}>
          {outOfStock ? "Out of stock" : `In stock: ${stock}`}
        </p>
      </div>
      <button
        className={`mt-4 py-2 px-4 rounded-xl font-medium ${
          outOfStock
            ? "bg-gray-300 cursor-not-allowed"
            : "bg-blue-600 hover:bg-blue-700 text-white"
        }`}
        onClick={() => addToCart(product)}
        disabled={outOfStock}
      >
        Add to Cart
      </button>
    </div>
  );
}