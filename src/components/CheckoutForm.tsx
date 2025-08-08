'use client';

import { useState } from 'react';

export default function CheckoutForm({ onSuccess }) {
  const [form, setForm] = useState({ email: '', address: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const res = await fetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ ...form, cart }),
      headers: { 'Content-Type': 'application/json' },
    });
    setLoading(false);
    if (res.ok) {
      localStorage.removeItem('cart');
      onSuccess?.();
    } else {
      alert('Checkout failed');
    }
  };

  return (
    <form onSubmit={handleCheckout} className="max-w-lg mx-auto flex flex-col gap-4">
      <input
        type="email"
        name="email"
        required
        placeholder="Your Email"
        className="border p-2 rounded"
        value={form.email}
        onChange={handleChange}
      />
      <textarea
        name="address"
        required
        placeholder="Shipping Address"
        className="border p-2 rounded"
        value={form.address}
        onChange={handleChange}
      />
      <button
        type="submit"
        className="bg-black text-white px-4 py-2 rounded mt-4"
        disabled={loading}
      >
        {loading ? 'Placing Order...' : 'Place Order'}
      </button>
    </form>
  );
}
