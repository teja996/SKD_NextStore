"use client";
import * as React from "react";
import { PriceDisplay } from "./product_ui/PriceDisplay";
import { StarRating } from "./product_ui/StarRating";
import { ColorSelector } from "./product_ui/ColorSelector";
import { SizeSelector } from "./product_ui/SizeSelector";
import { ShippingInfo } from "./product_ui/ShippingInfo";
import { ProductDescription } from "./product_ui/ProductDescription";
import { ProductDetails } from "./product_ui/ProductDetails";

export function ProductInfo() {
  return (
    <div className="w-96 min-w-60">
      <header className="pb-4 w-full border-b border-solid border-b-stone-100">
        <nav className="text-xs tracking-wide leading-none text-neutral-500">
          Men / Outerwear - Jackets & Coats
        </nav>
        <div className="flex gap-2.5 items-start mt-1 w-full text-2xl">
          <h1 className="flex-1 shrink leading-8 text-black basis-0">
            The ReWool® Oversized Shirt Jacket
          </h1>
          <PriceDisplay originalPrice="$238" currentPrice="$167" />
        </div>
        <StarRating rating={5.0} reviewCount={2} />
      </header>

      <ColorSelector />
      <SizeSelector />

      <div className="flex flex-col justify-center py-8 w-full text-sm tracking-widest leading-tight text-center text-white">
        <button className="flex gap-2.5 justify-center items-center py-3 w-full bg-neutral-800 hover:bg-neutral-700 transition-colors">
          <span className="self-stretch my-auto text-white">
            ADD TO BAG
          </span>
        </button>
      </div>

      <ShippingInfo />
      <ProductDescription />
      <ProductDetails />
    </div>
  );
}
