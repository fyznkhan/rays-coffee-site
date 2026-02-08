import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MobileStickyBar from "@/components/MobileStickyBar";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ray’s Coffee | Rubery, Birmingham",
  description:
    "Coffee, matcha, and desserts in a cozy golden & white vibe. Visit Ray’s Coffee in Rubery, Birmingham.",
};


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
    <body>
      <Navbar />
      {children}
      <Footer />
      <MobileStickyBar />
    </body>


    </html>
  );
}
