import type {  ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function HeaderBar({ className, ...props}: ComponentProps<"header">) {
     return <header className={cn("sticky top-0 z-30", className)} {...props} />;
}