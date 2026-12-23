import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { fieldStyles } from "./input";


export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
    return <textarea className={cn(fieldStyles, className)} {...props} />;
}