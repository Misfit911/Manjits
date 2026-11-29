"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { productCount } from "@/lib/catalog";
import type { Category } from "@/lib/types";
import { useDialog } from "@/lib/useDialog";

export function CategoryModal({
  category,
  onClose,
}: {
  category: Category;
  onClose: () => void;
}) {
  const ref = useDialog(true, onClose);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-navy/60 sm:items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-modal-title"
        tabIndex={-1}
        className="dialog-panel flex h-[100dvh] w-full flex-col bg-white shadow-xl outline-none sm:h-auto sm:max-h-[85vh] sm:max-w-3xl sm:rounded-xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">Department</p>
            <h2 id="category-modal-title" className="mt-1 text-xl font-semibold text-ink">
              {category.name}
            </h2>
            <p className="mt-1 text-sm text-muted">{category.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-ink hover:bg-canvas"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <ul className="grid gap-2 overflow-y-auto p-4 sm:grid-cols-2">
          {category.subcategories.map((subcategory) => {
            const count = productCount(category.slug, subcategory.slug);
            return (
              <li key={subcategory.slug}>
                <Link
                  href={`/shop/${category.slug}/${subcategory.slug}`}
                  className="flex h-full flex-col rounded-lg border border-line px-4 py-3 transition hover:border-teal hover:bg-canvas"
                >
                  <span className="font-semibold text-ink">{subcategory.name}</span>
                  <span className="mt-1 text-sm leading-5 text-muted">{subcategory.description}</span>
                  <span className="mt-3 text-xs font-medium text-navy">
                    {count === 0 ? "No samples yet" : `${count} sample product${count === 1 ? "" : "s"}`}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
