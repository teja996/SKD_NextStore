// app/products/page.tsx
"use client";

import ProductList from '@/components/ProductList';
import prisma from '@/lib/prisma';
import { useState, useMemo } from "react";

export default async function ProductsPage() {
  // Fetch products from API
  const products = await prisma.product.findMany({
    where: { name: { not: undefined } },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Shop All</h1>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search products..."
          className="border rounded px-3 py-2 w-full md:w-80"
          // You will need to implement client-side filtering or a server action to handle search
          // Example: onChange={handleSearchChange}
          disabled
        />
        {/* Implement search and sort handlers */}
        {/* These handlers are client-side, so we need to use useState and useEffect */}
        {/* Add this code above the return statement: */}
        {/* 
        "use client";
        */}

        {/* In the component: */}
        {/* 
        const [search, setSearch] = useState("");
        const [sort, setSort] = useState("latest");

        const filteredProducts = useMemo(() => {
          let filtered = products.filter((p) =>
            p.name.toLowerCase().includes(search.toLowerCase())
          );
          if (sort === "priceLow") {
            filtered = filtered.sort((a, b) => a.price - b.price);
          } else if (sort === "priceHigh") {
            filtered = filtered.sort((a, b) => b.price - a.price);
          } else {
            filtered = filtered.sort((a, b) =>
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          }
          return filtered;
        }, [products, search, sort]);
        */}

        {/* Then update the input/select and ProductList: */}
        {/* 
        <input
          type="text"
          placeholder="Search products..."
          className="border rounded px-3 py-2 w-full md:w-80"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        ...
        <select
          className="border rounded px-3 py-2 w-full md:w-56"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="latest">Sort by: Latest</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
        ...
        <ProductList products={filteredProducts} />
        */}

        {/* For your placeholder, add nothing here, as the handlers are implemented above */}
        {/* Sort Feature */}
        <select
          className="border rounded px-3 py-2 w-full md:w-56"
          // You will need to implement client-side sorting or a server action to handle sort
          // Example: onChange={handleSortChange}
          disabled
          defaultValue="latest"
        >
          <option value="latest">Sort by: Latest</option>
          <option value="priceLow">Price: Low to High</option>
          <option value="priceHigh">Price: High to Low</option>
        </select>
      </div>
      <ProductList products={products} />
    </main>
  );
}
