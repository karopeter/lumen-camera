"use client";
import React, { useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Loader2, ShieldAlert } from "lucide-react";
import { useAuthStore } from "@/store/auth-store";
import type { Role } from "@/lib/types";

export default function RequireAuth({ role, children }: { role?: Role; children: React.ReactNode }) {
    const router = useRouter();
    const pathname = usePathname();
    const { token, user, hydrated } = useAuthStore();

    useEffect(() => {
     if (hydrated && !token) router.replace(`/login?next=${encodeURIComponent(pathname)}`);
    }, [hydrated, token, pathname, router]);

    if (!hydrated || !token || !user) {
       return (
         <div className="grid min-h-screen place-items-center">
          <Loader2 className="h-6 w-6 animate-spin text-orange-600" />
         </div>
       );
    }

    if (role && user.role !== role) {
    return (
      <div className="grid min-h-screen place-items-center px-4">
        <div className="max-w-sm rounded-3xl bg-stone-900 p-8 text-center text-stone-100">
          <ShieldAlert className="mx-auto h-10 w-10 text-orange-500" />
          <h1 className="mt-4 font-serif text-xl">Admins only</h1>
          <p className="mt-2 text-sm text-stone-400">Your account doesn’t have access to this area.</p>
          <Link href="/" className="mt-6 inline-block rounded-full bg-orange-600 px-6 py-2.5 text-sm font-semibold">
            Back to store
          </Link>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}