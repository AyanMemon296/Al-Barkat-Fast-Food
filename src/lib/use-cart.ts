import { useCallback, useEffect, useMemo, useState } from "react";

export type CartLine = {
  lineId: string; // compound: `${itemId}::${variant ?? ""}`
  itemId: string;
  name: string;
  variant?: string;
  unitPrice: number;
  category: "Veg" | "Chicken";
  qty: number;
};

const STORAGE_KEY = "albarkat.cart.v1";

function load(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CartLine[];
  } catch {
    return [];
  }
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);

  useEffect(() => {
    setLines(load());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const add = useCallback(
    (line: Omit<CartLine, "qty" | "lineId"> & { qty?: number; variant?: string }) => {
      const lineId = `${line.itemId}::${line.variant ?? ""}`;
      setLines((prev) => {
        const existing = prev.find((l) => l.lineId === lineId);
        if (existing) {
          return prev.map((l) =>
            l.lineId === lineId ? { ...l, qty: l.qty + (line.qty ?? 1) } : l,
          );
        }
        return [...prev, { ...line, lineId, qty: line.qty ?? 1 }];
      });
    },
    [],
  );

  const inc = useCallback((lineId: string) => {
    setLines((prev) => prev.map((l) => (l.lineId === lineId ? { ...l, qty: l.qty + 1 } : l)));
  }, []);

  const dec = useCallback((lineId: string) => {
    setLines((prev) =>
      prev
        .map((l) => (l.lineId === lineId ? { ...l, qty: l.qty - 1 } : l))
        .filter((l) => l.qty > 0),
    );
  }, []);

  const remove = useCallback((lineId: string) => {
    setLines((prev) => prev.filter((l) => l.lineId !== lineId));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const totals = useMemo(() => {
    const itemCount = lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = lines.reduce((s, l) => s + l.qty * l.unitPrice, 0);
    return { itemCount, subtotal };
  }, [lines]);

  return { lines, add, inc, dec, remove, clear, ...totals };
}
