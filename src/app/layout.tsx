import type { Metadata } from "next";
import { Open_Sans, Playfair_Display } from "next/font/google";

import "./globals.css";
import { SiteShell } from "@/components/site-shell";

const openSans = Open_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-heading",
});

export const metadata: Metadata = {
  title: "Annos Beauty | Hair and Beauty Salon in Carlow",
  description:
    "Hair and beauty services in the heart of Carlow, including colour, balayage, extensions, lashes, waxing, and online booking.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${openSans.variable} ${playfair.variable}`}>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
