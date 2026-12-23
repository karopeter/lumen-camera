"use client";
import { useParams } from "next/navigation";
import ProductForm from "@/app/components/admin/ProductForm";
import { useGetProductQuery } from "@/store/api";

export default function EditProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading, isError } = useGetProductQuery(slug);

  if (isLoading) return <div className="h-64 animate-pulse rounded-2xl bg-stone-200" />;
  if (isError || !product) return <p className="text-muted">Product not found.</p>

    return (
     <>
      <h1 className="mb-6 font-serif text-2xl sm:text-3xl">Edit product</h1>
      <ProductForm key={product.id} product={product} />
     </>
    );
}