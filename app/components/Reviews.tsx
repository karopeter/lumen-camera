import { Star, Quote, BadgeCheck } from "lucide-react";

type Accent = {
  card: string;
  avatar: string;
  quote: string;
};

type Review = {
  name: string;
  rating: number;
  date: string;
  text: string;
  accent: Accent;
};

const reviews: Review[] = [
  {
    name: "Amara O.",
    rating: 5,
    date: "Nov 2, 2026",
    text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sharp images and a battery that lasts all day.",
    accent: {
      card: "border-orange-200 bg-gradient-to-br from-orange-50 to-orange-100",
      avatar: "bg-orange-600",
      quote: "text-orange-300",
    },
  },
  {
    name: "Daniel K.",
    rating: 4,
    date: "Oct 19, 2026",
    text: "Sed do eiusmod tempor incididunt ut labore. Great autofocus, menu takes some getting used to.",
    accent: {
      card: "border-teal-200 bg-gradient-to-br from-teal-50 to-teal-100",
      avatar: "bg-teal-600",
      quote: "text-teal-300",
    },
  },
  {
    name: "Chloe M.",
    rating: 5,
    date: "Sep 30, 2026",
    text: "Ut enim ad minim veniam, quis nostrud exercitation. Perfect for travel and portraits.",
    accent: {
      card: "border-rose-200 bg-gradient-to-br from-rose-50 to-rose-100",
      avatar: "bg-rose-600",
      quote: "text-rose-300",
    },
  },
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

export default function Reviews() {
  return (
    <section className="mt-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-serif text-2xl sm:text-3xl">Customer Reviews</h2>
        <div className="flex items-center gap-3 rounded-full bg-stone-900 px-5 py-2 text-stone-100">
          <Star className="h-5 w-5 fill-orange-500 text-orange-500" />
          <span className="text-lg font-bold">4.7</span>
          <span className="text-sm text-stone-400">· 128 reviews</span>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {reviews.map((r) => (
          <article
            key={r.name}
            className={`relative overflow-hidden rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg ${r.accent.card}`}
          >
            <Quote
              className={`absolute right-4 top-4 h-12 w-12 ${r.accent.quote}`}
              strokeWidth={1.5}
            />

            <Stars n={r.rating} />
            <p className="relative mt-4 text-sm leading-relaxed text-stone-800">
              {r.text}
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div
                className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold text-white ${r.accent.avatar}`}
              >
                {initials(r.name)}
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">{r.name}</p>
                <p className="flex items-center gap-1 text-xs text-stone-500">
                  <BadgeCheck className="h-3.5 w-3.5 text-green-600" />
                  Verified buyer · {r.date}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}