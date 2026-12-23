import { Star, Quote, BadgeCheck } from "lucide-react";
import type { Review } from "@/lib/types";



type Accent = { card: string; avatar: string; quote: string };

const accents: Accent[] = [
  { card: "border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100 dark:border-orange-500/20 dark:from-orange-500/10 dark:to-orange-500/5", avatar: "bg-orange-600", quote: "text-orange-300" },
  { card: "border-teal-200 bg-gradient-to-br from-teal-50 to-teal-100 dark:border-orange-500/20 dark:from-orange-500/10 dark:to-orange-500/5", avatar: "bg-teal-600", quote: "text-teal-300" },
  { card: "border-rose-200 bg-gradient-to-br from-rose-50 to-rose-100 dark:border-orange-500/20 dark:from-orange-500/10 dark:to-orange-500/5", avatar: "bg-rose-600", quote: "text-rose-300" },
];

function Stars({ n }: { n: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${n} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i <= n ? "fill-orange-500 text-orange-500" : "fill-transparent text-stone-300"
          }`}
        />
      ))}
    </div>
  );
}

function initials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .replace(".", "");
}

export default function Reviews({ reviews = [], rating = 0, count = 0 }: { reviews?: Review[]; rating?: number; count?: number }) {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-2xl sm:text-3xl">Customer Reviews</h2>
        <div className="flex items-center gap-3 rounded-full bg-stone-900 px-5 py-2 text-stone-100">
          <Star className="h-5 w-5 fill-orange-500 text-orange-500" />
          <span className="text-lg font-bold">{rating.toFixed(1)}</span>
          <span className="text-sm text-stone-400">· {count} reviews </span>
        </div>
      </div>

      {reviews.length === 0 && <p className="mt-6 text-stone-500">No reviews yet.</p>}

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((r, i) => {
          const accent = accents[i % accents.length];
          return (
             <article
            key={r.id}
            className={`relative overflow-hidden rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${accent.card}`}
          >
            <Quote
             className={`absolute right-4 top-4 h-12 w-12 ${accent.quote}`}
              strokeWidth={1.5}
            />

            <Stars n={r.rating} />
            <p className="relative mt-4 text-sm leading-relaxed text-ink">
              {r.comment}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white ${accent.avatar}`}
              >
                {initials(r.name)}
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-ink">{r.name}</p>
                <p className="flex items-center gap-1 text-xs text-muted">
                  <BadgeCheck className="h-3.5 w-3.5 text-green-600" />
                 Verified buyer · {new Date(r.createdAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                </p>
              </div>
            </div>
          </article>
          );
        })}
      </div>
    </section>
  );
}