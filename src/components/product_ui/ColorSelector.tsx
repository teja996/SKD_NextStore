"use client";
import * as React from "react";

export function ColorSelector() {
  const [selectedColor, setSelectedColor] = React.useState(0);

  const colors = [
    { name: "Black / Olive", bgColor: "bg-blue-900" },
    { name: "Brown", bgColor: "bg-amber-900" }
  ];

  return (
    <div className="py-5 w-full">
      <div className="flex gap-3 items-start w-full text-xs tracking-wide leading-none text-black">
        <span className="font-semibold text-black">Color</span>
        <span className="text-black">{colors[selectedColor].name}</span>
      </div>
      <div className="flex gap-3 items-start mt-2.5 w-full">
        {colors.map((color, index) => (
          <button
            key={index}
            onClick={() => setSelectedColor(index)}
            className="w-8"
            aria-label={`Select ${color.name} color`}
          >
            <div className={`${selectedColor === index ? 'flex flex-col justify-center p-1 rounded-full border border-black border-solid stroke-[1px] stroke-black' : 'rounded-full border border-black border-solid stroke-[1px] stroke-black'}`}>
              <div className={`flex shrink-0 ${color.bgColor} rounded-full ${selectedColor === index ? 'h-[26px] w-[26px]' : 'w-8 h-8'}`} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
