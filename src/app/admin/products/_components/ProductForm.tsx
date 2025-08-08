"use client";

import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatCurrency } from "@/lib/formatters";
import { useState } from "react";
import { addProduct, updateProduct } from "../../_actions/products";
// import { useFormState, useFormStatus } from "react-dom";
import { useActionState } from "react";
import type { Product } from "@/generated/prisma/client";
import type { Size } from "@/generated/prisma/client"

import Image from "next/image";

export function ProductForm({ product }: { product?: Product | null }) {
  const [error, action, isPending] = useActionState(
    product == null ? addProduct : updateProduct.bind(null, product.id),
    {}
  );
  const [priceInPaise, setPriceInPaisas] = useState<number | undefined>(
    product?.priceInPaise
  );

  const [gender, setGender] = useState<"Boy" | "Girl" | "">(
    product?.gender ?? ""
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      <Card className="w-full max-w-md md:max-w-lg lg:max-w-xl shadow-lg">
        <CardHeader>
          <CardTitle>{product ? "Edit Product" : "Add Product"}</CardTitle>
          <CardDescription>
            {product ? "Update the product details." : "Add a new product."}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <form id="login-form" action={action} className="space-y-8">
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                type="text"
                id="name"
                name="name"
                required
                defaultValue={product?.name || ""}
              />
              {error.name && (
                <div className="text-destructive">{error.name}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="priceInPaise">Price In Paise</Label>
              <Input
                type="number"
                id="priceInPaise"
                name="priceInPaise"
                required
                value={priceInPaise}
                onChange={(e) =>
                  setPriceInPaisas(Number(e.target.value) || undefined)
                }
              />
              <div className="text-muted-foreground">
                {formatCurrency((priceInPaise || 0) / 100)}
              </div>
              {error.priceInPaise && (
                <div className="text-destructive">{error.priceInPaise}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                type="text"
                id="stock"
                name="stock"
                required
                defaultValue={product?.stock || ""}
              />
              {error.stock && (
                <div className="text-destructive">{error.stock}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Sizes</Label>
              <div className="flex flex-wrap gap-2">
                {["XS", "S", "M", "L", "XL"].map((size) => (
                  <label
                    key={size}
                    className="flex items-center gap-2 border px-3 py-1 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name="size"
                      value={size}
                      defaultChecked={product?.size.includes(size as Size)}
                      className="accent-violet-600"
                    />
                    {size}
                  </label>
                ))}
              </div>
              {error.size && (
                <div className="text-destructive">{error.size}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <select
                id="gender"
                name="gender"
                value={product?.gender}
                onChange={(e) => setGender(e.target.value as "Boy" | "Girl")}
                className="w-full px-3 py-2 border rounded-md"
                required
              >
                <option value="">Select Gender</option>
                <option value="Boy">Boy</option>
                <option value="Girl">Girl</option>
              </select>
              <div className="text-muted-foreground">
                Selected: {product?.gender || "None"}
              </div>
              {error.gender && (
                <div className="text-destructive">{error.gender}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                required
                defaultValue={product?.description}
              />
              {error.description && (
                <div className="text-destructive">{error.description}</div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="coverImage">coverImage</Label>
              <Input
                type="file"
                id="coverImage"
                name="coverImage"
                required={product == null}
              />
              {product != null && (
                <Image
                  src={product.coverImage}
                  height="400"
                  width="400"
                  alt="Product Image"
                />
              )}
              {error.coverImage && (
                <div className="text-destructive">{error.coverImage}</div>
              )}
            </div>
          </form>
        </CardContent>

        <CardAction className="space-y-2 w-full">
          <Button
            type="submit"
            disabled={isPending}
            form="login-form"
            className="w-full"
          >
            {isPending ? "Submitting..." : "Submit"}
          </Button>
        </CardAction>

        <CardFooter />
      </Card>
    </div>
  );
}
