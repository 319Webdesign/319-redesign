import { cn } from "@/lib/cn";

type HomeSectionHeaderProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  titleId?: string;
  titleClassName?: string;
  className?: string;
  onDark?: boolean;
};

export function HomeSectionHeader({
  eyebrow,
  title,
  lead,
  titleId,
  titleClassName,
  className,
  onDark = false,
}: HomeSectionHeaderProps) {
  return (
    <header className={cn("max-w-3xl min-w-0 text-left", className)}>
      <p
        className={cn(
          "flex min-w-0 items-start gap-3 text-sm font-semibold uppercase tracking-[0.14em]",
          onDark ? "text-white/80" : "text-brand-dark",
        )}
      >
        <span
          className={cn("mt-[0.55em] h-px w-8 shrink-0", onDark ? "bg-cta" : "bg-cta")}
          aria-hidden
        />
        <span className="min-w-0 [overflow-wrap:anywhere]">{eyebrow}</span>
      </p>

      <h2
        id={titleId}
        className={cn(
          "mt-4 min-w-0 max-w-full font-display text-[2rem] font-medium leading-[1.12] tracking-tight [overflow-wrap:anywhere] text-balance sm:text-[2.5rem] lg:text-[2.75rem]",
          onDark ? "text-white" : "text-brand-dark",
          titleClassName,
        )}
      >
        {title}
      </h2>

      {lead ? (
        <p
          className={cn(
            "mt-4 max-w-2xl text-pretty text-base leading-relaxed sm:text-lg",
            onDark ? "text-white/75" : "text-ink-muted",
          )}
        >
          {lead}
        </p>
      ) : null}
    </header>
  );
}