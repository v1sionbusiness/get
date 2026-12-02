"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Info, Loader2, MapPinPlus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MapPicker, type PickedLocation } from "@/components/get/map-picker";
import { useGetStore } from "@/lib/store";
import { toast } from "@/hooks/use-toast";

interface NominatimResult {
  display_name: string;
  lat: string;
  lon: string;
}

async function searchPlaces(query: string): Promise<NominatimResult[]> {
  const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&q=${encodeURIComponent(
    query
  )}&limit=6&countrycodes=ph`;
  const res = await fetch(url, { headers: { Accept: "application/json" } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return (await res.json()) as NominatimResult[];
}

/**
 * Add-a-address dialog: search OpenStreetMap, drop a pin on a real map,
 * or type the address manually. Saved only in this browser (simulator).
 */
export function AddressDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const addAddress = useGetStore((s) => s.addAddress);
  const [picked, setPicked] = useState<PickedLocation | null>(null);
  const [manualAddress, setManualAddress] = useState("");
  const [label, setLabel] = useState("");
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<NominatimResult[]>([]);
  const [searching, setSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reset = useCallback(() => {
    setPicked(null);
    setManualAddress("");
    setLabel("");
    setQuery("");
    setResults([]);
    setSearchError(null);
    setSearching(false);
    setSaving(false);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    const q = query.trim();
    if (q.length < 3) return;
    debounceRef.current = setTimeout(() => {
      setSearching(true);
      setSearchError(null);
      searchPlaces(q)
        .then((r) => {
          setResults(r);
          if (r.length === 0) setSearchError("No matches found. Try a street, barangay or city name.");
        })
        .catch(() => {
          setResults([]);
          setSearchError("Address search is unavailable right now — you can still pin on the map or type below.");
        })
        .finally(() => setSearching(false));
    }, 550);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [query]);

  const addressValue = picked?.address ?? manualAddress;

  const pickResult = (r: NominatimResult) => {
    const loc: PickedLocation = {
      lat: parseFloat(r.lat),
      lng: parseFloat(r.lon),
      address: r.display_name,
    };
    setPicked(loc);
    setManualAddress(r.display_name);
    setResults([]);
    setQuery(r.display_name.split(",")[0]);
  };

  const save = () => {
    if (!addressValue.trim() || saving) return;
    setSaving(true);
    addAddress({
      label: label.trim() || "Saved place",
      address: addressValue.trim(),
      lat: picked?.lat ?? null,
      lng: picked?.lng ?? null,
    });
    toast({
      title: "Address saved",
      description: "Stored in this browser only — delivery is simulated.",
    });
    onOpenChange(false);
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (next) reset(); // fresh fields every time the dialog opens
        onOpenChange(next);
      }}
    >
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-lg" aria-describedby="addr-desc">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <MapPinPlus className="h-5 w-5 text-primary" aria-hidden="true" />
            Add a delivery address
          </DialogTitle>
          <DialogDescription id="addr-desc">
            Search on a real OpenStreetMap map and drop a pin — then we simulate the delivery. Nothing is
            sent to any restaurant.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => {
                  const value = e.target.value;
                  setQuery(value);
                  if (value.trim().length < 3) {
                    setResults([]);
                    setSearchError(null);
                  }
                }}
                placeholder="Search street, barangay, city… (Philippines)"
                aria-label="Search address on OpenStreetMap"
                className="pl-9"
              />
              {searching && (
                <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
              )}
            </div>
            {searchError && (
              <p className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                {searchError}
              </p>
            )}
            {results.length > 0 && (
              <ul className="max-h-40 space-y-1 overflow-y-auto rounded-lg border bg-muted/30 p-1">
                {results.map((r, i) => (
                  <li key={`${r.lat}-${r.lon}-${i}`}>
                    <button
                      onClick={() => pickResult(r)}
                      className="w-full rounded-md px-2 py-1.5 text-left text-xs hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="line-clamp-2">{r.display_name}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <MapPicker value={picked} onPick={setPicked} height={230} />

          <div className="space-y-3">
            <div className="grid gap-1.5">
              <Label htmlFor="addr-label">Save as (optional)</Label>
              <Input
                id="addr-label"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Home, Work, Lolo's house…"
                maxLength={40}
              />
            </div>
            <div className="grid gap-1.5">
              <Label htmlFor="addr-detail">Address</Label>
              <Input
                id="addr-detail"
                value={addressValue}
                onChange={(e) => {
                  if (picked) {
                    setPicked({ ...picked, address: e.target.value });
                  } else {
                    setManualAddress(e.target.value);
                  }
                }}
                placeholder="Unit, house number, street, city…"
              />
              <p className="text-xs text-muted-foreground">
                {picked
                  ? "Pinned location — you can refine the details above."
                  : "No pin yet: type your address, or tap the map to pin it (adds map coordinates)."}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row">
          <Button variant="outline" onClick={() => onOpenChange(false)} className="sm:w-auto">
            Cancel
          </Button>
          <Button onClick={save} disabled={!addressValue.trim() || saving} className="sm:flex-1">
            Save address (simulated)
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
