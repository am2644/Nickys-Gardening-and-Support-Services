import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import IconSprite from "@/components/site/IconSprite";
import { assetUrl } from "@/lib/site";
import "./globals.css";

const fraunces = localFont({
  src: [
    { path: "./fonts/Fraunces-latin.ttf", weight: "100 900", style: "normal" },
    { path: "./fonts/Fraunces-Italic-latin.ttf", weight: "100 900", style: "italic" },
  ],
  variable: "--font-fraunces",
  display: "swap",
});

const nunito = localFont({
  src: "./fonts/Nunito-latin.ttf",
  weight: "100 900",
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Nicky's Gardening & Support Services | Local Gardener in Armadale, WA",
  description:
    "Women-owned gardening and support services in Armadale, WA — lawn mowing, garden maintenance, makeovers, clean-ups and a friendly helping hand. 5.0 Google rating. Free quotes.",
  icons: { icon: assetUrl("/assets/favicon.svg") },
  openGraph: {
    type: "website",
    title: "Nicky's Gardening & Support Services | Local Gardener in Armadale, WA",
    description:
      "Women-owned gardening and support services in Armadale, WA — lawn mowing, garden maintenance, makeovers, clean-ups and a friendly helping hand. 5.0 Google rating. Free quotes.",
    images: [assetUrl("/assets/hero-poster.jpg")],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#2F3E34",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-AU" className={`${fraunces.variable} ${nunito.variable} scroll-smooth`}>
      <body className="bg-cream font-sans text-slate-700 antialiased">
        <IconSprite />
        {children}
      </body>
    </html>
  );
}
