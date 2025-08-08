"use client";

import React, { useState } from "react";
import { Cart } from "@/components/CartUI";

export const Nav: React.FC = () => {
  const [activeItem, setActiveItem] = useState("Men");
  const [cartOpen, setCartOpen] = useState(false);

  const navigationItems = [
    { label: "Women", key: "Women" },
    { label: "Men", key: "Men" },
    { label: "About", key: "About" },
    { label: "Everworld Stories", key: "Everworld Stories" },
  ];

  const handleNavigationClick = (itemKey: string) => {
    setActiveItem(itemKey);
    console.log(`Navigation clicked: ${itemKey}`);
  };

  const handleSearchClick = () => {
    console.log("Search clicked");
  };

  const handleUserClick = () => {
    setCartOpen(true);
    console.log("User clicked");
  };

  const handleCartClick = () => {
    setCartOpen(true);
    console.log("Cart clicked");
  };

  const IconButton = ({
    children,
    onClick,
    className = "",
  }: {
    children: React.ReactNode;
    onClick: React.MouseEventHandler<HTMLButtonElement>;
    className?: string;
  }) => {
    return (
      <button
        className={`flex relative gap-2.5 justify-center items-center p-3 cursor-pointer ${className}`}
        onClick={onClick}
        type="button"
      >
        {children}
      </button>
    );
  };

  return (
    <nav className="box-border flex relative justify-between items-center self-stretch px-16 py-0 w-full border-b border-solid border-b-zinc-300 max-md:px-10 max-md:py-0 max-sm:flex-col max-sm:gap-4 max-sm:px-4 max-sm:py-0">
      <div className="flex relative items-start gap-4 max-md:gap-2 max-sm:justify-around max-sm:w-full ">
        {navigationItems.map((item) => (
          <button
            key={item.key}
            className="flex relative flex-col items-start cursor-pointer"
            onClick={() => handleNavigationClick(item.key)}
            type="button"
          >
            <span className="relative text-xs tracking-wide leading-4 text-center text-neutral-800">
              {item.label}
            </span>
            {activeItem === item.key && (
              <div className="relative self-stretch h-0.5 bg-neutral-800" />
            )}
          </button>
        ))}
      </div>
      <div className="flex relative items-center max-sm:justify-center max-sm:w-full">
        <a href="/" className="font-bold text-xl text-neutral-800">
          Srikaram Designers
        </a>
      </div>
      <div className="flex relative justify-end items-center max-sm:justify-end max-sm:w-full max-sm:-order-1">
        <IconButton onClick={handleSearchClick}>
          <img src="/search.svg" alt="Search Icon" width={32} height={32} />
        </IconButton>
        <IconButton onClick={handleCartClick}>
          <img src="/cart.svg" alt="Cart Icon" width={32} height={32} />
        </IconButton>
        <IconButton onClick={handleUserClick}>
          <img src="/profile.svg" alt="Profile Icon" width={32} height={32} />
        </IconButton>
        <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
      </div>
    </nav>
  );
};
