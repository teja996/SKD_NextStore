// components/ProductCard.tsx
'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';

export type Product = {
  id: number;
  name: string;
  description: string;
  coverImage: string;
  priceInPaise: number;
}

type ProductCardProps = {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  return (
    <div
      className="bg-white rounded-lg shadow-md hover:shadow-xl transition cursor-pointer"
      onClick={() => router.push(`/products/${product.id}`)}
    >
    <Link href={`/products/${product.id}`} className="block">
      <img src={product.coverImage} alt={product.name} className="w-full h-56 object-cover" />
    </Link>
      <div className="p-4">
        <h2 className="text-xl font-semibold">{product.name}</h2>
        <p className="text-gray-500">{product.description.slice(0, 60)}...</p>
        <div className="flex justify-between items-center mt-4">
          <span className="font-bold text-lg">₹{(product.priceInPaise / 100).toFixed(2)}</span>
          <button
            className="bg-black text-white px-4 py-2 rounded hover:bg-gray-800"
            onClick={(e) => {
              e.stopPropagation();
              // Add to cart logic here (context or localStorage)
              alert('Added to cart!');
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}
