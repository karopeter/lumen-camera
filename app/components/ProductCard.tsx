import Image from "next/image";
import Link from "next/link";
import { Aperture  } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import type { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
  const image = product.images[0]?.url;
  const onSale = product.comparePriceCents !== null && product.comparePriceCents > product.priceCents;

    return (
      <Link
         href={`/products/${product.slug}`}
         className="group overflow-hidden rounded-2xl bg-stone-900 transition hover:-translate-y-1 hover:shadow-xl"
      >
        <div className="relative aspect-square bg-stone-900">
        {image ? (
          <Image src={image} alt={product.name} fill sizes="(max-width: 640px) 100vw, 33vw" className="object-cover transition duration-500 group-hover:scale-105" />
        ): (
         <Aperture className="absolute inset-0 m-auto h-12 w-12 text-stone-600" />
        )}
        {product.stock === 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold uppercase text-white">Sold out</span>
        )}
        {onSale && product.stock > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-orange-600 px-3 py-1 text-xs font-bold uppercase text-white">Sale/</span>
        )}
        </div>
        <div className="p-5">
         <h3 className="font-semibold text-stone-100">{product.name}</h3>
         <p className="mt-2 text-lg font-bold text-orange-500">
          {formatPrice(product.priceCents)}
          {onSale && (
            <span className="ml-2 text-sm font-normal text-stone-500 line-through">
              {formatPrice(product.comparePriceCents!)}
            </span>
          )}
         </p>
        </div>
      </Link>
    );
}