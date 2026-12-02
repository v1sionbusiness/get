"use client";

import { Logo } from "@/components/get/logo";

const columns = [
  {
    title: "Company",
    links: ["About get", "Careers", "Newsroom", "Partner with us"],
  },
  {
    title: "For users",
    links: ["Vouchers", "How it works", "Help Center", "Safety"],
  },
  {
    title: "Cities",
    links: ["Metro Manila", "Cebu", "Davao", "Iloilo"],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto hidden border-t bg-background md:block">
      <div className="mx-auto w-full max-w-6xl px-4 py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo />
            <p className="max-w-xs text-sm text-muted-foreground">
              Food delivery made simple. Order from your favorite neighborhood restaurants and
              follow your rider in real time.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link}>
                    <span className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-primary">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 border-t pt-6 text-sm text-muted-foreground">
          get — Food Delivery. A demo app inspired by GrabFood. Built with Next.js.
        </div>
      </div>
    </footer>
  );
}
