"use client";
import * as React from "react";

interface CartSummaryProps {
  itemCount: number;
  subtotal: number;
  onCheckout: () => void;
}

export function CartSummary({ itemCount, subtotal, onCheckout }: CartSummaryProps) {
  return (
    <footer className="flex flex-col px-5 py-8 mt-56 w-full text-black bg-white shadow-sm">
      <div className="flex gap-10 justify-between items-center w-full">
        <div className="flex gap-1 items-center self-stretch my-auto">
          <h2 className="self-stretch my-auto text-base font-semibold tracking-wide text-black">
            Subtotal
          </h2>
          <span className="self-stretch my-auto text-sm tracking-widest leading-tight text-black">
            ({itemCount} items)
          </span>
        </div>
        <span className="self-stretch my-auto text-base font-semibold tracking-wide text-right text-black">
          ${subtotal}
        </span>
      </div>
      <button
        onClick={onCheckout}
        className="flex gap-2.5 justify-center items-center py-3 mt-8 w-full text-sm tracking-widest leading-tight text-center text-white bg-neutral-800 hover:bg-neutral-700 transition-colors"
        aria-label="Proceed to checkout"
      >
        <span className="self-stretch my-auto text-white">
          CONTINUE TO CHECKOUT
        </span>
      </button>
      <p className="self-start mt-8 text-xs font-semibold tracking-wide leading-none text-center text-black">
        Psst, get it now before it sells out.
      </p>
    </footer>
  );
}
