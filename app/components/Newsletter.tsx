"use client";
import { z } from "zod";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Form } from "./ui/form";
import { useState } from "react";
import { Mail, Send, CheckCircle2, Tag, Sparkles, Camera } from "lucide-react";

const newsletterSchema = z.object({
   email: z.email("Enter a valid email address."),
});

const perks = [
  { icon: Tag, label: "10% off first order" },
  { icon: Sparkles, label: "New arrivals first" },
  { icon: Camera, label: "Photography tips" },
];

export default function Newsletter() {
  const [sent, setSent] = useState<boolean>(false);

  return (
    <section className="mx-auto max-w-6xl px-4 pb-16 pt-4">
      <div className="relative overflow-hidden rounded-3xl bg-stone-900 px-6 py-12 text-center sm:px-12 sm:py-16">
        {/* Soft glows */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange-600/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-teal-500/20 blur-3xl" />

        <div className="relative mx-auto flex max-w-xl flex-col items-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-600/15 ring-1 ring-orange-500/30">
            <Mail className="h-7 w-7 text-orange-500" strokeWidth={1.75} />
          </div>

          <h2 className="mt-6 font-serif text-3xl text-stone-100 sm:text-4xl">
            Get 10% off your first order
          </h2>
          <p className="mt-3 text-stone-400">
            Subscribe for new arrivals, photography tips and exclusive deals.
          </p>

          {sent ? (
            <div className="mt-8 flex items-center gap-2 rounded-full bg-green-500/10 px-6 py-3 text-green-400 ring-1 ring-green-500/30">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-semibold">Thanks for subscribing!</span>
            </div>
          ) : (
          <Form
           schema={newsletterSchema}
           defaultValues={{ email: "" }}
           onSubmit={() => setSent(true)}
           className="mt-8 flex w-full flex-col gap-3 sm:flex-row"
          >
            {({ register, formState: { errors } }) => (
              <>
               <div className="flex-1">
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-500" />
                  <Input
                    {...register("email")}
                    type="email"
                    placeholder="you@mailnator.com"
                    aria-label="Email address"
                    className="rounded-full border-stone-700 bg-stone-800 py-3.5 pl-12 pr-5 text-stone-100 placeholder:text-stone-500" 
                  />
                </div>
                {errors.email && (
                  <p role="alert" className="mt-2 text-left text-sm text-red-400">{errors.email.message}</p>
                )}
               </div>
               <Button
                 type="submit"
                 className="flex items-center justify-center gap-2 rounded-full bg-orange-600 px-7 py-3.5 font-semibold text-white hover:bg-orange-500 sm:self-start"
               >
                 Subscribe 
                 <Send className="h-4 w-4" />
               </Button>
              </>
            )}
          </Form>
          )}

          <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-stone-400">
            {perks.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4 text-orange-500" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}