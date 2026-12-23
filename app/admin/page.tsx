"use client";
import { useState } from "react";
import Link from "next/link";
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from "recharts";
import { AlertTriangle, Boxes, DollarSign, Mail, Users, type LucideIcon } from "lucide-react";
import { Button } from "../components/ui/button";
import { useGetAnalyticsQuery, useGetProductsQuery, useGetStatsQuery } from "@/store/api";
import { formatPrice } from "@/lib/utils";
import type { AnalyticsPoint } from "@/lib/types";

const panel = "rounded-2xl bg-surface ring-1 ring-line shadow-sm";
const tint = {
  orange: "bg-gradient-to-br from-orange-50 to-surface dark:from-orange-500/15 dark:to-surface",
  teal: "bg-gradient-to-br from-teal-50 to-surface dark:from-teal-500/15 dark:to-surface",
  rose: "bg-gradient-to-br from-rose-50 to-surface dark:from-rose-500/15 dark:to-surface",
};
const TONES = {
  orange: "from-orange-600 to-amber-500 shadow-orange-500/25",
  emerald: "from-emerald-600 to-teal-500 shadow-emerald-500/25",
  violet: "from-violet-600 to-indigo-500 shadow-violet-500/25",
  rose: "from-rose-600 to-pink-500 shadow-rose-500/25",
} as const;

const RANGES = [7, 30, 90];
const METRICS: { key: keyof Omit<AnalyticsPoint, "date">; label: string; color: string }[] = [
  { key: "users", label: "New users", color: "#f97316" },
  { key: "subscribers", label: "Subscribers", color: "#14b8a6" },
  { key: "products", label: "Products added", color: "#f43f5e" },
];
const tooltipStyle = {
  background: "var(--surface)",
  border: "1px solid var(--line)",
  borderRadius: 12,
  color: "var(--ink)",
};
const fmtDate = (d: string) =>
  new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

function StatCard({
  icon: Icon, label, value, tone,
}: {
  icon: LucideIcon; label: string; value: string | number; tone: keyof typeof TONES;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-white shadow-lg ${TONES[tone]}`}>
      <div className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/15" />
      <div className="relative grid h-10 w-10 place-items-center rounded-xl bg-white/20 ring-1 ring-white/30">
        <Icon className="h-5 w-5" />
      </div>
      <p className="relative mt-4 text-2xl font-bold">{value}</p>
      <p className="relative text-sm text-white/85">{label}</p>
    </div>
  );
}

export default function DashboardPage() {
  const [days, setDays] = useState(30);
  const [metric, setMetric] = useState(METRICS[0]);
  const { data: s, isLoading, isError } = useGetStatsQuery();
  const { data: analytics, isFetching } = useGetAnalyticsQuery(days);
  const { data: products } = useGetProductsQuery();

  const total = analytics?.points.reduce((sum, p) => sum + p[metric.key], 0) ?? 0;
  const stockData = (products ?? []).map((p) => ({
    name: p.name.split(" ").slice(0, 2).join(" "),
    stock: p.stock,
  }));

  return (
    <>
      <h1 className="font-serif text-2xl sm:text-3xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">Store overview and growth.</p>
      {isError && <p className="mt-6 text-red-600 dark:text-red-400">{"Couldn't load stats."}</p>}
      {isLoading && <div className="mt-6 h-32 animate-pulse rounded-2xl bg-surface-2" />}

      {s && (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={Boxes} label="Products" value={s.products} tone="orange" />
          <StatCard icon={DollarSign} label="Inventory value" value={formatPrice(s.inventoryValueCents)} tone="emerald" />
          <StatCard icon={Users} label="Registered users" value={s.users} tone="violet" />
          <StatCard icon={Mail} label="Newsletter subscribers" value={s.subscribers} tone="rose" />
        </div>
      )}

      <section className={`${panel} ${tint.orange} mt-6 p-5 sm:p-6`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="font-semibold">{metric.label}</h2>
            <p className="mt-1 text-3xl font-bold" style={{ color: metric.color }}>{total}</p>
            <p className="text-xs text-muted">last {days} days</p>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="flex rounded-full bg-surface-2 p-1">
              {RANGES.map((r) => (
                <Button
                 key={r}
                 onClick={() => setDays(r)}
                 className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                     days === r ? "bg-orange-600 text-white" : "text-muted hover:text-ink"
                 }`}
                >
                {r}d
                </Button>
              ))}
            </div>
            <div className="flex flex-wrap justify-end gap-2">
              {METRICS.map((m) => (
                <Button
                 key={m.key}
                 onClick={() => setMetric(m)}
                 className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium ring-1 ${
                   metric.key === m.key ? "bg-ink/10 text-ink ring-ink/20" : "text-muted ring-line hover:text-ink"
                }`}
                >
                  <span className="h-2 w-2 rounded-full" style={{ background: m.color }} />
                {m.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <div className={`mt-6 h-72 transition-opacity ${isFetching ? "opacity-50" : ""}`}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={analytics?.points ?? []} margin={{ left: -20, right: 8, top: 8 }}>
              <defs>
                <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={metric.color} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={metric.color} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="var(--line)" vertical={false} />
              <XAxis dataKey="date" tickFormatter={fmtDate} stroke="#78716c" fontSize={12} tickLine={false} axisLine={false} minTickGap={24} />
              <YAxis stroke="#78716c" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
              <Tooltip contentStyle={tooltipStyle} labelFormatter={(l) => fmtDate(String(l))} />
              <Area type="monotone" dataKey={metric.key} name={metric.label} stroke={metric.color} strokeWidth={2} fill="url(#fill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <section className={`${panel} ${tint.teal} p-5 sm:p-6`}>
          <h2 className="font-semibold">Stock levels</h2>
          <div className="mt-4 h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stockData} margin={{ left: -20, right: 8 }}>
                <CartesianGrid stroke="var(--line)" vertical={false} />
                <XAxis dataKey="name" stroke="#78716c" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="#78716c" fontSize={12} tickLine={false} axisLine={false} allowDecimals={false} />
                <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(120,113,108,0.12)" }} />
                <Bar dataKey="stock" fill="#14b8a6" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className={`${panel} ${tint.rose} p-5 sm:p-6`}>
          <div className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-orange-500" />
            <h2 className="font-semibold">Needs restock</h2>
            {s && <span className="text-sm text-muted">({s.outOfStock} out of stock)</span>}
          </div>
          {s?.needsRestock.length === 0 ? (
            <p className="mt-4 text-sm text-muted">Everything is well stocked.</p>
          ) : (
            <ul className="mt-4 divide-y divide-line">
              {s?.needsRestock.map((p) => (
                <li key={p.id} className="flex items-center justify-between py-3 text-sm">
                  <span>{p.name}</span>
                  <span className="flex items-center gap-4">
                    <span
                      className={
                        p.stock === 0
                          ? "font-semibold text-red-600 dark:text-red-400"
                          : "text-amber-600 dark:text-amber-400"
                      }
                    >
                      {p.stock === 0 ? "Out of stock" : `${p.stock} left`}
                    </span>
                    <Link
                      href={`/admin/products/${p.slug}/edit`}
                      className="font-semibold text-orange-600 hover:underline dark:text-orange-400"
                    >
                      Restock
                    </Link>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </>
  );
}