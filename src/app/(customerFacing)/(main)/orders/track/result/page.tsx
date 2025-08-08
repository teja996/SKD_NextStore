// app/orders/track/result/page.tsx
import prisma from '@/lib/prisma';

export default async function OrderTrackResultPage({ searchParams }) {
  const { email, code } = searchParams;

  if (!email || !code)
    return <div className="container mx-auto px-4 py-8">Invalid tracking info.</div>;

  const order = await prisma.order.findFirst({
    where: { email, trackingCode: code },
    include: { items: { include: { product: true } } },
  });

  if (!order)
    return <div className="container mx-auto px-4 py-8">Order not found or invalid code.</div>;

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">Order Status</h1>
      <div className="mb-2">Status: <b>{order.status}</b></div>
      <div>Placed on: {new Date(order.createdAt).toLocaleString()}</div>
      <h2 className="mt-6 mb-2 font-semibold">Items:</h2>
      <ul>
        {order.items.map((item) => (
          <li key={item.id} className="mb-2">
            {item.product.name} &times; {item.quantity}
          </li>
        ))}
      </ul>
    </main>
  );
}
