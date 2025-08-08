"use client";
import * as React from "react";

interface QuantitySelectorProps {
  quantity: number;
  onQuantityChange: (newQuantity: number) => void;
  minQuantity?: number;
  maxQuantity?: number;
}

export function QuantitySelector({
  quantity,
  onQuantityChange,
  minQuantity = 1,
  maxQuantity = 99
}: QuantitySelectorProps) {
  const handleDecrement = () => {
    if (quantity > minQuantity) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    if (quantity < maxQuantity) {
      onQuantityChange(quantity + 1);
    }
  };

  return (
    <div className="flex gap-4 items-center self-stretch p-3 my-auto text-center text-black whitespace-nowrap border border-solid border-zinc-300">
      <button
        onClick={handleDecrement}
        disabled={quantity <= minQuantity}
        className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square disabled:opacity-50"
        aria-label="Decrease quantity"
      >
        <img
          src="https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/b7c84b0d2c6993433f30ce2fe3d2b80262d2fddf?placeholderIfAbsent=true"
          alt=""
          className="w-full h-full"
        />
      </button>
      <span className="self-stretch my-auto w-px text-black" aria-label={`Quantity: ${quantity}`}>
        {quantity}
      </span>
      <button
        onClick={handleIncrement}
        disabled={quantity >= maxQuantity}
        className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square disabled:opacity-50"
        aria-label="Increase quantity"
      >
        <img
          src="https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/6b1791eaaf4a81f03716bfd8e835cfb6efb701ff?placeholderIfAbsent=true"
          alt=""
          className="w-full h-full"
        />
      </button>
    </div>
  );
}
