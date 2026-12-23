"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { LayoutDashboard, LogOut, User as UserIcon } from "lucide-react";
import { api } from "@/store/api";
import { toast } from "sonner";
import { Button } from "./ui/button";
import { useAuthStore } from "@/store/auth-store";


export default function AccountMenu() {
     const dispatch = useDispatch();
     const { user, hydrated, logout } = useAuthStore();
     const [open, setOpen] = useState(false);   
     const ref = useRef<HTMLDivElement>(null);

     useEffect(() => {
        const close = (e: MouseEvent) => {
          if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
        };
        document.addEventListener("mousedown", close);
        return () => document.removeEventListener("mousedown", close);
     }, []);

     if (!hydrated) return <div className="h-10 w-10" />

     if (!user) {
      return (
        <Link
         href="/login"
         className="rounded-full px-4 py-2 text-sm font-medium text-stone-300 transition hover:bg-white/10 hover:text-white"
        >
          Sign in
        </Link>
      );
     }

     const name = user.firstName || user.email.split("@")[0];

     return (
        <div ref={ref} className="relative">
         <Button
          onClick={() => setOpen(!open)}
          aria-label="Account menu"
          aria-expanded={open}
          className="grid h-10 w-10 place-items-center rounded-full bg-orange-600 text-sm font-bold uppercase text-white"
         >
            {name[0]}
         </Button>
          {open && (
            <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-stone-900 p-2 text-sm text-stone-200 shadow-xl ring-1 ring-white/10">
             <div className="flex items-center gap-3 px-3 py-2">
              <UserIcon className="h-4 w-4 text-orange-500" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{name}</p>
                <p className="truncate text-xs text-stone-400">{user.email}</p>
             </div>
            </div>
            {user.role === "ADMIN" && (
             <Link href="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-2 hover:bg-white/5">
               <LayoutDashboard className="h-4 w-4" /> Admin Dashboard 
             </Link>
            )}
            <Button
             onClick={() => {
               logout();
               toast.success("You've been signed out");
               dispatch(api.util.resetApiState());
               setOpen(false);
             }}
             className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/5"
            >
                  <LogOut className="h-4 w-4" /> Sign out
            </Button>
            </div>
          )}
        </div>
     )
}