import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

import Header from "./header";
import Footer from "./footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "iFoundSilentHouse",
  description: "iFoundSilentHouse personal page and programming blog",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex flex-col min-h-screen border border-black`}
      >
        <Header />
        <main className="flex-1 min-h-0 relative overflow-auto border border-y-black border-x-white">
          <div className="absolute inset-0 w-full h-full">
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}
