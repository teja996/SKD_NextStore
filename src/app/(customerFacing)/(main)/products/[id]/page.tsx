// "use client";

import prisma from "@/lib/prisma";
import { notFound } from "next/navigation";
// import ProductDetails from "@/components/ProductDetails";
import * as React from "react";
import { ProductImageGallery } from "@/components/ProductImageGallery";
import { ProductInfo } from "@/components/ProductInfo";


interface ProductDetailPageProps {
  params: { id: string };
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const product = await prisma.product.findUnique({
    where: { id: Number(params.id) },
  });

  if (!product) return notFound();

  // return <ProductDetails product={product} />;
  return (
    <section className="flex flex-wrap gap-6 items-start px-20 py-8 max-md:px-5">
      <ProductImageGallery />
      <ProductInfo />
    </section>
  );
}
