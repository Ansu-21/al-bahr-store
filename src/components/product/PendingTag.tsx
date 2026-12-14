/** Visibly marks business information that Al-Bahr has not supplied yet. Never replace with guesses. */
export function PendingTag({ children, tone = "dark" }: { children: React.ReactNode; tone?: "dark" | "light" }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-dashed px-2.5 py-1 text-[0.625rem] font-semibold uppercase tracking-[0.18em] ${
        tone === "dark" ? "border-gold/50 text-gold/90" : "border-gold-deep/60 text-gold-deep"
      }`}
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-current" />
      {children}
    </span>
  );
}
