"use client";
import { useEffect, useState } from 'react';
import { Aperture, Search, User, ShoppingBag, Menu, X, Truck } from "lucide-react";

type NavLink = {
  label: string;
  href: string;
  badge?: string;
};

const links: NavLink[] = [
  { label: "Cameras", href: "#" },
  { label: "Lenses", href: "#" },
  { label: "Accessories", href: "#" },
  { label: "Deals", href: "#", badge: "Sale" },
  { label: "Support", href: "#" },
];

export default function Header() {
   const [open, setOpen] = useState<boolean>(false);
   const [scrolled, setScrolled] = useState<boolean>(false);
   const [active, setActive] = useState<string>("Cameras");

   useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
   }, []);


   return (
    <>
     {/* Announcement bar */}
     <div className="bg-stone-950 text-stone-300">
      <p className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-xs">
       Free express shipping on orders over $99
      </p>
     </div>

     <header
      className={`sticky top-0 z-30 border-b border-white/10 bg-stone-900/90 text-stone-100 backdrop-blur-md transition-shadow ${
       scrolled ? "shadow-lg shadow-black/20" : ""
      }`}
     >
    <div className='mx-auto flex max-w-6xl items-center justify-between px-4 py-3'>
      {/* logo */}
      <a href="#" className="flex items-center gap-2.5">
        <span className='grid h-9 w-9 place-items-center rounded-xl bg-orange-600/15 ring-1 ring-orange-500/30'>
         <Aperture className="h-5 w-5 text-orange-500" strokeWidth={1.75} />
        </span>
        <span className="text-lg font-bold tracking-[0.25em]">LUMEN</span>
      </a>

      {/* Desktop Nav */}
      <nav className="hidden items-center gap-1 md:flex">
       {links.map((l) => {
       const isActive = active === l.label;

         return (
          <a
           key={l.label}
           href={l.href}
           onClick={() => setActive(l.label)}
           className={`group relative flex items-center gap-1.5 px-4 py-2 text-sm font-medium transition-colors ${
            isActive ? "text-white" : "text-stone-400 hover:text-white"
           }`}
          >
           {l.label}
           {l.badge && (
            <span className="rounded-full bg-orange-600 px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">
              {l.badge}
            </span>
           )}

           <span
            className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-orange-500 transition-transform duration-300 ${
                isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
            }`}
           />
          </a>
         )
       })}
      </nav>

      {/* Actions */}
      <div className="flex items-center gap-1">
       <button
        aria-label="Search"
        className="grid h-10 w-10 place-items-center rounded-full text-stone-300 transition hover:bg-white/10 hover:text-white"
       >
         <Search className="h-5 w-5" />
       </button>
       <button
        aria-label='Account'
        className="hidden h-10 w-10 place-items-center rounded-full text-stone-300 transition hover:bg-white/10 hover:text-white sm:grid"
       >
        <User className='h-5 w-5' />
       </button>
       <a
        href="#"
        aria-label="Cart, 0 items"
        className="relative grid h-10 w-10 place-items-center rounded-full text-stone-300 transition hover:bg-white/10 hover:text-white">
         <ShoppingBag className="h-5 w-5" />
          <span className="absolute right-1 top-1 grid h-4 min-w-4 place-items-center rounded-full bg-orange-600 px-1 text-[10px] font-bold leading-none text-white">
          0
        </span>
      </a>
      <button
        className="ml-1 grid h-10 w-10 place-items-center rounded-full bg-white/5 ring-1 ring-white/10 md:hidden"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
        aria-expanded={open}>
         {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>
      </div>
    </div>


        {/* Mobile menu */}
        <div
          className={`grid transition-all duration-300 md:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
        >
          <nav className="overflow-hidden">
            <div className="flex flex-col gap-1 border-t border-white/10 px-4 py-4">
              {links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => {
                    setActive(l.label);
                    setOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active === l.label
                      ? "bg-orange-600/15 text-orange-400"
                      : "text-stone-300 hover:bg-white/5"
                  }`}
                >
                  {l.label}
                  {l.badge && (
                    <span className="rounded-full bg-orange-600 px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                      {l.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>
          </nav>
        </div>
     </header>
    </>
   )
}