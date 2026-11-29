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
import { getProduct } from "@/lib/catalog";
import { BASKET_STORAGE_KEY } from "@/lib/labels";
import { goodsTotals, lineTotal } from "@/lib/money";
import type { BasketLine, Product } from "@/lib/types";

export type BasketEntry = {
  product: Product;
  quantity: number;
  lineTotalExVat: number;
};

type CartContextValue = {
  ready: boolean;
  entries: BasketEntry[];
  count: number;
  subtotalExVat: number;
  vat: number;
  totalIncVat: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: string, quantity: number) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function sanitise(lines: BasketLine[]) {
  return lines.flatMap((line) => {
    const product = getProduct(line.productId);
    if (!product || product.purchaseMode !== "priced" || product.priceExVat === null) {
      return [];
    }
    const quantity = Math.min(99, Math.max(1, Math.floor(line.quantity)));
    return [{ productId: product.id, quantity }];
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BasketLine[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const raw = localStorage.getItem(BASKET_STORAGE_KEY);
        if (raw) setLines(sanitise(JSON.parse(raw) as BasketLine[]));
      } catch {
        setLines([]);
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(BASKET_STORAGE_KEY, JSON.stringify(lines));
  }, [lines, ready]);

  const value = useMemo<CartContextValue>(() => {
    const entries: BasketEntry[] = lines.flatMap((line) => {
      const product = getProduct(line.productId);
      if (!product || product.priceExVat === null) return [];
      return [
        {
          product,
          quantity: line.quantity,
          lineTotalExVat: lineTotal(product.priceExVat, line.quantity),
        },
      ];
    });
    const subtotalExVat = entries.reduce((sum, entry) => sum + entry.lineTotalExVat, 0);
    const totals = goodsTotals(subtotalExVat);
    return {
      ready,
      entries,
      count: entries.reduce((sum, entry) => sum + entry.quantity, 0),
      subtotalExVat: totals.subtotalExVat,
      vat: totals.vat,
      totalIncVat: totals.totalIncVat,
      isOpen,
      openCart,
      closeCart,
      addItem: (productId, quantity) => {
        const product = getProduct(productId);
        if (!product || product.purchaseMode !== "priced") return;
        const add = Math.min(99, Math.max(1, Math.floor(quantity)));
        setLines((current) => {
          const existing = current.find((line) => line.productId === productId);
          if (!existing) return [...current, { productId, quantity: add }];
          return current.map((line) =>
            line.productId === productId
              ? { ...line, quantity: Math.min(99, line.quantity + add) }
              : line,
          );
        });
      },
      setQuantity: (productId, quantity) => {
        const next = Math.min(99, Math.max(1, Math.floor(quantity)));
        setLines((current) =>
          current.map((line) =>
            line.productId === productId ? { ...line, quantity: next } : line,
          ),
        );
      },
      removeItem: (productId) => {
        setLines((current) => current.filter((line) => line.productId !== productId));
      },
      clear: () => setLines([]),
    };
  }, [closeCart, isOpen, lines, openCart, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within CartProvider");
  return context;
}
