"use client";

export function QuantitySelector({
  value,
  onChange,
  label = "Quantity",
}: {
  value: number;
  onChange: (value: number) => void;
  label?: string;
}) {
  return (
    <div className="inline-flex items-center rounded-md border border-line bg-white">
      <button
        type="button"
        className="px-3 py-2 text-ink hover:text-navy"
        aria-label={`Decrease ${label.toLowerCase()}`}
        onClick={() => onChange(Math.max(1, value - 1))}
      >
        −
      </button>
      <input
        aria-label={label}
        inputMode="numeric"
        className="w-12 border-x border-line py-2 text-center text-sm"
        value={value}
        onChange={(event) => {
          const next = Number(event.target.value);
          if (!Number.isFinite(next)) return;
          onChange(Math.min(99, Math.max(1, Math.floor(next))));
        }}
      />
      <button
        type="button"
        className="px-3 py-2 text-ink hover:text-navy"
        aria-label={`Increase ${label.toLowerCase()}`}
        onClick={() => onChange(Math.min(99, value + 1))}
      >
        +
      </button>
    </div>
  );
}
