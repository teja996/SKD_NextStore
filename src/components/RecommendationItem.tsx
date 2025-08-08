"use client";
import * as React from "react";

interface RecommendationItemProps {
  id: string;
  image: string;
  name: string;
  size: string;
  color: string;
  price: number;
  onAdd: (id: string) => void;
}

export function RecommendationItem({
  id,
  image,
  name,
  size,
  color,
  price,
  onAdd
}: RecommendationItemProps) {
  const handleAdd = () => {
    onAdd(id);
  };

  return (
    <article className="flex gap-4 p-2.5 mt-2 w-full border border-solid border-zinc-300">
      <img
        src={image}
        alt={name}
        className="object-contain shrink-0 self-start aspect-[0.7] w-[70px]"
      />
      <div className="flex-1 shrink basis-0 min-w-60">
        <header className="w-full">
          <h3 className="text-sm tracking-widest leading-tight text-black">
            {name}
          </h3>
          <p className="text-xs tracking-wide leading-none text-neutral-500">
            {size} | {color}
          </p>
        </header>
        <div className="flex gap-10 justify-between items-end mt-7 w-full whitespace-nowrap">
          <span className="text-xs font-semibold tracking-wide leading-none text-neutral-800">
            ${price}
          </span>
          <button
            onClick={handleAdd}
            className="flex gap-2.5 justify-center items-center py-3 text-sm tracking-widest leading-tight text-center text-white bg-neutral-800 w-[81px] hover:bg-neutral-700 transition-colors"
            aria-label={`Add ${name} to cart`}
          >
            <span className="self-stretch my-auto text-white">
              ADD
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
