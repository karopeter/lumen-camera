"use client";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Button } from "./ui/button";

export default function ProductInfo({ product }: { product: Product }) {
  const [qty, setQty] = useState<number>(1);


    return (
      <div className="flex flex-col">
      <span className="mb-2 w-fit rounded-full bg-orange-100 dark:bg-orange-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-600">
        New Arrival
      </span>
      <h1 className="font-serif text-3xl sm:text-4xl">
      {product.name}
      </h1>

      <div className="mt-3 flex items-center gap-3 text-sm">
       <span className="tracking-wider text-orange-500">
           {"★".repeat(Math.round(product.rating))}
            <span className="text-stone-300">{"★".repeat(5 - Math.round(product.rating))}</span>
        </span>
        <span className="text-muted">{product.rating.toFixed(1)} · {product.reviewCount} reviews</span>
      </div>

      <p className="mt-4 text-3xl font-bold">
        {formatPrice(product.priceCents)}
        {product.comparePriceCents && (
          <span className="ml-2 text-lg font-normal text-stone-400 line-through">
            {formatPrice(product.comparePriceCents)}
          </span>
        )}
      </p>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide">
        Description
      </h2>
      <p className="mt-2 leading-relaxed text-ink/80">
        {product.description}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <div className="flex items-center rounded-full border border-line bg-surface text-ink">
          <Button
            className="px-4 py-3"
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Decrease quantity"
          >
            −
          </Button>
           <span className="w-6 text-center">{qty}</span>
           <Button
            className="px-4 py-3"
            onClick={() => setQty(qty + 1)}
            disabled={qty >= product.stock}
            aria-label="Increase quantity"
           >
            +
           </Button>
        </div>
        <Button
          className="flex-1 rounded-full bg-orange-600 px-8 py-3 font-semibold text-white transition hover:bg-stone-900 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-orange-600"
         disabled={product.stock === 0}>
          Add to Cart
      </Button>
      </div>    
      <p  className={`mt-3 text-sm ${product.stock > 0 ? "text-green-700" : "text-red-600"}`}>
         {product.stock > 0 ? "● In stock, ships within 24 hours" : "● Out of stock"}
      </p>
      </div>
    );
}