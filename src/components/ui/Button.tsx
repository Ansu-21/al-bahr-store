import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "gold" | "ghost" | "ink";

const styles: Record<Variant, string> = {
  gold:
    "bg-gold text-ink hover:bg-champagne",
  ghost:
    "border border-champagne/40 text-champagne hover:border-champagne hover:bg-champagne/5",
  ink:
    "bg-ink text-champagne hover:bg-navy-800",
};

/** Sharp-cornered CTA with a slow arrow nudge. */
export function ButtonLink({
  variant = "gold",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link
      {...props}
      className={`group relative inline-flex items-center justify-between gap-4 px-6 py-3.5 sm:justify-start sm:px-7 sm:py-4 text-[0.75rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ease-luxe ${styles[variant]} ${className}`}
    >
      <span>{children}</span>
      <svg
        aria-hidden
        width="22"
        height="10"
        viewBox="0 0 22 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        className="transition-transform duration-500 ease-luxe group-hover:translate-x-1.5"
      >
        <path d="M0 5h20M16 1l4 4-4 4" />
      </svg>
    </Link>
  );
}
