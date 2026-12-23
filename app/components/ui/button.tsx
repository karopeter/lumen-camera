import type { ComponentProps } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

const variants = {
    plain: "", 
    primary: 
       "flex w-full items-center justify-center gap-2 rounded-full bg-orange-600 py-3.5 font-semibold text-white hover:bg-orange-500",
};

type ButtonProps = ComponentProps<"button"> & {
    variant?: keyof typeof variants; 
    loading?: boolean;
};

export function Button({
   variant = "plain", loading, disabled, type = "button", className, children, ...props 
}: ButtonProps) {
   return (
    <button
     type={type}
     disabled={disabled || loading}
     className={cn("transition disabled:opacity-60", variants[variant], className)}
     {...props}
    >
     {loading && <Loader2 className="h-4 w-4 animate-spin" />}
     {children}
    </button>
   );
}