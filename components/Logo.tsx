import Link from "next/link";

export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  const word = tone === "light" ? "text-white" : "text-navy";
  const sub = tone === "light" ? "text-cyan" : "text-muted";
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="Manjits Limited home">
      <span className="grid h-9 w-9 place-items-center rounded-md bg-teal text-base font-bold text-navy">
        M
      </span>
      <span className="leading-none">
        <span className={`block text-[15px] font-bold tracking-[0.16em] ${word}`}>MANJITS</span>
        <span className={`mt-1 block text-[10px] font-semibold uppercase tracking-[0.2em] ${sub}`}>
          Limited
        </span>
      </span>
    </Link>
  );
}
