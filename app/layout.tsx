import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";
import "./globals.css";
import { FaviconUpdater } from "@/components/FaviconUpdater";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Monodial - A New Age of Timekeeping",
  description: "Breaking tradition with a revolutionary single-handed watch design",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistMono.variable} font-mono antialiased bg-black text-white`}
      >
        <FaviconUpdater />
        {children}
      </body>
    </html>
  );
}
