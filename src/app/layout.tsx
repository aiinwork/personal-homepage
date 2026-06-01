import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Chen | Full-Stack Developer",
  description:
    "Creative full-stack developer crafting beautiful, performant web experiences. Specializing in React, Next.js, and modern web technologies.",
  keywords: ["developer", "full-stack", "react", "next.js", "portfolio"],
  openGraph: {
    title: "Alex Chen | Full-Stack Developer",
    description: "Creative full-stack developer crafting beautiful, performant web experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0a0a0f] text-[#e8e8ed]">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
