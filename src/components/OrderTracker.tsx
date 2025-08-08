'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OrderTracker() {
  const [form, setForm] = useState({ email: '', code: '' });
  const router = useRouter();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTrack = (e) => {
    e.preventDefault();
    router.push(`/orders/track/result?email=${form.email}&code=${form.code}`);
  };

  return (
    <form onSubmit={handleTrack} className="max-w-md mx-auto flex flex-col gap-4">
      <input
        type="email"
        name="email"
        required
        placeholder="Your Email"
        className="border p-2 rounded"
        value={form.email}
        onChange={handleChange}
      />
      <input
        type="text"
        name="code"
        required
        placeholder="Order Code"
        className="border p-2 rounded"
        value={form.code}
        onChange={handleChange}
      />
      <button type="submit" className="bg-black text-white px-4 py-2 rounded mt-4">
        Track Order
      </button>
    </form>
  );
}
