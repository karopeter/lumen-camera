"use client";
import { useState } from 'react';

const links:string[] = ["Camera", "Lenses", "Accessories", "Deals", "Support"];

export default function Header() {
   const [open, setOpen] = useState<boolean>(false);


   return (
    <header className="sticky top-0 z-20 bg-stone-900 text-stone-100">
      <div className='mx-auto flex max-x-6xl items-center justify-between px-4 py-4'>
       <a href="#" className="text-xl font-bold tracking-widest">
         <span className="mr-2 text-orange-500">◉</span>LUMEN
       </a>

       <nav className="hidden gap-8 text-sm md:flex">
        {links.map((l) => (
            <a key={l} href="#" className="hover:text-organge-500">{l}</a>
        ))}
       </nav>

       <div className="flex items-center gap-4">
         <a href="#" className="text-sm hover:text-orange-500">Cart (0)</a>
         <button
          className='md:hidden'
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
         >
         {open ? "✕" : "☰"}
         </button>
       </div>
      </div>

      {open && (
        <nav className="flex flex-col gap-3 border-t border-white/10 px-4 py-4 md:hidden">
          {links.map((l) => (
            <a key={l} href="#">{l}</a>
          ))}
        </nav>
      )}
    </header>
   );
}