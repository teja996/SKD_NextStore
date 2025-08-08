// app/api/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { v4 as uuidv4 } from 'uuid';

export async function POST(req: NextRequest) {
  const { email, address, cart } = await req.json();
  if (!email || !address || !cart || cart.length === 0) {
    return NextResponse.json({ error: 'Invalid data' }, { status: 400 });
  }

  // Calculate total
  let total = 0;
  for (const item of cart) {
    total += item.priceInPaise * item.quantity;
  }

  // Create order and order items
  const trackingCode = uuidv4().slice(0, 8); // Short code
  const order = await prisma.order.create({
    data: {
      email,
      pricePaidInPaise: total,
      trackingCode,
      items: {
        create: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.priceInPaise / 100,
        })),
      },
    },
  });

  // TODO: Send email with trackingCode to user

  return NextResponse.json({ orderId: order.id, trackingCode });
}
