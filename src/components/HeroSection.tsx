"use client";
import * as React from "react";


export const HeroSection: React.FC = () => {
  return (
    <section className="bg-[url('https://cdn.builder.io/api/v1/image/assets/TEMP/b0bf2e6f122fe946995384e47647b4b8c06dd2cf?width=425')] bg-cover flex relative flex-col gap-2.5 justify-center items-start self-stretch py-72 pl-8 min-h-screen pr-[632px] max-md:py-52 max-md:pr-12 max-md:pl-8 max-sm:px-5 max-sm:py-36 max-sm:min-h-[80vh]">
      <HeroContent />
    </section>
  );
};

export default HeroSection;

const HeroContent: React.FC = () => {
  const handleShopNowClick = () => {
    // Handle shop now button click
    console.log("Shop now clicked");
  };

  return (
    <div className="flex relative flex-col gap-8 items-center w-[632px] max-md:w-full max-md:max-w-[600px] max-sm:gap-6 max-sm:w-full max-sm:max-w-[400px]">
      <header className="flex relative flex-col gap-3.5 items-center self-stretch max-sm:gap-3">
        {/* Hero Title */}
        <h1 className="relative self-stretch text-5xl tracking-wider text-center text-white leading-[55.2px] max-md:text-4xl max-md:tracking-wider max-md:leading-10 max-sm:text-3xl max-sm:tracking-wider max-sm:leading-10">
      Your Cozy Era
    </h1>
        {/* Hero Subtitle */}
        <p className="relative self-stretch text-2xl leading-8 text-center text-white max-md:text-xl max-md:leading-7 max-sm:text-lg max-sm:leading-6">
      Get peak comfy-chic
      <br />
      with new winter essentials.
    </p>
      </header>
        {/* Shop Now Button */}
      <button
      className="flex relative gap-2.5 justify-center items-center px-0 py-3 w-60 bg-white cursor-pointer max-md:w-[220px] max-sm:px-0 max-sm:py-3.5 max-sm:w-[200px]"
      onClick={() => handleShopNowClick}
      type="button"
      aria-label="Shop now for winter essentials"
    >
      <span className="relative text-sm tracking-widest leading-4 text-center text-neutral-800 max-sm:text-sm max-sm:tracking-widest max-sm:leading-4">
        SHOP NOW
      </span>
    </button>
    </div>
  );
};