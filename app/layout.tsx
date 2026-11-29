import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { STORE_CONFIG } from "@/data/catalog";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-serif",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: `${STORE_CONFIG.brandName} | Getzner, Cashmere & Men's Lace in Kano`,
  description:
    "Wholesale & retail luxury fabrics, CAORLE 150cm cashmere, Austrian Getzner brocade, PETERSBURG men's lace, leather palms & caps at Kantin Kwari Market, Kano.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${jakarta.variable}`}>
      <body className="bg-[#FAF8F5] text-[#141413] font-sans antialiased selection:bg-[#C5A059]/30">
        {children}
      </body>
    </html>
  );
}