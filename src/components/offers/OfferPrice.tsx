import { cn } from "@/lib/cn";

export function OfferPrice({
  priceLabel,
  note,
  tone = "light",
  className,
}: {
  priceLabel: string;
  note?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div className={cn("mt-6", className)}>
      <p
        className={cn(
          "font-display text-3xl font-medium tracking-tight sm:text-4xl",
          tone === "dark" ? "text-white" : "text-ink",
        )}
      >
        {priceLabel}
      </p>
      {note ? (
        <p
          className={cn(
            "mt-2 max-w-2xl text-sm leading-relaxed sm:text-base",
            tone === "dark" ? "text-white/70" : "text-ink-muted",
          )}
        >
          {note}
        </p>
      ) : null}
    </div>
  );
}
