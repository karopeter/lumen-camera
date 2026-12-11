import  { Truck, ShieldCheck, RotateCcw, type LucideIcon } from "lucide-react";

type InfoItem = {
  icon: LucideIcon;
  title: string;
  text: string;
};

const items: InfoItem[] = [
    { 
    icon: Truck, 
    title: "Free Shipping", 
    text: "Free express delivery on orders over $99. Arrives in 2–4 business days." 
  },
  { 
   icon: ShieldCheck, 
   title: "2-Year Warranty", 
   text: "Full manufacturer coverage against defects. Lorem ipsum dolor sit amet."
 },
  { 
   icon: RotateCcw, 
   title: "30-Day Returns", 
   text: "Not happy? Return it in original packaging for a full refund." 
},
]

export default function ExtraInfo() {

     return (
       <section className="mt-16 grid gap-4 sm:grid-cols-3">
         {items.map(({ icon: Icon, title, text }) => (
           <div
             key={title}
             className="rounded-2xl bg-stone-900 p-6 transition hover:-translate-y-1 hover:shadow-lg"
           >
             <div className="grid h-12 w-12 place-items-center rounded-xl bg-orange-600/15">
              <Icon className="h-6 w-6 text-orange-500" strokeWidth={1.75} />
             </div>
             <h3 className="mt-4 text-lg font-semibold text-stone-100">{title}</h3>
             <p className="mt-1 text-sm leading-relaxed text-stone-400">{text}</p>
           </div> 
         ))}
       </section>
     );
}