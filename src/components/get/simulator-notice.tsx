"use client";

import { useCallback, useState, useSyncExternalStore } from "react";
import { Gamepad2, MapPin, ShieldCheck, Wallet, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useGetStore } from "@/lib/store";

const NOTICE_KEY = "get-sim-banner-dismissed";

const emptySubscribe = () => () => {};

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

/**
 * Simulator mode guardrails: a first-visit explanation dialog plus a thin,
 * dismissible banner so nobody mistakes the app for a real ordering service.
 */
export function SimulatorNotice() {
  const simAcked = useGetStore((s) => s.simAcked);
  const ackSimulator = useGetStore((s) => s.ackSimulator);
  const go = useGetStore((s) => s.go);
  const [sessionDismissed, setSessionDismissed] = useState(false);

  // Hydration-safe flags without setState-in-effect.
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const storedDismissed = useSyncExternalStore(
    subscribeStorage,
    () => window.localStorage.getItem(NOTICE_KEY) === "1",
    () => false
  );

  const openDialog = mounted && !simAcked;
  const bannerHidden = storedDismissed || sessionDismissed;

  const dismissBanner = () => {
    window.localStorage.setItem(NOTICE_KEY, "1");
    setSessionDismissed(true);
  };

  return (
    <>
      {openDialog && (
        <Dialog open onOpenChange={(open) => !open && ackSimulator()}>
          <DialogContent className="sm:max-w-md" aria-describedby="sim-notice-desc">
            <DialogHeader>
              <span className="mx-auto mb-1 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Gamepad2 className="h-6 w-6 text-primary" aria-hidden="true" />
              </span>
              <DialogTitle className="text-center text-xl">Welcome to get — Simulator Edition</DialogTitle>
              <DialogDescription id="sim-notice-desc" className="space-y-2 text-center">
                This is a demo simulator, not a real delivery service.
              </DialogDescription>
            </DialogHeader>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <Wallet className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Payments are simulated — no real money moves and no card is ever charged.
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                The map is real (OpenStreetMap), but delivery is pretend — no rider will actually visit you.
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                Menus and prices are illustrative demo data; your orders stay in this browser only.
              </li>
            </ul>
            <DialogFooter>
              <Button className="w-full" onClick={ackSimulator}>
                Got it — start ordering
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      {!openDialog && !bannerHidden && (
        <div
          role="status"
          className="border-b border-amber-200 bg-amber-50 px-4 py-1.5 text-center text-xs font-medium text-amber-900"
        >
          <span className="mx-auto inline-flex max-w-6xl items-center justify-center gap-2">
            <span className="rounded bg-amber-200 px-1.5 py-0.5 text-[10px] font-bold tracking-wide">
              SIMULATOR
            </span>
            Demo only — no real orders, payments or deliveries.{" "}
            <button
              onClick={() => {
                ackSimulator();
                go("about");
              }}
              className="underline underline-offset-2 hover:text-amber-700"
            >
              Learn more
            </button>
            <button
              onClick={dismissBanner}
              aria-label="Dismiss simulator notice"
              className="ml-1 rounded-full p-0.5 hover:bg-amber-200"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>
        </div>
      )}
    </>
  );
}
