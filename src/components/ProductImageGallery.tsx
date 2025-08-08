"use client";
import * as React from "react";

export function ProductImageGallery() {
  return (
    <div className="flex-1 shrink basis-0 min-w-60 max-md:max-w-full">
      <div className="flex flex-wrap gap-2 items-start w-full text-xs tracking-wide leading-none text-center text-red-700 max-md:max-w-full">
        <div className="flex relative flex-1 shrink gap-2.5 basis-0 min-h-[508px] min-w-60">
          <img
            src="https://cdn.builder.io/api/v1/image/assets/TEMP/e7f9911ea4935e82a9a9bd30b1383f384848c0a3?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
            className="object-contain z-0 flex-1 shrink w-full aspect-[0.81] basis-3 min-w-60"
            alt="Product main image"
          />
          <div className="flex absolute top-2 left-2 z-0 gap-2.5 justify-center items-center self-start px-1.5 py-1 bg-white">
            <span className="self-stretch my-auto text-red-700">
              30% off
            </span>
          </div>
        </div>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/933841123740bb4539e92ce8ebe38b231d4ec761?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain flex-1 shrink w-full aspect-[0.81] basis-0 min-w-60"
          alt="Product image 2"
        />
      </div>
      <div className="flex flex-wrap gap-2 items-start mt-2 w-full max-md:max-w-full">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/dc9f273ea594f4a938c8141196b3cf67b0ea742c?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain flex-1 shrink w-full aspect-[0.81] basis-0 min-w-60"
          alt="Product image 3"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/0b9725e65fce5570c5da4e9a8c4c2d201c370fc5?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain flex-1 shrink w-full aspect-[0.81] basis-0 min-w-60"
          alt="Product image 4"
        />
      </div>
      <div className="flex flex-wrap gap-2 items-start mt-2 w-full max-md:max-w-full">
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/a2c6351cd72bb78a7ae40fb0080b9bbb8c4802e5?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain flex-1 shrink w-full aspect-[0.81] basis-0 min-w-60"
          alt="Product image 5"
        />
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/da41b1a99d705d8376c2fd2c74c0817f98b3b177?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain flex-1 shrink w-full aspect-[0.81] basis-0 min-w-60"
          alt="Product image 6"
        />
      </div>
    </div>
  );
}
