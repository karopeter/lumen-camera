"use client";
import { useState } from "react";
import Image from "next/image";

const images: string[] = [1, 2, 3, 4, 5].map((n) => `/images/camera-${n}.jpg`);


export default function Gallery() {
  const [active, setActive] = useState<number>(0);
  const thumbs = images  
     .map((src, i) => ({src, i }))
     .filter((t) => t.i !== active);


   return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-white shadow-sm">
       <Image
         src={images[active]}
         alt="Aperture X200 camera"
         fill 
         priority
         sizes="(max-width: 768px) 100vw, 50vw"
         className="object-cover" 
       />
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
      {thumbs.map((t) => (
        <button
         key={t.i}
         onClick={() => setActive(t.i)}
         className="relative aspect-square overflow-hidden rounded-xl border-2 border-transparent hover:border-orange-500 focus:border-orange-500"
        >
       <Image
         src={t.src}
         alt={`View ${t.i + 1}`}
         fill
         sizes="25vw"
         className="object-cover" 
       />
        </button>
      ))}
      </div>
    </div>
   );
}