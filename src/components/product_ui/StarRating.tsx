"use client";
import * as React from "react";

interface StarRatingProps {
  rating: number;
  reviewCount: number;
}

export function StarRating({ rating, reviewCount }: StarRatingProps) {
  return (
    <div className="flex gap-2.5 items-center mt-1 w-full">
      <div className="flex gap-1 items-center self-stretch my-auto">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/5647c889b540b3fc8a456bd30c311e8a4542b01f?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square"
          alt="Star"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/3b87d995ff2fdb91b8180d962c74534338671670?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square"
          alt="Star"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/eb8ead9cd71fb6a829751c017906d0a77d626977?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square"
          alt="Star"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/691c6bcb0893128296623226f1e917f91948a8e2?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square"
          alt="Star"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/7823bd5ef63e51cf0fecc713224b9c91520affa9?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain shrink-0 self-stretch my-auto w-3 aspect-square"
          alt="Star"
        />
      </div>
      <span className="self-stretch my-auto text-xs tracking-wide leading-none text-neutral-500 w-[385px]">
        {rating} ({reviewCount} Reviews)
      </span>
    </div>
  );
}
