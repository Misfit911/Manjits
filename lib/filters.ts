import type { Product } from "@/lib/types";

export type SortKey = "featured" | "price-asc" | "price-desc";
export type PurchaseFilter = "all" | "priced" | "quote";

export type FilterState = {
  query: string;
  minPrice: string;
  maxPrice: string;
  brands: string[];
  availability: string[];
  types: string[];
  purchase: PurchaseFilter;
  sort: SortKey;
};

export const initialFilters: FilterState = {
  query: "",
  minPrice: "",
  maxPrice: "",
  brands: [],
  availability: [],
  types: [],
  purchase: "all",
  sort: "featured",
};

export function applyFilters(products: Product[], state: FilterState) {
  const min = state.minPrice === "" ? null : Number(state.minPrice);
  const max = state.maxPrice === "" ? null : Number(state.maxPrice);
  const priceActive =
    (min !== null && Number.isFinite(min) && min > 0) ||
    (max !== null && Number.isFinite(max));

  const filtered = products.filter((product) => {
    if (state.query.trim()) {
      const haystack = `${product.name} ${product.sku} ${product.brand} ${product.type}`.toLowerCase();
      if (!haystack.includes(state.query.trim().toLowerCase())) return false;
    }
    if (state.brands.length > 0 && !state.brands.includes(product.brand)) return false;
    if (
      state.availability.length > 0 &&
      !state.availability.includes(product.availability)
    ) {
      return false;
    }
    if (state.types.length > 0 && !state.types.includes(product.type)) return false;
    if (state.purchase !== "all" && product.purchaseMode !== state.purchase) return false;
    if (priceActive) {
      if (product.priceExVat === null) return false;
      if (min !== null && Number.isFinite(min) && product.priceExVat < min) return false;
      if (max !== null && Number.isFinite(max) && product.priceExVat > max) return false;
    }
    return true;
  });

  return [...filtered].sort((left, right) => {
    if (state.sort === "price-asc" || state.sort === "price-desc") {
      const leftPrice = left.priceExVat ?? Number.POSITIVE_INFINITY;
      const rightPrice = right.priceExVat ?? Number.POSITIVE_INFINITY;
      return state.sort === "price-asc" ? leftPrice - rightPrice : rightPrice - leftPrice;
    }
    const featured = Number(right.featured) - Number(left.featured);
    if (featured !== 0) return featured;
    return left.name.localeCompare(right.name);
  });
}

export function uniqueValues(products: Product[], key: "brand" | "type" | "availability") {
  return [...new Set(products.map((product) => product[key]))].sort((a, b) =>
    a.localeCompare(b),
  );
}

export function priceFilterActive(state: FilterState) {
  const min = state.minPrice === "" ? null : Number(state.minPrice);
  const max = state.maxPrice === "" ? null : Number(state.maxPrice);
  return (
    (min !== null && Number.isFinite(min) && min > 0) ||
    (max !== null && Number.isFinite(max))
  );
}
