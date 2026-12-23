"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import {
  Aperture, ChevronRight, LayoutDashboard, LogOut, Package, PanelLeft, PlusCircle, Store,
} from "lucide-react";
import { api } from "@/store/api";
import { useAuthStore } from "@/store/auth-store";
import RequireAuth from "../RequireAuth";
import ThemeToggle from "../ThemeToggle";

const groups = [
  { title: "Overview", items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }] },
  {
    title: "Catalog",
    items: [
      { href: "/admin/products", label: "Products", icon: Package },
      { href: "/admin/products/new", label: "Add product", icon: PlusCircle },
    ],
  },
];

const crumbLabels: Record<string, string> = { products: "Products", new: "Add product", edit: "Edit" };

function Shell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { user, logout } = useAuthStore();
  const [collapsed, setCollapsed] = useState(false); // desktop
  const [mobileOpen, setMobileOpen] = useState(false); // mobile drawer

  const isActive = (href: string) =>
    href === "/admin" || href === "/admin/products/new"
      ? pathname === href
      : pathname.startsWith(href) && pathname !== "/admin/products/new";

  const segments = pathname.split("/").filter(Boolean).slice(1); // after "admin"
  const crumbs = [
    { label: "Admin", href: "/admin" },
    ...segments.map((s, i) => ({
      label: crumbLabels[s] ?? s,
      href: "/admin/" + segments.slice(0, i + 1).join("/"),
    })),
  ];

  function toggleSidebar() {
    if (window.matchMedia("(min-width: 768px)").matches) setCollapsed((c) => !c);
    else setMobileOpen((o) => !o);
  }

  const name = user?.firstName || user?.email?.split("@")[0] || "Admin";

  return (
    <div className="min-h-screen bg-page text-ink md:flex">
      {mobileOpen && (
        <div className="fixed inset-0 z-30 bg-black/50 md:hidden" onClick={() => setMobileOpen(false)} />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col overflow-hidden border-r border-line bg-surface p-5 transition-all duration-300 md:sticky md:top-0 md:left-auto md:bottom-auto md:z-auto md:h-screen md:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } ${collapsed ? "md:-ml-64" : "md:ml-0"}`}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-orange-100/70 dark:from-orange-500/10 to-transparent" />

        <Link href="/admin" onClick={() => setMobileOpen(false)} className="relative flex items-center gap-3 pb-8">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 shadow-lg shadow-orange-500/30">
            <Aperture className="h-5 w-5 text-white" strokeWidth={1.75} />
          </span>
          <span>
            <span className="block font-bold leading-none tracking-[0.2em]">LUMEN</span>
            <span className="mt-1 block text-[10px] font-semibold uppercase tracking-wider text-muted">Admin console</span>
          </span>
        </Link>

        <nav className="relative flex-1 space-y-6 overflow-y-auto">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">{g.title}</p>
              <div className="space-y-1">
                {g.items.map(({ href, label, icon: Icon }) => {
                  const active = isActive(href);
                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={() => setMobileOpen(false)}
                      className={`relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                       active
                       ? "bg-gradient-to-r from-orange-600 to-amber-500 text-white shadow-md shadow-orange-500/25"
                       : "text-muted hover:bg-ink/5 hover:text-ink"
                      }`}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 h-5 w-1 -translate-y-1/2 rounded-r-full bg-orange-500" />
                      )}
                      <Icon className="h-4 w-4" /> {label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="relative mt-4 border-t border-line pt-4">
          <div className="flex items-center gap-3 rounded-xl bg-surface-2 p-3">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-orange-600 text-sm font-bold uppercase text-white">
              {name[0]}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{name}</p>
              <p className="truncate text-xs text-muted">{user?.email}</p>
            </div>
          </div>
          <Link
            href="/"
            className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-ink/5 hover:text-ink"
          >
            <Store className="h-4 w-4" /> View store
          </Link>
          <button
            onClick={() => {
              logout();
              toast.success("You've been signed out");
              dispatch(api.util.resetApiState());
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-muted hover:bg-red-500/10 hover:text-red-500"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-page/80 px-4 backdrop-blur-md sm:px-8">
          <button
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            aria-expanded={mobileOpen || !collapsed}
            className="grid h-10 w-10 place-items-center rounded-xl text-muted transition hover:bg-ink/10 hover:text-ink"
          >
            <PanelLeft className="h-5 w-5" />
          </button>

          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-1.5 text-sm">
            {crumbs.map((c, i) => (
              <span key={c.href} className="flex min-w-0 items-center gap-1.5">
                {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted" />}
                {i === crumbs.length - 1 ? (
                  <span className="truncate font-semibold">{c.label}</span>
                ) : (
                  <Link href={c.href} className="truncate text-muted hover:text-ink">{c.label}</Link>
                )}
              </span>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1">
            <ThemeToggle />
          </div>
        </header>

        <main className="relative overflow-hidden p-4 sm:p-8">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />
          <div className="relative">{children}</div>
        </main>
      </div>
    </div>
  );
}

export default function AdminShell({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth role="ADMIN">
      <Shell>{children}</Shell>
    </RequireAuth>
  );
}