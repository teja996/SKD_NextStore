// app/checkout/page.tsx
'use client';

import { useState } from 'react';

export default function CheckoutPage() {
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const res = await fetch('/api/checkout', {
      method: 'POST',
      body: JSON.stringify({ email, address, cart }),
      headers: { 'Content-Type': 'application/json' },
    });
    setLoading(false);
    if (res.ok) {
      setDone(true);
      localStorage.removeItem('cart');
    } else {
      alert('Checkout failed');
    }
  };

  if (done)
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Order Placed!</h1>
        <p>Check your email for order details and tracking code.</p>
      </div>
    );

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Checkout</h1>
      <form onSubmit={handleCheckout} className="max-w-lg mx-auto flex flex-col gap-4">
        <input
          type="email"
          required
          placeholder="Your Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <textarea
          required
          placeholder="Shipping Address"
          className="border p-2 rounded"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded mt-4"
          disabled={loading}
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </button>
      </form>
    </main>
  );
}
