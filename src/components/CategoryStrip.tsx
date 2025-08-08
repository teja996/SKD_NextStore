"use client";
import * as React from "react";

const categories = [
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/aa86aa1fd5fd212bdd835e692666a61d31975743?width=425",
    altText: "Shirts category",
    categoryName: "SHIRTS"
  },
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/8493eea3924687db99e35e9ce47534f83c0cc81d?width=425",
    altText: "Denim category",
    categoryName: "DENIM"
  },
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/34d2271962565fdff2be44aab277aab80f6bacf9?width=425",
    altText: "Tees category",
    categoryName: "TEES"
  },
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/ca3937a885d690a71060d5fc42125a852a52e7b6?width=425",
    altText: "Pants category",
    categoryName: "PANTS"
  },
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/b0bf2e6f122fe946995384e47647b4b8c06dd2cf?width=425",
    altText: "Sweaters category",
    categoryName: "SWEATERS"
  },
  {
    imageUrl: "https://api.builder.io/api/v1/image/assets/TEMP/f5d3c750052b8118f8492bd5d671e64f18cb175d?width=425",
    altText: "Outerwear category",
    categoryName: "OUTERWEAR"
  }
];

export const ShopByCategory: React.FC = () => {
  return (
    <section className="flex relative flex-col gap-6 items-center self-stretch px-11 py-24 max-md:gap-5 max-md:px-6 max-md:py-16 max-sm:gap-4 max-sm:px-4 max-sm:py-10">
      <h2 className="relative self-stretch text-2xl leading-8 text-center text-neutral-800 max-md:text-xl max-md:leading-7 max-sm:text-lg max-sm:leading-6">
        Shop by Category
      </h2>
      <div className="flex relative gap-2 items-start self-stretch max-md:flex-wrap max-md:gap-4 max-sm:flex-col max-sm:gap-5">
        {categories.map((category, index) => (
          <CategoryItem
            key={index}
            imageUrl={category.imageUrl}
            altText={category.altText}
            categoryName={category.categoryName}
          />
        ))}
      </div>
    </section>
  );
};

interface CategoryItemProps {
  imageUrl: string;
  altText: string;
  categoryName: string;
}

const CategoryItem: React.FC<CategoryItemProps> = ({
  imageUrl,
  altText,
  categoryName,
}) => {
  return (
    <div className="flex relative flex-col gap-3 items-center flex-[1_0_0] max-md:flex-[1_1_calc(50%_-_8px)] max-md:min-w-[200px] max-sm:w-full max-sm:flex-[1_1_100%]">
      <img
        src={imageUrl}
        alt={altText}
        className="object-cover relative self-stretch w-full h-[263px] max-md:h-[200px] max-sm:h-[250px]"
      />
      <p className="relative self-stretch text-sm tracking-widest leading-5 text-center underline decoration-auto decoration-solid text-neutral-800 underline-offset-auto max-md:text-xs max-md:tracking-wider max-sm:text-xs max-sm:tracking-wider">
        {categoryName}
      </p>
    </div>
  );
};


export default ShopByCategory;
