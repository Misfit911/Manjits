"use client";

import { availabilityLabel } from "@/lib/labels";
import {
  priceFilterActive,
  uniqueValues,
  type FilterState,
} from "@/lib/filters";
import type { Availability, Product } from "@/lib/types";
import { fieldClass, labelClass } from "@/components/ui";

function toggle(list: string[], value: string) {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function ProductFilters({
  products,
  state,
  onChange,
  onReset,
}: {
  products: Product[];
  state: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
}) {
  const brands = uniqueValues(products, "brand");
  const types = uniqueValues(products, "type");
  const availability = uniqueValues(products, "availability") as Availability[];

  return (
    <form
      className="space-y-5 rounded-lg bg-white p-4 shadow-sm ring-1 ring-line"
      onSubmit={(event) => event.preventDefault()}
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-navy">Filters</h2>
        <button type="button" onClick={onReset} className="text-sm font-medium text-navy hover:underline">
          Reset
        </button>
      </div>
      <div>
        <label htmlFor="range-search" className={labelClass}>
          Search this range
        </label>
        <input
          id="range-search"
          value={state.query}
          onChange={(event) => onChange({ ...state, query: event.target.value })}
          placeholder="Name, brand or SKU"
          className={fieldClass}
        />
      </div>
      <fieldset>
        <legend className={labelClass}>Illustrative price (£, ex VAT)</legend>
        <div className="grid grid-cols-2 gap-2">
          <input
            aria-label="Minimum price"
            inputMode="decimal"
            value={state.minPrice}
            onChange={(event) => onChange({ ...state, minPrice: event.target.value })}
            placeholder="Min"
            className={fieldClass}
          />
          <input
            aria-label="Maximum price"
            inputMode="decimal"
            value={state.maxPrice}
            onChange={(event) => onChange({ ...state, maxPrice: event.target.value })}
            placeholder="Max"
            className={fieldClass}
          />
        </div>
        {priceFilterActive(state) ? (
          <p className="mt-2 text-xs leading-5 text-muted">
            Quote-only lines are hidden while a price range is set.
          </p>
        ) : null}
      </fieldset>
      <CheckboxGroup
        legend="Brand"
        options={brands}
        selected={state.brands}
        onToggle={(value) => onChange({ ...state, brands: toggle(state.brands, value) })}
      />
      <CheckboxGroup
        legend="Sample availability"
        options={availability.map((value) => availabilityLabel[value])}
        values={availability}
        selected={state.availability}
        onToggle={(value) => onChange({ ...state, availability: toggle(state.availability, value) })}
      />
      <CheckboxGroup
        legend="Product type"
        options={types}
        selected={state.types}
        onToggle={(value) => onChange({ ...state, types: toggle(state.types, value) })}
      />
      <div>
        <label htmlFor="purchase-type" className={labelClass}>
          Purchase type
        </label>
        <select
          id="purchase-type"
          value={state.purchase}
          onChange={(event) =>
            onChange({ ...state, purchase: event.target.value as FilterState["purchase"] })
          }
          className={fieldClass}
        >
          <option value="all">All sample lines</option>
          <option value="priced">Priced samples</option>
          <option value="quote">Quote required</option>
        </select>
      </div>
      <div>
        <label htmlFor="sort-products" className={labelClass}>
          Sort
        </label>
        <select
          id="sort-products"
          value={state.sort}
          onChange={(event) => onChange({ ...state, sort: event.target.value as FilterState["sort"] })}
          className={fieldClass}
        >
          <option value="featured">Featured</option>
          <option value="price-asc">Price low to high</option>
          <option value="price-desc">Price high to low</option>
        </select>
      </div>
    </form>
  );
}

function CheckboxGroup({
  legend,
  options,
  values,
  selected,
  onToggle,
}: {
  legend: string;
  options: string[];
  values?: string[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  if (options.length === 0) return null;
  return (
    <fieldset>
      <legend className={labelClass}>{legend}</legend>
      <ul className="max-h-40 space-y-2 overflow-auto pr-1">
        {options.map((option, index) => {
          const value = values?.[index] ?? option;
          return (
            <li key={value}>
              <label className="flex items-start gap-2 text-sm text-ink">
                <input
                  type="checkbox"
                  checked={selected.includes(value)}
                  onChange={() => onToggle(value)}
                  className="mt-0.5 accent-teal"
                />
                <span>{option}</span>
              </label>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
