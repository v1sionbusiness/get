import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "get — Food Delivery Simulator",
  description:
    "A food delivery simulator inspired by GrabFood: browse fast-food menus, pin your address on a real map, and track your simulated rider. No real orders, no real payments.",
  keywords: [
    "food delivery simulator",
    "get",
    "order food demo",
    "GrabFood clone",
    "fast food menu simulator",
  ],
  icons: {
    // Relative on purpose: metadata icons are NOT basePath-prefixed in the
    // static export, and a document-relative href works both on GitHub Pages
    // (/get/) and when serving the standalone server locally (/).
    icon: "favicon-get.svg",
  },
  openGraph: {
    title: "get — Food Delivery Simulator",
    description:
      "Browse fast-food menus, pin your address on a real map, and watch your simulated rider. No real money, ever.",
    siteName: "get",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
