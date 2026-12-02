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
  title: "get — Food Delivery",
  description:
    "Order food from the best restaurants near you and follow your delivery in real time. get — food delivery made simple.",
  keywords: ["food delivery", "get", "order food", "restaurant delivery"],
  icons: {
    icon: "/favicon-get.svg",
  },
  openGraph: {
    title: "get — Food Delivery",
    description: "Order food from the best restaurants near you and follow your delivery in real time.",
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
