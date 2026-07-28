import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://verdecoffee.example"),
  title: { default: "VERDE COFFEE | Specialty Coffee, Thoughtfully Crafted", template: "%s | VERDE COFFEE" },
  description: "A neighborhood specialty coffee house serving considered espresso, slow mornings, and memorable moments.",
  keywords: ["specialty coffee", "artisan coffee", "coffee shop", "VERDE COFFEE"],
  openGraph: {
    title: "VERDE COFFEE — Crafted Coffee. Exceptional Moments.",
    description: "A considered coffee experience, from origin to cup.",
    images: [{ url: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1600&q=80", width: 1600, height: 900 }],
    type: "website",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
