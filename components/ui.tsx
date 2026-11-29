import Link from "next/link";
import type { ReactNode } from "react";

const styles = {
  primary:
    "inline-flex items-center justify-center gap-2 rounded-md bg-teal px-4 py-2.5 text-sm font-semibold text-navy transition hover:bg-cyan disabled:cursor-not-allowed disabled:opacity-60",
  navy: "inline-flex items-center justify-center gap-2 rounded-md bg-navy px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-mid disabled:cursor-not-allowed disabled:opacity-60",
  outline:
    "inline-flex items-center justify-center gap-2 rounded-md border border-white/70 bg-transparent px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10",
  ghost:
    "inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-sm font-semibold text-navy transition hover:border-teal",
} as const;

export type ButtonVariant = keyof typeof styles;

export function buttonClass(variant: ButtonVariant = "primary") {
  return styles[variant];
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
  className = "",
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export const fieldClass =
  "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink outline-none focus:border-teal";

export const labelClass = "mb-1 block text-sm font-medium text-ink";
