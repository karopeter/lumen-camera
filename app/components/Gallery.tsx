"use client";
import { useState } from "react";
import { Button } from "./ui/button";
import Image from "next/image";



export default function Gallery({ images = [], name }: { images?: string[]; name: string }) {
  const [active, setActive] = useState<number>(0);

  if (images.length === 0) {
  return (
    <div className="grid aspect-square place-items-center rounded-3xl bg-surface-2 text-muted">
      No images yet
    </div>
  );
}

  const thumbs = images  
     .map((src, i) => ({src, i }))
     .filter((t) => t.i !== active);


   return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface shadow-sm">
       <Image
         src={images[active]}
         alt={name}
         fill 
         priority
         sizes="(max-width: 768px) 100vw, 50vw"
         className="object-cover" 
       />
      </div>

      <div className="mt-4 grid grid-cols-4 gap-3">
      {thumbs.map((t) => (
       <Button
        key={t.i}
        onClick={() => setActive(t.i)}
         className="relative aspect-square overflow-hidden rounded-xl border-2 border-transparent hover:border-orange-500 focus:border-orange-500"
       >
        <Image src={t.src} alt={`View ${t.i + 1}`} fill sizes="25vw" className="object-cover" />
       </Button>
      ))}
      </div>
    </div>
   );
}