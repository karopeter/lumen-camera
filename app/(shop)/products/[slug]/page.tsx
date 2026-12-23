import { Suspense } from "react";
import ProductView from "@/app/components/ProductView";


async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <ProductView slug={slug} />;
}


export default function ProductPage({ params}: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="h-96 animate-pulse rounded-3xl bg-surface-2"/>}>
        <ProductContent params={params} />  
    </Suspense>
  )
}