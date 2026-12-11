import { 
  Camera,  
  Play,
  AtSign,
  Share2,
  MapPin, 
  Phone,
  Mail, 
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

type Column = {
    title: string;
    links: string[];
}

type Social = {
  icon: LucideIcon;
  label: string;
}


const columns: Column[] = [
 { title: "Shop", links: ["Cameras", "Lenses", "Accessories", "Deals"] },
  { title: "Support", links: ["Contact Us", "Shipping", "Returns", "Warranty"] },
  { title: "Company", links: ["About", "Careers", "Blog", "Stores"] },
];

const socials: Social[] = [
  { icon: Camera, label: "Instagram" },
  { icon: Play, label: "YouTube" },
  { icon: AtSign, label: "X" },
  { icon: Share2, label: "Facebook" },
];

const contacts = [
  { icon: MapPin, text: "123 Lorem Street, Ipsum City" },
  { icon: Phone, text: "+1 (555) 000-0000" },
  { icon: Mail, text: "hello@lumen.example" },
];

export default function Footer() {
    return (
      <footer className="relative overflow-hidden rounded-t-3xl bg-gradient-to-b from-stone-900 to-stone-950 text-stone-100">
        {/* Top gradient line */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500 to-transparent" />

        {/* Soft Glows */}
        <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-orange-600/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-teal-500/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-5">
            {/* Brand */}
            <div className="sm:col-span-2">
              <p className="flex items-center gap-2 text-xl font-bold tracking-widest   ">
               <span className="grid h-9 w-9 place-items-center rounded-full bg-orange-600/15 text-orange-500 ring-1 ring-orange-500/30">
              ◉
            </span>
            LUMEN
              </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-stone-400">
               Cameras and gear for every story. Lorem ipsum dolor sit amet,
               consectetur adipiscing elit.
          </p>

            <ul className="mt-6 space-y-3 text-sm text-stone-400">
              {contacts.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-3">
                  <Icon className="h-4 w-4 text-orange-500" />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex gap-3">
                {socials.map(({ icon: Icon, label }) => (
                    <a
                     key={label}
                     href="#"
                     aria-label={label}
                     className="grid h-10 w-10 place-items-center rounded-full bg-stone-800 text-stone-300 ring-1 ring-stone-700 transition hover:-translate-y-1 hover:bg-orange-600 hover:text-white hover:ring-orange-500"
                    >
                    <Icon className="h-4 w-4" />
                    </a>
                ))}
            </div>
            </div>

            {/* Link Columns */}
            {columns.map(({ title, links }) => (
              <div key={title}>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-stone-100">
                  {title}
                </h3>
                <ul className="mt-4 space-y-3 text-sm text-stone-400">
                 {links.map((l) => (
                  <li key={l}>
                    <a
                     href="#"
                     className="group inline-flex items-center gap-1 transition hover:text-orange-400"
                    >
                     {l}
                     <ArrowUpRight className="h-3.5 w-3.5 -translate-x-1 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    </a>
                  </li>
                 ))}
                </ul>
              </div>
            ))}
        </div>

        {/* Bottom Bar */}
        <div className="relative border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-stone-500 sm:flex-row">
             <p>© 2026 LUMEN Camera Store. All rights reserved.</p>
             <div className="flex gap-5">
                <a href="#" className="hover:text-orange-400">Privacy Policy</a>
                <a href="#" className="hover:text-orange-400">Terms of Service</a>
             </div>
          </div>
        </div>
      </footer>
    )
}