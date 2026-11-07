"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  getCatalogProduct,
  cartLineSlug,
  productVariationSubtitle,
  resolveProductVariation,
} from "@/data/catalog";
import {
  getStorefrontOffer,
  resolveStorefrontOfferSlug,
} from "@/data/storefront";

export type CartLine = {
  slug: string;
  title: string;
  subtitle: string;
  unitPriceUsd: number;
  qty: number;
  /** Storefront offer slug when line is tied to shared inventory */
  offerSlug?: string;
};

type CartContextValue = {
  lines: CartLine[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  addItem: (slug: string, variationId?: string) => void;
  addOffer: (offerSlug: string) => void;
  setQty: (slug: string, qty: number) => void;
  removeLine: (slug: string) => void;
  subtotalUsd: number;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

const STORAGE_KEY = "drastly-cart-v3";

function loadLines(): CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((row): row is CartLine => {
      if (!row || typeof row !== "object") return false;
      const r = row as CartLine;
      return (
        typeof r.slug === "string" &&
        typeof r.title === "string" &&
        typeof r.subtitle === "string" &&
        typeof r.unitPriceUsd === "number" &&
        typeof r.qty === "number"
      );
    });
  } catch {
    return [];
  }
}

function lineFromOffer(offerSlug: string): CartLine | null {
  const offer = getStorefrontOffer(offerSlug);
  if (!offer) return null;
  return {
    slug: offerSlug,
    offerSlug,
    title: offer.title,
    subtitle: offer.subtitle,
    unitPriceUsd: offer.priceUsd,
    qty: 1,
  };
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setLines(loadLines());
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const toggleCart = useCallback(() => setIsOpen((o) => !o), []);

  const mergeLine = useCallback((line: CartLine) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === line.slug);
      if (existing) {
        return prev.map((l) =>
          l.slug === line.slug ? { ...l, qty: l.qty + line.qty } : l,
        );
      }
      return [...prev, line];
    });
    setIsOpen(true);
  }, []);

  const addOffer = useCallback(
    (offerSlug: string) => {
      const line = lineFromOffer(offerSlug);
      if (!line) return;
      mergeLine(line);
    },
    [mergeLine],
  );

  const addItem = useCallback(
    (slug: string, variationId?: string) => {
      const offerSlug = resolveStorefrontOfferSlug(slug);
      if (offerSlug && !variationId) {
        addOffer(offerSlug);
        return;
      }

      const p = getCatalogProduct(slug);
      if (!p) return;

      const variation = variationId
        ? resolveProductVariation(p, variationId)
        : undefined;
      const lineSlug = cartLineSlug(slug, variation?.id);
      const subtitle =
        variation && p.variations?.length
          ? productVariationSubtitle(p, variation)
          : p.subtitle;

      mergeLine({
        slug: lineSlug,
        title: p.title,
        subtitle,
        unitPriceUsd: p.priceUsd,
        qty: 1,
      });
    },
    [addOffer, mergeLine],
  );

  const setQty = useCallback((slug: string, qty: number) => {
    const next = Math.max(0, Math.floor(qty));
    setLines((prev) => {
      if (next === 0) {
        return prev.filter((l) => l.slug !== slug);
      }
      return prev.map((l) => (l.slug === slug ? { ...l, qty: next } : l));
    });
  }, []);

  const removeLine = useCallback((slug: string) => {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const subtotalUsd = useMemo(
    () => lines.reduce((sum, l) => sum + l.unitPriceUsd * l.qty, 0),
    [lines],
  );

  const value = useMemo(
    () => ({
      lines,
      isOpen,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      addOffer,
      setQty,
      removeLine,
      subtotalUsd,
      clear,
    }),
    [
      lines,
      isOpen,
      openCart,
      closeCart,
      toggleCart,
      addItem,
      addOffer,
      setQty,
      removeLine,
      subtotalUsd,
      clear,
    ],
  );

  return (
    <CartContext.Provider value={value}>{children}</CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within CartProvider");
  }
  return ctx;
}
