"use client";
import * as React from "react";
import { QuantitySelector } from "./QuantitySelector";

interface CartItemProps {
  id: string;
  image: string;
  name: string;
  size: string;
  color: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  quantity: number;
  onQuantityChange: (id: string, newQuantity: number) => void;
  onRemove: (id: string) => void;
}

export function CartItem({
  id,
  image,
  name,
  size,
  color,
  originalPrice,
  salePrice,
  discountPercentage,
  quantity,
  onQuantityChange,
  onRemove
}: CartItemProps) {
  const handleQuantityChange = (newQuantity: number) => {
    onQuantityChange(id, newQuantity);
  };

  const handleRemove = () => {
    onRemove(id);
  };

  return (
    <article className="flex gap-4 mt-4 w-full">
      <img
        src={image}
        alt={name}
        className="object-contain shrink-0 self-start aspect-[0.7] w-[70px]"
      />
      <div className="flex-1 shrink basis-0 min-w-60">
        <header className="flex gap-3 items-center w-full">
          <div className="flex-1 shrink self-stretch my-auto basis-0 min-w-60">
            <h3 className="text-sm tracking-widest leading-4 text-black">
              {name}
            </h3>
            <p className="text-xs tracking-wide leading-none text-neutral-500">
              {size} | {color}
            </p>
          </div>
          <button
            onClick={handleRemove}
            className="object-contain shrink-0 self-stretch my-auto w-3.5 aspect-square"
            aria-label={`Remove ${name} from cart`}
          >
            <img
              src="https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/40c8ca59c74d4c22bb3927bd2c442be303c20d14?placeholderIfAbsent=true"
              alt=""
              className="w-full h-full"
            />
          </button>
        </header>
        <div className="flex justify-between items-center mt-2.5 w-full text-xs tracking-wide leading-none">
          <div className="flex-1 shrink self-stretch my-auto basis-6 min-w-60">
            <div className="flex gap-0.5 items-center w-full whitespace-nowrap">
              <span className="self-stretch my-auto line-through text-neutral-500">
                ${originalPrice}
              </span>
              <span className="self-stretch my-auto font-semibold text-neutral-800">
                ${salePrice}
              </span>
            </div>
            <p className="text-red-700">
              ({discountPercentage}% Off)
            </p>
          </div>
          <QuantitySelector
            quantity={quantity}
            onQuantityChange={handleQuantityChange}
          />
        </div>
      </div>
    </article>
  );
}
