"use client";
import * as React from "react";

export function ShippingInfo() {
  const shippingFeatures = [
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/a3d771e112a10b624acd2e96d837398a24e4b49f?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032",
      title: "Free Shipping",
      description: "On all U.S. orders over $100 Learn more."
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/2088f765c21072a915ed85bec608df2ef0857931?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032",
      title: "Easy Returns",
      description: "Extended returns through January 31. Returns Details."
    },
    {
      icon: "https://cdn.builder.io/api/v1/image/assets/TEMP/85d535e9eab35aaac5232834af4eaa8cf32b644e?placeholderIfAbsent=true&apiKey=fa0a7acb5088433788f728cf46532032",
      title: "Send It As A Gift",
      description: "Add a free personalized note during checkout."
    }
  ];

  return (
    <div className="py-6 w-full text-black border-t border-solid border-t-zinc-300">
      {shippingFeatures.map((feature, index) => (
        <div key={index} className={`flex gap-4 items-center w-full ${index > 0 ? 'mt-6' : ''}`}>
          <img
            src={feature.icon}
            className="object-contain shrink-0 self-stretch my-auto aspect-square w-[34px]"
            alt={feature.title}
          />
          <div className="flex-1 shrink self-stretch my-auto basis-0 min-w-60">
            <h3 className="text-sm font-semibold tracking-wide text-black">
              {feature.title}
            </h3>
            <p className="text-xs tracking-wide leading-none text-black">
              {feature.description.includes('Learn more.') ? (
                <>
                  {feature.description.split('Learn more.')[0]}
                  <span className="underline">Learn more.</span>
                </>
              ) : feature.description.includes('Returns Details.') ? (
                <>
                  {feature.description.split('Returns Details.')[0]}
                  <span className="underline">Returns Details.</span>
                </>
              ) : (
                feature.description
              )}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
