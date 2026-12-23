"use client";
import type { ReactNode } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import * as LabelPrimitive from "@radix-ui/react-label";
import { 
 useForm, type DefaultValues, type FieldValues, type SubmitHandler, type UseFormReturn,
} from "react-hook-form";
import type { z } from "zod";

type FormProps<T extends FieldValues> = {
   schema: z.ZodType<T, T>;
   defaultValues: DefaultValues<T>;
   onSubmit: SubmitHandler<T>;
   children: (form: UseFormReturn<T>) => ReactNode;
   className?: string;
};


export function Form<T extends FieldValues>({
     schema, defaultValues, onSubmit, children, className,
}: FormProps<T>) {
   const form = useForm<T>({ resolver: zodResolver(schema), defaultValues });
   return (
    <form noValidate onSubmit={form.handleSubmit(onSubmit)} className={className}>
      {children(form)}
    </form>
   );
}

type FormFieldProps = {
  label?: string;
  htmlFor?: string;
  error?: string;
  hint?: ReactNode;
  className?: string;
  children: ReactNode;
}


export function FormField({ label, htmlFor, error, hint, className, children }: FormFieldProps) {
    return (
      <div className={className}>
        {label && (
          <LabelPrimitive.Root htmlFor={htmlFor} className="mb-1.5 block text-sm font-medium text-ink/80">
              {label}
          </LabelPrimitive.Root>
        )}
        {children}
        {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
        {error && <p role="alert" className="mt-1 text-xs text-red-500">{error}</p>}
      </div>
    )
}