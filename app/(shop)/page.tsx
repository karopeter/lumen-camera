"use client";
import { useGetProductsQuery } from "@/store/api";
import ProductCard from "../components/ProductCard";


export default function ShopPage() {
   const { data, isLoading, isError } = useGetProductsQuery();

   return (
    <>
     <h1 className="font-serif text-3xl sm:text-4xl">Cameras</h1>
     <p className="mt-2 text-muted">Mirrorless and DSLR bodies for every kind of story.</p>

    {isError && <p>Couldn&apos;t load products. Is the API running?</p>}
     {!isLoading && data?.length === 0 && <p className="mt-8 text-stone-500">No products yet.</p>}

     <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {isLoading 
       ? [1, 2, 3].map((n) => <div key={n} className="aspect-[4/5] animate-pulse rounded-2xl bg-surface-2" />)
       : data?.map((p) => <ProductCard key={p.id} product={p} />)}
     </div>
    </>
   );
}