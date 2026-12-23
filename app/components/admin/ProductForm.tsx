"use client";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { toast } from "sonner";
import { ImagePlus, Trash2, X } from "lucide-react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Form, FormField } from "../ui/form";
import {
  useCreateProductMutation,
  useDeleteImageMutation,
  useUpdateProductMutation,
  useUploadImageMutation,
} from "@/store/api";
import type { Product } from "@/lib/types";
import { getErrorMessage, slugify, toCents } from "@/lib/utils";

const productSchema = z.object({
  name: z.string().trim().min(1, "Name is required."),
  slug: z.string().trim().regex(/^[a-z0-9-]+$/, "Lowercase letters, numbers and hyphens only."),
  description: z.string().trim().min(1, "Description is required."),
  price: z.string().refine((v) => toCents(v) !== null, "Enter a valid price."),
  compare: z.string().refine((v) => !v.trim() || toCents(v) !== null, "Enter a valid compare-at price."),
  stock: z.string().regex(/^\s*\d+\s*$/, "Stock must be a whole number."),
});

type ProductValues = z.infer<typeof productSchema>;

const MAX_IMAGES = 5;
const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp"];

const card = "rounded-2xl bg-surface p-6 shadow-sm ring-1 ring-line";
const removeButton =
  "absolute right-1.5 top-1.5 grid h-7 w-7 place-items-center rounded-full bg-stone-950/80 text-white hover:bg-red-600";

export default function ProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const [createProduct] = useCreateProductMutation();
  const [updateProduct] = useUpdateProductMutation();
  const [uploadImage] = useUploadImageMutation();
  const [deleteImage, { isLoading: deletingImage }] = useDeleteImageMutation();

  // If creation succeeds but an upload fails, a retry updates instead of creating again
  const [saved, setSaved] = useState<Product | null>(null);
  const target = product ?? saved;
  const existing = target?.images ?? [];

  const [slugTouched, setSlugTouched] = useState(Boolean(product));
  const [files, setFiles] = useState<File[]>([]);
  const [status, setStatus] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const previews = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => previews.forEach((url) => URL.revokeObjectURL(url)), [previews]);

  const defaultValues: ProductValues = {
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    description: product?.description ?? "",
    price: product ? String(product.priceCents / 100) : "",
    compare: product?.comparePriceCents ? String(product.comparePriceCents / 100) : "",
    stock: product ? String(product.stock) : "",
  };

  function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const picked = Array.from(e.target.files ?? []);
    const valid = picked.filter((f) => ALLOWED.includes(f.type) && f.size <= MAX_BYTES);
    setError(valid.length < picked.length ? "Only JPG, PNG or WebP files up to 5 MB are accepted." : null);
    const room = Math.max(MAX_IMAGES - existing.length - files.length, 0);
    setFiles((prev) => [...prev, ...valid.slice(0, room)]);
    e.target.value = "";
  }

  async function onSubmit(v: ProductValues) {
    setError(null);
    const payload = {
      name: v.name,
      slug: v.slug,
      description: v.description,
      priceCents: toCents(v.price)!,
      comparePriceCents: v.compare.trim() ? toCents(v.compare) : null,
      stock: Number(v.stock),
    };

    try {
      setStatus("Saving product...");
      const result = target
        ? await updateProduct({ id: target.id, ...payload }).unwrap()
        : await createProduct(payload).unwrap();
      setSaved(result);

      const queue = [...files];
      for (let i = 0; i < queue.length; i++) {
        setStatus(`Uploading image ${i + 1} of ${queue.length}...`);
        await uploadImage({ id: result.id, file: queue[i] }).unwrap();
        setFiles((f) => f.slice(1));
      }
      toast.success(product ? "Product updated" : "Product created");
      router.push("/admin/products");
    } catch (err) {
      const message = getErrorMessage(err);
      setError(message);
      toast.error(message);
      setStatus(null);
    }
  }

  return (
    <Form
      schema={productSchema}
      defaultValues={defaultValues}
      onSubmit={onSubmit}
      className="grid gap-6 lg:grid-cols-3"
    >
      {({ register, setValue, watch, formState: { errors } }) => (
        <>
          {/* Details */}
          <div className={`${card} space-y-5 bg-gradient-to-br from-orange-50/70 to-surface dark:from-surface lg:col-span-2`}>
            <h2 className="font-semibold text-ink">Product details</h2>

            <FormField label="Name" htmlFor="name" error={errors.name?.message}>
              <Input
                id="name"
                placeholder="Aperture X200 Mirrorless Camera"
                {...register("name", {
                  onChange: (e) => {
                    if (!slugTouched) setValue("slug", slugify(e.target.value));
                  },
                })}
              />
            </FormField>

            <FormField
              label="URL slug"
              htmlFor="slug"
              error={errors.slug?.message}
              hint="Lowercase letters, numbers and hyphens. Must be unique."
            >
              <Input
                id="slug"
                placeholder="aperture-x200"
                {...register("slug", { onChange: () => setSlugTouched(true) })}
              />
            </FormField>

            <FormField
              label="Description"
              htmlFor="description"
              error={errors.description?.message}
              hint={`${watch("description").trim().split(/\s+/).filter(Boolean).length} words (the product page is designed around ~60)`}
            >
              <Textarea id="description" rows={6} {...register("description")} />
            </FormField>

            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label="Price (USD)" htmlFor="price" error={errors.price?.message}>
                <Input id="price" inputMode="decimal" placeholder="1899.00" {...register("price")} />
              </FormField>
              <FormField label="Compare-at (optional)" htmlFor="compare" error={errors.compare?.message}>
                <Input id="compare" inputMode="decimal" placeholder="2199.00" {...register("compare")} />
              </FormField>
              <FormField label="Stock" htmlFor="stock" error={errors.stock?.message}>
                <Input id="stock" inputMode="numeric" placeholder="25" {...register("stock")} />
              </FormField>
            </div>
          </div>

          {/* Images + submit */}
          <div className="space-y-4">
            <div className={`${card} bg-gradient-to-br from-teal-50/70 to-surface dark:from-surface`}>
              <h2 className="font-semibold text-ink">Images</h2>
              <p className="mt-1 text-xs text-muted">
                Up to {MAX_IMAGES}. JPG, PNG or WebP, max 5 MB each. The first is the main image.
              </p>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {existing.map((img) => (
                  <div key={img.id} className="group relative aspect-square overflow-hidden rounded-xl bg-surface-2 ring-1 ring-line">
                    <Image src={img.url} alt="" fill sizes="120px" className="object-cover" />
                    {target && (
                      <Button
                        disabled={deletingImage}
                        onClick={() =>
                          deleteImage({ productId: target.id, imageId: img.id })
                            .unwrap()
                            .catch((err) => toast.error(getErrorMessage(err)))
                        }
                        aria-label="Delete image"
                        className={removeButton}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    )}
                  </div>
                ))}

                {previews.map((src, i) => (
                  <div key={src} className="relative aspect-square overflow-hidden rounded-xl bg-surface-2 ring-2 ring-orange-500">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt="" className="h-full w-full object-cover" />
                    <Button
                      onClick={() => setFiles((f) => f.filter((_, idx) => idx !== i))}
                      aria-label="Remove"
                      className={removeButton}
                    >
                      <X className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                ))}
              </div>

              {existing.length + files.length < MAX_IMAGES && (
                <label className="mt-4 flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-muted/40 py-6 text-sm font-medium text-muted transition hover:border-orange-500 hover:bg-orange-500/5 hover:text-orange-600 dark:hover:text-orange-400">
                  <ImagePlus className="h-5 w-5" /> Add images
                  <input type="file" multiple accept={ALLOWED.join(",")} onChange={onPick} className="sr-only" />
                </label>
              )}
            </div>

            {error && (
              <p role="alert" className="rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400 ring-1 ring-red-500/30">
                {error}
              </p>
            )}

            <Button
              type="submit"
              variant="primary"
              loading={status !== null}
              className="shadow-lg shadow-orange-500/25"
            >
              {status ?? (target ? "Save changes" : "Create product")}
            </Button>
          </div>
        </>
      )}
    </Form>
  );
}