'use client';

export default function CartSummary({ cart, onDecrement, onReset }) {
  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.qty * i.price, 0);

  return (
    <div className="border-t pt-4 mt-6 text-center">
      <h3 className="text-lg font-semibold">🛒 Cart Summary</h3>
      {cart.length === 0 ? (
        <p className="text-gray-500 mt-2">Your cart is empty.</p>
      ) : (
        <>
          <ul className="mt-2 space-y-1">
            {cart.map(item => (
              <li key={item.id} className="flex justify-center gap-2">
                <span>{item.name} x {item.qty}</span>
                <button
                  className="text-red-500 hover:text-red-700"
                  onClick={() => onDecrement(item.id)}
                >
                  −
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-medium">
            Total: <span className="font-bold">${totalPrice}</span> ({totalItems} items)
          </p>
          <button
            onClick={onReset}
            className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl"
          >
            Reset Cart
          </button>
        </>
      )}
    </div>
  );
}