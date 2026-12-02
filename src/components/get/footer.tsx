"use client";

import { Logo } from "@/components/get/logo";
import { useGetStore, type View } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

function demoLinkToast(label: string) {
  toast({
    title: "Simulator",
    description: `${label} is not part of this demo. It's a simulator, after all.`,
  });
}

export function Footer() {
  const go = useGetStore((s) => s.go);

  const navigate = (view: View) => () => go(view);

  const columns: { title: string; links: { label: string; action: () => void }[] }[] = [
    {
      title: "Explore",
      links: [
        { label: "About get", action: navigate("about") },
        { label: "Terms & Conditions", action: navigate("terms") },
        { label: "Privacy Policy", action: navigate("privacy") },
      ],
    },
    {
      title: "For users",
      links: [
        { label: "Vouchers", action: () => demoLinkToast("Vouchers") },
        { label: "Partner with us", action: () => demoLinkToast("Partnering") },
        { label: "Help Center", action: () => demoLinkToast("The Help Center") },
        { label: "Careers", action: () => demoLinkToast("Careers") },
      ],
    },
    {
      title: "Service areas",
      links: [
        { label: "Metro Manila (simulated)", action: () => demoLinkToast("Metro Manila") },
        { label: "Cebu (simulated)", action: () => demoLinkToast("Cebu") },
        { label: "Davao (simulated)", action: () => demoLinkToast("Davao") },
        { label: "Iloilo (simulated)", action: () => demoLinkToast("Iloilo") },
      ],
    },
  ];

  return (
    <footer className="mt-auto border-t bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-8 md:pb-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo onClick={() => go("home")} />
            <p className="max-w-xs text-sm text-muted-foreground">
              Food delivery, simulated. Browse 22 restaurants, pin your address on a real map and watch
              your (imaginary) rider come to you.
            </p>
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              Simulator notice: no real orders, payments or deliveries. Menus &amp; prices are demo data.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className="space-y-3">
              <h3 className="text-sm font-semibold">{col.title}</h3>
              <ul className="space-y-2">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={link.action}
                      className="text-left text-sm text-muted-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 space-y-1 border-t pt-6 text-xs text-muted-foreground">
          <p>
            <span className="font-semibold text-foreground">get — Simulator Edition.</span> A demo project
            inspired by GrabFood. Not affiliated with Grab, Jollibee, McDonald&apos;s, KFC, or any listed
            brand — all trademarks belong to their respective owners. Maps © OpenStreetMap contributors.
          </p>
          <p>Built with Next.js · For demo and entertainment purposes only · © 2026 get (demo)</p>
        </div>
      </div>
    </footer>
  );
}
