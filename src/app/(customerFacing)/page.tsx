// app/page.tsx
import prisma from '@/lib/prisma';
import ShopByCategory from '@/components/CategoryStrip';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import ProductStrip from '@/components/ProductsStrip';

export default async function HomePage() {
  // Fetch featured products (or latest if none featured)
  const products = await prisma.product.findMany({
    where: { isAvailableForPurchase: true, isFeatured: true },
    orderBy: { createdAt: 'desc' },
    take: 6,
  });

  // If no featured, fallback to latest
  const fallbackProducts =
    products.length > 0
      ? products
      : await prisma.product.findMany({
          where: { isAvailableForPurchase: true },
          orderBy: { createdAt: 'desc' },
          take: 6,
        });

  return (
    <main>
      {/* Hero Section */}
      <HeroSection />

      {/* Shop by Category */}
      <ShopByCategory />

      {/* Featured/New Products */}
      <div className="text-center mt-8">
          <ProductStrip />
          
          <Link
            href="/products"
            className="inline-block underline text-blue-600 font-medium"
          >
            View All Products &rarr;
          </Link>
      </div>
    </main>
  );
}
