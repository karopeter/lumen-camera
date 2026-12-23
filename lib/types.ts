export type Role = "USER" | "ADMIN";
export type User = { 
  id: number; 
  email: string; 
  firstName: string | null;
  lastName: string | null;
  role: Role;
}

export type AuthResponse = {  accessToken: string;  user: User };

export type ProductImage = {
 id: number;
 url: string;
 publicId: string;
 position: number;
}

export type Review = {
    id: number;
    name: string;
    rating: number;
    comment: string;
    createdAt: string;
}

export type Product = {
  id: number;
  slug: string;
  name: string;
  description: string;
  priceCents: number;
  comparePriceCents: number | null;
  stock: number;
  rating: number;
  reviewCount: number;
  images: ProductImage[];
  reviews?: Review[];
}

export type ProductInput = {
  name: string;
  slug: string;
  description: string;
  priceCents: number;
  comparePriceCents: number | null;
  stock: number;
}

export type AdminStats = {
    products: number;
    users: number;
    subscribers: number;
    inventoryValueCents: number;
    outOfStock: number;
    needsRestock: { id: number; name: string; slug: string; stock: number }[];
};

export type AnalyticsPoint = { date: string; users: number; subscribers: number; products: number };
export type Analytics  = { days: number; points: AnalyticsPoint[] };