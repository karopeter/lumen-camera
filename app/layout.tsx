import type { Metadata } from "next";
import "./globals.css";
import Providers from "./components/Providers";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "Aperture X200 Mirrorless Camera | LUMEN",
  description: "Shop the Aperture X200 full-frame mirrorless camera.",
};

const themeScript = `(function(){try{var t=localStorage.getItem('lumen-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark')}catch(e){}})()`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
         <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-page text-ink antialiased">
        <Providers>{children}</Providers>
        <Toaster position="top-center" richColors closeButton />
      </body>
    </html>
  );
}