import type { Metadata } from "next";
import { Archivo, Fraunces } from "next/font/google";
import { Footer, Nav } from "@/components/Chrome";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-archivo",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-fraunces",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Farm Stay UAE — Stay awhile. The farm is yours.",
  description:
    "12 private-pool farms in Al Khatim, Ajban and Al Bahyah, about 45 minutes from Abu Dhabi city. Whole farm from AED 1,000, booked direct on WhatsApp.",
  icons: { icon: "/images/logo.png" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${archivo.variable} ${fraunces.variable}`}>
      <body>
        <Nav />
        {children}
        <Footer />
      </body>
    </html>
  );
}
