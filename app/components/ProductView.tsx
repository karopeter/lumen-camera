"use client";
import { useGetProductQuery } from "@/store/api";
import Gallery from "./Gallery";
import ProductInfo from "./ProductInfo";
import ExtraInfo from "./ExtraInfo";
import Reviews from "./Reviews";


export default function ProductView({ slug }: { slug: string }) {
    const { data: product, isLoading, isError } = useGetProductQuery(slug);

    if (isLoading) return <div className="h-96 animate-pulse rounded-3xl bg-surface-2" />;
    if (isError || !product) return <p className="py-20 text-center text-muted">Product not found.</p>;

    return (
      <>
       <section className="grid gap-10 md:grid-cols-2">
          <Gallery images={product.images.map((i) => i.url)} name={product.name} />
          <ProductInfo product={product} />
       </section>
       <ExtraInfo />
       <Reviews reviews={product.reviews ?? []} rating={product.rating} count={product.reviewCount} />
      </>
    )
}