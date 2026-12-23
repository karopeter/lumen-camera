"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pencil, PlusCircle, Trash2, Search } from "lucide-react";
import { useDeleteProductMutation, useGetProductsQuery } from "@/store/api";
import { formatPrice, getErrorMessage } from "@/lib/utils";
import { DataTable, type Column  } from "../ui/data-table";
import { Button } from "../ui/button";
import type { Product } from "@/lib/types";
import { toast } from "sonner";


function StockBadge({ stock }: { stock: number }) {
    const style = 
      stock === 0
        ? "bg-red-500/15 text-red-600 dark:text-red-400"
        : stock <= 5
          ? "bg-amber-500/15 text-amber-600 dark:text-amber-400"
          : "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400";
      return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${style}`}>{stock === 0 ? "Out of stock" : stock}</span>;
   }


export default function ProductsClient() {
 const { data, isLoading, isError } = useGetProductsQuery();
 const [deleteProduct, { isLoading: deleting }] = useDeleteProductMutation();
  const [q, setQ] = useState("");
  const rows = (data ?? []).filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
 



 async function onDelete(p: Product) {
     if (!confirm(`Delete "${p.name}"? Its images are removed too.`)) return;
     try {
      await deleteProduct(p.id).unwrap();
      toast.success("Product deleted");
     } catch (err) {
       toast.error(getErrorMessage(err));
     }
 }

 const columns: Column<Product>[] = [
    {
    id: "product",
    header: "Product",
    cell: ({ row: { original: p } }) => (
      <div className="flex items-center gap-3">
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-2">
          {p.images[0] && <Image src={p.images[0].url} alt="" fill sizes="48px" className="object-cover" />}
        </div>
        <div>
          <p className="font-medium text-ink">{p.name}</p>
          <p className="text-xs text-muted">/{p.slug}</p>
        </div>
      </div>
    ),
  },
  { id: "price", header: "Price", cell: ({ row }) => formatPrice(row.original.priceCents) },
  { id: "stock", header: "Stock", cell: ({ row }) => <StockBadge stock={row.original.stock} /> },
  {
    id: "actions",
    header: "Actions",
    meta: { className: "text-right" },
    cell: ({ row: { original: p } }) => (
      <div className="flex justify-end gap-1">
        <Link href={`/admin/products/${p.slug}/edit`} aria-label="Edit"
          className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:bg-orange-500/10 hover:text-orange-600">
          <Pencil className="h-4 w-4" />
        </Link>
        <Button disabled={deleting} onClick={() => onDelete(p)} aria-label="Delete"
          className="grid h-9 w-9 place-items-center rounded-lg text-red-500 hover:bg-red-500/10">
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    ),
  },
 ];

    return (
        <>
         <div className="flex flex-wrap items-center justify-between gap-3">
           <h1 className="font-serif text-2xl sm:text-3xl">Products</h1>
           <Link href="/admin/products/new" className="flex items-center gap-2 rounded-full bg-orange-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-orange-500">
             <PlusCircle className="h-4 w-4" /> Add product
           </Link>
         </div>

        {isError && <p className="mt-6 text-red-600">{"Couldn't load products."}</p>}
        {isLoading && <div className="mt-6 h-40 animate-pulse rounded-2xl bg-surface-2" />}

     {data && (
  <>
    <div className="relative mt-6 max-w-sm">
      <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-500" />
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..."
       className="w-full rounded-full border border-line bg-surface py-2.5 pl-11 pr-4 text-sm shadow-sm outline-none placeholder:text-muted focus:border-orange-500" />
    </div>

   <DataTable 
     columns={columns}
     data={rows}
     emptyMessage="No products found."
     className="mt-4"
   />
  </>
)}
  </>
  );
}