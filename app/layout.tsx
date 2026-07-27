import type { Metadata } from "next";
import {
  Space_Grotesk,
  Inter,
  IBM_Plex_Mono,
  Press_Start_2P,
} from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

const pixel = Press_Start_2P({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pixel",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://arcotters.xyz"),
  title: "ArcOtters — 4,444 Pixel Otters Building on Arc",
  description:
    "ArcOtters is a collection of 4,444 unique pixel-art otters living on the Arc blockchain. Join the whitelist, follow the roadmap, and be part of the riverbank from day one.",

  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },

  openGraph: {
    title: "ArcOtters",
    description: "4,444 Pixel Otters Building on Arc.",
    type: "website",
    images: ["/favicon.png"],
  },

  twitter: {
    card: "summary",
    title: "ArcOtters",
    description: "4,444 Pixel Otters Building on Arc.",
    images: ["/favicon.png"],
  },
};

// NOTE ON STRUCTURE:
// Navbar and Footer live in the root layout (rather than the landing page)
// on purpose — every future route (/whitelist, /mint, /marketplace,
// /dashboard, /admin) will render inside this same layout and automatically
// inherit the same nav + footer without any extra wiring.

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} ${pixel.variable}`}
    >
      <body className="font-body bg-ink text-sand antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}