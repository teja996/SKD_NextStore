"use client";
import * as React from "react";
import { CartItem } from "@/components/CartItem";
import { RecommendationItem } from "@/components/RecommendationItem";
import { CartSummary } from "@/components/CartSummary";

interface CartItemData {
  id: string;
  image: string;
  name: string;
  size: string;
  color: string;
  originalPrice: number;
  salePrice: number;
  discountPercentage: number;
  quantity: number;
}

interface RecommendationData {
  id: string;
  image: string;
  name: string;
  size: string;
  color: string;
  price: number;
}

export function Cart({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [cartItems, setCartItems] = React.useState<CartItemData[]>([
    {
      id: "1",
      image:
        "https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/ee1add23f4c81a3b1b01d8673e7accb21cf6fb47?placeholderIfAbsent=true",
      name: "The Organic Cotton Long-Sleeve Turtleneck",
      size: "Medium",
      color: "Black",
      originalPrice: 50,
      salePrice: 35,
      discountPercentage: 30,
      quantity: 1,
    },
    {
      id: "2",
      image:
        "https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/fe3131c486a26fade94c4f0f08bd23e8d8ec30ea?placeholderIfAbsent=true",
      name: "The ReWool@ Oversized Shirt Jacket",
      size: "Small",
      color: "Black",
      originalPrice: 238,
      salePrice: 167,
      discountPercentage: 30,
      quantity: 1,
    },
  ]);

  const [recommendations] = React.useState<RecommendationData[]>([
    {
      id: "3",
      image:
        "https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/ee797151ba3ff148fd05a60193b288b423c176cb?placeholderIfAbsent=true",
      name: "The Good Merino Wool Beanie",
      size: "One Size",
      color: "Chambray Blue",
      price: 35,
    },
  ]);

  const handleQuantityChange = (id: string, newQuantity: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((items) => items.filter((item) => item.id !== id));
  };

  const handleAddRecommendation = (id: string) => {
    const recommendation = recommendations.find((item) => item.id === id);
    if (recommendation) {
      const newCartItem: CartItemData = {
        id: recommendation.id,
        image: recommendation.image,
        name: recommendation.name,
        size: recommendation.size,
        color: recommendation.color,
        originalPrice: recommendation.price,
        salePrice: recommendation.price,
        discountPercentage: 0,
        quantity: 1,
      };
      setCartItems((items) => [...items, newCartItem]);
    }
  };

  const handleCheckout = () => {
    console.log("Proceeding to checkout...");
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.salePrice * item.quantity,
    0
  );

  return (
    <div
      className={`fixed top-0 right-0 h-full w-1/2 bg-white shadow-xl z-50 overflow-y-auto transition-transform duration-300 ${
        open ? "translate-x-0" : "translate-x-full"
      }`}
      style={{ maxWidth: "28rem" }} // optional: limit maximum width
    >
      <div className="flex overflow-hidden flex-col justify-between mx-auto w-full bg-white max-w-[480px]">
        <main className="flex flex-col self-center px-5 pt-2 pb-11 w-full min-h-[554px]">
          <button
            className="object-contain self-end w-6 aspect-square"
            aria-label="Close cart"
            onClick={onClose}
          >
            <img
              src="https://api.builder.io/api/v1/image/assets/fa0a7acb5088433788f728cf46532032/bc7cf0b11499eb2495548d2eadc648f9890fa26f?placeholderIfAbsent=true"
              alt=""
              className="w-full h-full"
            />
          </button>

          <section className="mt-6 w-full">
            <header>
              <h1 className="text-2xl font-semibold leading-none text-black">
                Your Cart
              </h1>
            </header>

            {cartItems.map((item) => (
              <CartItem
                key={item.id}
                id={item.id}
                image={item.image}
                name={item.name}
                size={item.size}
                color={item.color}
                originalPrice={item.originalPrice}
                salePrice={item.salePrice}
                discountPercentage={item.discountPercentage}
                quantity={item.quantity}
                onQuantityChange={handleQuantityChange}
                onRemove={handleRemoveItem}
              />
            ))}
          </section>

          <section className="mt-6 w-full">
            <header>
              <h2 className="text-sm font-semibold tracking-wide text-black">
                Before You Go
              </h2>
            </header>

            {recommendations.map((recommendation) => (
              <RecommendationItem
                key={recommendation.id}
                id={recommendation.id}
                image={recommendation.image}
                name={recommendation.name}
                size={recommendation.size}
                color={recommendation.color}
                price={recommendation.price}
                onAdd={handleAddRecommendation}
              />
            ))}

            <div
              className="flex gap-3 mt-2 w-full min-h-[7px]"
              aria-hidden="true"
            />
          </section>
        </main>

        <CartSummary
          itemCount={totalItems}
          subtotal={subtotal}
          onCheckout={handleCheckout}
        />
      </div>
    </div>
  );
}
