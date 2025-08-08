"use client";
import * as React from "react";

export function SizeSelector() {
  const [selectedSize, setSelectedSize] = React.useState<string | null>(null);
  const sizes = ["XS", "S", "M", "L", "XL", "XXL"];

  return (
    <div className="py-5 w-full text-xs tracking-wide leading-none">
      <div className="flex gap-10 justify-between items-start w-full">
        <span className="font-semibold text-black">Size</span>
        <button className="underline decoration-auto decoration-solid text-neutral-800 underline-offset-auto hover:text-black">
          Size Guide
        </button>
      </div>
      <div className="flex gap-3 items-start mt-2.5 w-full whitespace-nowrap text-neutral-800">
        {sizes.map((size) => (
          <button
            key={size}
            onClick={() => setSelectedSize(size)}
            className={`flex gap-2.5 justify-center items-center p-3 w-[45px] transition-colors ${
              selectedSize === size
                ? 'bg-neutral-800 text-white'
                : 'bg-stone-100 text-neutral-800 hover:bg-stone-200'
            }`}
            aria-label={`Select size ${size}`}
          >
            <span className="self-stretch my-auto">
              {size}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
