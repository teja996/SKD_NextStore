"use client";
import React from 'react';

const ProductStrip: React.FC = () => {
  const products = [
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/5f2ae7daa334615da0e5f62c41b2c6bb8cc6dd85?width=529",
      name: "The Waffle Long-Sleeve Crew",
      price: "$60",
      color: "Bone"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/e2177cfc823e762d557dce55dea372d495a7574b?width=529",
      name: "The Bomber Jacket | Uniform",
      price: "$148",
      color: "Toasted Coconut"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/6fa1c9f15c5502b0a786ef91a05a83195daca2bc?width=529",
      name: "The Slim 4-Way Stretch Organic Jean | Uniform",
      price: "$98",
      color: "Dark Indigo"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/652509da6eb1b5491c6657668dbbd411b92e0f07?width=529",
      name: "The Essential Organic Crew",
      price: "$30",
      color: "Vintage Black"
    },
    {
      image: "https://api.builder.io/api/v1/image/assets/TEMP/9d8fe69c34892a5784f45d0ed40a916735bc4c80?width=240",
      name: "The Heavyweight",
      color: "Heathered Brown"
    }
  ];

  return (
    <section className="flex relative flex-col gap-8 items-start self-stretch px-0 pt-24 pb-20 bg-white max-md:gap-6 max-md:px-0 max-md:pt-16 max-md:pb-12 max-sm:gap-5 max-sm:px-0 max-sm:pt-10 max-sm:pb-8">
      <header className="flex relative flex-col gap-3 items-center self-stretch px-11 py-0 max-md:gap-2.5 max-md:px-6 max-md:py-0 max-sm:gap-2 max-sm:px-4 max-sm:py-0">
        <h1 className="relative self-stretch text-2xl leading-8 text-center text-black max-md:text-2xl max-md:leading-8 max-sm:text-xl max-sm:leading-7">
          Everlane Favorites
        </h1>
        <p className="relative self-stretch text-base tracking-wider leading-6 text-center text-black max-md:text-base max-md:tracking-wide max-md:leading-6 max-sm:text-sm max-sm:tracking-wide max-sm:leading-5">
          Beautifully Functional. Purposefully Designed. Consciously Crafted.
        </p>
      </header>

      <div className="flex relative gap-3 justify-center items-start self-stretch px-9 py-0 max-md:overflow-x-auto max-md:gap-2 max-md:px-5 max-md:py-0 max-sm:overflow-x-auto max-sm:gap-1.5 max-sm:px-4 max-sm:py-0">
        <img src="/left.svg" alt="Cart Icon" width={15} height={15} />

        <ProductCard
          image={products[0].image}
          name={products[0].name}
          price={products[0].price}
          color={products[0].color}
          className="max-md:min-w-[200px] max-sm:min-w-[180px]"
        />

        <ProductCard
          image={products[1].image}
          name={products[1].name}
          price={products[1].price}
          color={products[1].color}
          className="max-md:min-w-[200px] max-sm:min-w-[180px]"
        />

        <ProductCard
          image={products[2].image}
          name={products[2].name}
          price={products[2].price}
          color={products[2].color}
          className="max-md:min-w-[200px] max-sm:min-w-[180px]"
        />

        <ProductCard
          image={products[3].image}
          name={products[3].name}
          price={products[3].price}
          color={products[3].color}
          className="max-md:min-w-[200px] max-sm:min-w-[180px]"
        />

        <ProductCard
          image={products[4].image}
          name={products[4].name}
          color={products[4].color}
          className="w-[120px] max-md:min-w-[120px] max-sm:min-w-[100px]"
        />

        <img src="/right.svg" alt="Cart Icon" width={15} height={15} />
      </div>

      <PaginationIndicator />
    </section>
  );
};

interface ProductCardProps {
  image: string;
  name: string;
  price?: string;
  color: string;
  className?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  image,
  name,
  price,
  color,
  className = ""
}) => {
  return (
    <div className={`flex relative flex-col gap-1.5 items-center flex-[1_0_0] ${className}`}>
      <img
        src={image}
        alt={name}
        className="object-cover relative self-stretch h-[420px] max-md:h-[350px] max-sm:h-[280px]"
      />
      <div className="flex relative flex-col gap-1 items-start self-stretch">
        <div className="flex relative gap-3 items-start self-stretch">
          <h3 className="relative text-xs tracking-wide leading-4 flex-[1_0_0] text-neutral-800 max-sm:text-xs max-sm:leading-4">
            {name}
          </h3>
          {price && (
            <span className="relative text-xs tracking-wide leading-4 text-right text-neutral-800 max-sm:text-xs max-sm:leading-4">
              {price}
            </span>
          )}
        </div>
        <p className="relative self-stretch h-4 text-xs tracking-wide leading-4 text-neutral-500 max-sm:text-xs max-sm:leading-4">
          {color}
        </p>
      </div>
    </div>
  );
};


interface PaginationIndicatorProps {
  totalDots?: number;
  activeDot?: number;
}

const PaginationIndicator: React.FC<PaginationIndicatorProps> = ({
  totalDots = 4,
  activeDot = 0
}) => {
  const indicatorSvg = `<svg width="1400" height="47" viewBox="0 0 1400 47" fill="none" xmlns="http://www.w3.org/2000/svg" class="indicator" style="display: flex; padding: 20px 0px; justify-content: center; align-items: center; gap: 12px; align-self: stretch; position: relative"> <circle cx="671.5" cy="23.5" r="3.5" fill="#262626"></circle> <circle cx="690.5" cy="23.5" r="3.5" fill="#DDDBDC"></circle> <circle cx="709.5" cy="23.5" r="3.5" fill="#DDDBDC"></circle> <circle cx="728.5" cy="23.5" r="3.5" fill="#DDDBDC"></circle> </svg>`;

  return (
    <div>
      <div
        dangerouslySetInnerHTML={{
          __html: indicatorSvg,
        }}
      />
    </div>
  );
};

export default ProductStrip;
