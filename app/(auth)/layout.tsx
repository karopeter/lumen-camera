

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
     <div className="relative grid min-h-screen place-items-center overflow-hidden bg-stone-950 px-4 py-12">
      <div className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-orange-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-teal-500/10 blur-3xl" />
       <div className="relative w-full max-w-md">{children}</div>
     </div>
    );
}