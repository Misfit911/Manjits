import type { Availability } from "@/lib/types";

export const availabilityLabel: Record<Availability, string> = {
  in_stock: "In stock",
  low_stock: "Low stock",
  available_to_order: "Available to order",
};

export const ORDER_STORAGE_KEY = "manjits-demo-order";
export const QUOTE_STORAGE_KEY = "manjits-demo-quote";
export const BASKET_STORAGE_KEY = "manjits-demo-basket";
