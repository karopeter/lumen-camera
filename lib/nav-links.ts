export type NavLink = {
  label: string;
  href: string;
  badge?: string;
};

export const links: NavLink[] = [
  { label: "Cameras", href: "#" },
  { label: "Lenses", href: "#" },
  { label: "Accessories", href: "#" },
  { label: "Deals", href: "#", badge: "Sale" },
  { label: "Support", href: "#" },
];