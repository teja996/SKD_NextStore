// app/orders/track/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OrderTrackPage() {
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const router = useRouter();

  const handleTrack = async (e) => {
    e.preventDefault();
    router.push(`/orders/track/result?email=${email}&code=${code}`);
  };

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">Track Your Order</h1>
      <form onSubmit={handleTrack} className="max-w-md mx-auto flex flex-col gap-4">
        <input
          type="email"
          required
          placeholder="Your Email"
          className="border p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="text"
          required
          placeholder="Order Code"
          className="border p-2 rounded"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
        <button type="submit" className="bg-black text-white px-4 py-2 rounded mt-4">
          Track Order
        </button>
      </form>
    </main>
  );
}
