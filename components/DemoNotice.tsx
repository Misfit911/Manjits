import { demoNotice } from "@/lib/business";

export function DemoNotice({ compact = false }: { compact?: boolean }) {
  return (
    <p
      className={
        compact
          ? "text-xs leading-5 text-muted"
          : "rounded-md border border-cyan/50 bg-white px-3 py-2 text-sm leading-6 text-ink"
      }
    >
      {demoNotice}
    </p>
  );
}
