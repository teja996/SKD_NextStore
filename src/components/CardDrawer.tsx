// components/CartDrawer.tsx
'use client';

import { useState, useEffect } from 'react';

type CartItem = {
  id: number;
  name: string;
  quantity: number;
};

export default function CartDrawer() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    setCart(JSON.parse(localStorage.getItem('cart') || '[]'));
  }, []);

  const removeFromCart = (id: number) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem('cart', JSON.stringify(updated));
  };

  return (
    <div className="fixed right-0 top-0 w-80 h-full bg-white shadow-lg p-4">
      <h2 className="text-xl font-bold mb-4">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty.</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="flex items-center justify-between mb-3">
            <div>
              <div className="font-semibold">{item.name}</div>
              <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
            </div>
            <button
              className="text-red-500"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
      <a href="/checkout" className="block mt-6 bg-black text-white px-4 py-2 rounded text-center">
        Checkout
      </a>
    </div>
  );
}
