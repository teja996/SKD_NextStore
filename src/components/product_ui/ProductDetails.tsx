"use client";
import * as React from "react";

export function ProductDetails() {
  return (
    <div>
      <div className="flex items-center py-5 w-full text-black border-b border-solid border-b-zinc-300">
        <dt className="self-stretch my-auto text-base font-semibold tracking-wide text-black w-[106px]">
          Model
        </dt>
        <dd className="flex-1 shrink self-stretch my-auto text-sm tracking-widest leading-tight text-black basis-0">
          Model is 6′2″, wearing a size M
        </dd>
      </div>

      <div className="flex items-start py-5 w-full text-black border-b border-solid border-b-zinc-300">
        <dt className="text-base font-semibold tracking-wide text-black w-[106px]">
          Fit
        </dt>
        <dd className="flex-1 shrink text-sm tracking-widest leading-4 text-black basis-0">
          Questions about fit?
          <br />
          <button className="underline hover:text-neutral-600">Contact Us</button>
          <br />
          <button className="underline hover:text-neutral-600">Size Guide</button>
        </dd>
      </div>

      <div className="py-5 w-full text-base font-semibold tracking-wide text-black whitespace-nowrap border-b border-solid border-b-zinc-300">
        <h3 className="text-black">Sustainability</h3>
        <img
          src="https://cdn.builder.io/api/v1/image/assets/TEMP/d5493a8dbf14675b109793396ab98f4f78980a5d?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032"
          className="object-contain w-96 aspect-[6.1]"
          alt="Sustainability certifications"
        />
      </div>
    </div>
  );
}
