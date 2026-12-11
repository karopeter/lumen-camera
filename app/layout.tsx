import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aperture X200 Mirrorless Camera | LUMEN",
  description: "Shop the Aperture X200 full-frame mirrorless camera.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-stone-100 text-stone-900 antialiased">{children}</body>
    </html>
  );
}