"use client";
import * as React from "react";

interface PriceDisplayProps {
  originalPrice: string;
  currentPrice: string;
}

export function PriceDisplay({ originalPrice, currentPrice }: PriceDisplayProps) {
  return (
    <div className="flex gap-1 items-center leading-none whitespace-nowrap">
      <span className="self-stretch my-auto line-through text-neutral-500">
        {originalPrice}
      </span>
      <span className="self-stretch my-auto text-black">
        {currentPrice}
      </span>
    </div>
  );
}
