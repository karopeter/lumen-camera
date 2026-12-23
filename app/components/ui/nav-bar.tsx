import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";


export function NavBar({ className, ...props}: ComponentProps<"nav">) {
         return <nav className={cn(className)} {...props} />;
}