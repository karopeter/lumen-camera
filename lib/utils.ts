export function getErrorMessage(err: unknown): string {
  const e = err as { status?: number | string; data?: { message?: string | string[] } };
  if (e?.status === "FETCH_ERROR") return "Can't reach the server. Is the API running?";
  const msg = e?.data?.message;
  if (Array.isArray(msg)) return msg.join(". ");
  return msg ?? "Something went wrong. Please try again.";
}


export const formatPrice = (cents: number) => 
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD"}).format(cents / 100);


export const slugify = (s: string) => 
    s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");


// "1899.99" -> 189999, invalid -> null
export function toCents(value: string): number | null {
    const n  = Number(value);
    return value.trim() !== "" && Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : null;
}


// Blocks open redirects such as ?next=//evil.com
export const safeNext = (next: string | null) => 
    next && next.startsWith("/") && !next.startsWith("//") ? next : null;