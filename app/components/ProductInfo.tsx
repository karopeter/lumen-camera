"use client";
import { useState } from "react";

export default function ProductInfo() {
  const [qty, setQty] = useState<number>(1);


    return (
      <div className="flex flex-col">
      <span className="mb-2 w-fit rounded-full bg-orange-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-orange-600">
        New Arrival
      </span>
      <h1 className="font-serif text-3xl sm:text-4xl">
       Aperture X200 Mirrorless Camera
      </h1>

      <div className="mt-3 flex items-center gap-3 text-sm">
       <span className="tracking-wider text-orange-500">
          ★★★★<span className="text-stone-300">★</span>
        </span>
         <span className="text-stone-500">4.7 · 128 reviews</span>
      </div>

      <p className="mt-4 text-3xl font-bold">
         $1,899{" "}
         <span className="ml-2 text-lg font-normal text-stone-400 line-through">
            $2,199
         </span>
      </p>

      <h2 className="mt-6 text-sm font-semibold uppercase tracking-wide">
        Description
      </h2>
      <p className="mt-2 leading-relaxed text-stone-700">
         The Aperture X200 is a mirrorless camera built for creators who want
        pro-level image quality without the bulk. Its 33MP full-frame sensor
        captures rich detail and stunning low-light shots, while lightning-fast
        autofocus tracks moving subjects with ease. Weather-sealed and
        lightweight, it is ready for travel, portraits, and 4K video. Lorem
        ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <div className="flex items-center rounded-full border border-stone-300 bg-white text-black">
          <button
            className="px-4 py-3"
            onClick={() => setQty(Math.max(1, qty - 1))}
            aria-label="Decrease quantity"
          >
            −
          </button>
           <span className="w-6 text-center">{qty}</span>
           <button
            className="px-4 py-3"
            onClick={() => setQty(qty + 1)}
            aria-label="Increase quantity"
           >
            +
           </button>
        </div>
        <button className="flex-1 rounded-full bg-orange-600 px-8 py-3 font-semibold text-white transition hover:bg-stone-900">
          Add to Cart 
        </button>
      </div>    
      <p className="mt-3 text-sm text-green-700">
         ● In stock, ships within 24 hours
      </p>
      </div>
    );
}