import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";


export const fieldStyles = 
    "w-full rounded-xl border border-line bg-surface-2 px-4 py-3 text-ink placeholder:text-muted outline-none transition focus:border-orange-500 focus:ring-2 focus:ring-orange-500/30";


export function Input({ className, ...props}: ComponentProps<"input">)  {
    return <input className={cn(fieldStyles, className)} {...props} />;
}