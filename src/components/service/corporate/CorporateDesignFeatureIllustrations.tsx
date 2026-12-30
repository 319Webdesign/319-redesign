import { brand319 } from "@/data/brand-319";
import { cn } from "@/lib/cn";
import Image from "next/image";

export type CorporateIllustrationLayout = "feature" | "pricing";

function ShowcaseBadge({ compact }: { compact?: boolean }) {
  if (compact) return null;
  return (
    <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
      {brand319.showcaseLabel}
    </p>
  );
}

const shellFeature =
  "overflow-hidden rounded-[22px] border border-border/80 shadow-[0_32px_72px_-34px_rgba(15,23,42,0.28)]";

export function CorporateLogoPresentation({
  layout = "feature",
}: {
  layout?: CorporateIllustrationLayout;
}) {
  const { logo } = brand319;
  const compact = layout === "pricing";

  const panels = (
    <div
      className={cn(
        compact ? "grid h-full grid-cols-2 gap-0" : "grid gap-3 sm:grid-cols-2",
      )}
    >
      <div
        className={cn(
          "flex items-center justify-center bg-white",
          compact
            ? "min-h-[10rem] border-r border-[#C5D0DE]"
            : "aspect-[5/4] rounded-2xl border border-border/50 shadow-[0_18px_44px_-26px_rgba(15,23,42,0.35)]",
        )}
      >
        <Image
          src={logo.src}
          alt=""
          width={200}
          height={200}
          className={cn(
            "h-auto object-contain",
            compact ? "w-[58%] max-w-[8.5rem]" : "w-[64%] max-w-[13rem]",
          )}
        />
      </div>
      <div
        className={cn(
          "flex items-center justify-center bg-[#123A6B]",
          compact
            ? "min-h-[10rem]"
            : "aspect-[5/4] rounded-2xl border border-[#0F2E55] shadow-[0_22px_52px_-28px_rgba(0,0,0,0.45)]",
        )}
      >
        <Image
          src={logo.src}
          alt=""
          width={200}
          height={200}
          className={cn(
            "h-auto object-contain brightness-0 invert",
            compact ? "w-[58%] max-w-[8.5rem]" : "w-[64%] max-w-[13rem]",
          )}
        />
      </div>
    </div>
  );

  if (compact) {
    return (
      <figure className="h-full w-full min-w-[20rem] bg-[#E8EDF4]">{panels}</figure>
    );
  }

  return (
    <figure
      className={cn(
        shellFeature,
        "bg-gradient-to-b from-[#F8FAFC] to-[#E6EDF6] p-5 sm:p-6 lg:p-7",
      )}
    >
      <ShowcaseBadge />
      <div className="mt-4">{panels}</div>
      <div className="mt-3 flex items-center justify-center rounded-2xl border border-border/50 bg-[#F4F6F9] py-5 shadow-inner">
        <Image
          src={logo.src}
          alt=""
          width={160}
          height={160}
          className="h-auto w-[38%] max-w-[9rem] object-contain grayscale contrast-125"
        />
      </div>
    </figure>
  );
}

export function CorporateBrandboardIllustration({
  layout = "feature",
}: {
  layout?: CorporateIllustrationLayout;
}) {
  const { primaryColors, secondaryColors, typography } = brand319;
  const compact = layout === "pricing";

  const colorBlock = (
    <div className={compact ? "p-0" : ""}>
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
        Primärfarben
      </p>
      <ul className={cn("mt-3 grid gap-2.5", compact ? "grid-cols-3" : "sm:grid-cols-3")}>
        {primaryColors.map((c) => (
          <li
            key={c.hex}
            className="overflow-hidden rounded-xl ring-1 ring-black/8 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.35)]"
          >
            <div
              className={cn(compact ? "h-14 w-full" : "h-[4.75rem] w-full sm:h-28", c.className)}
              aria-hidden
            />
            <div className="bg-white px-2.5 py-2">
              <p className="truncate text-[0.625rem] font-semibold text-brand-dark sm:text-xs">
                {c.name}
              </p>
              <p className="font-mono text-[0.6875rem] font-medium text-ink sm:text-sm">
                {c.hex}
              </p>
            </div>
          </li>
        ))}
      </ul>
      {!compact ? (
        <>
          <p className="mt-5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-ink-subtle">
            Sekundärfarbe
          </p>
          <ul className="mt-3">
            {secondaryColors.map((c) => (
              <li
                key={c.hex}
                className="overflow-hidden rounded-xl ring-1 ring-black/8 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)]"
              >
                <div className={`h-16 w-full ${c.className}`} aria-hidden />
                <div className="bg-white px-3 py-2.5">
                  <p className="text-xs font-semibold text-brand-dark">{c.name}</p>
                  <p className="font-mono text-sm font-medium text-ink">{c.hex}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  );

  const typeBlock = (
    <div className={cn(compact ? "hidden" : "p-7 sm:p-8 lg:p-8")}>
      <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle">
        Typografie
      </p>
      <p className="mt-3 font-display text-[4.25rem] font-medium leading-none tracking-tight text-brand-dark sm:text-[4.75rem]">
        Aa
      </p>
      <p className="mt-2 text-sm font-semibold text-brand-dark">{typography.family}</p>
      <ul className="mt-4 space-y-2 text-sm text-ink">
        {typography.weights.map((w) => (
          <li key={w} className="border-l-2 border-cta/80 pl-3">
            {w}
          </li>
        ))}
      </ul>
      <p className="mt-6 border-t border-border pt-5 font-display text-2xl font-semibold text-brand-dark">
        {typography.sample}
      </p>
    </div>
  );

  if (compact) {
    return (
      <figure className="h-full w-full min-w-[20rem] bg-[#F2F6FB] p-4">{colorBlock}</figure>
    );
  }

  return (
    <figure className={cn(shellFeature, "bg-white")}>
      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        <div className="border-b border-border p-7 sm:p-8 lg:border-b-0 lg:border-r">
          <ShowcaseBadge />
          <div className="mt-4">{colorBlock}</div>
        </div>
        {typeBlock}
      </div>
    </figure>
  );
}

export function CorporateStationeryIllustration({
  layout = "feature",
}: {
  layout?: CorporateIllustrationLayout;
}) {
  const { logo, name, tagline } = brand319;
  const compact = layout === "pricing";

  const scene = (
    <div className={cn("relative", compact ? "min-h-[10.5rem]" : "min-h-[17rem] sm:min-h-[19rem]")}>
      <div
        className={cn(
          "absolute rotate-[-8deg] overflow-hidden rounded-xl shadow-[0_26px_56px_-24px_rgba(0,0,0,0.5)]",
          compact
            ? "left-[6%] top-6 w-[44%] max-w-[9rem]"
            : "left-[3%] top-10 w-[48%] max-w-[14.5rem] sm:left-[5%]",
        )}
      >
        <div className="h-1.5 bg-[#F5C400]" aria-hidden />
        <div className="space-y-3 bg-[#123A6B] px-4 py-4 text-white">
          <Image
            src={logo.src}
            alt=""
            width={compact ? 40 : 52}
            height={compact ? 40 : 52}
            className={cn("object-contain brightness-0 invert", compact ? "h-9 w-auto" : "h-11 w-auto")}
          />
          <div>
            <p className={cn("font-semibold", compact ? "text-[0.625rem]" : "text-sm")}>
              Maik Schmidt
            </p>
            <p className={cn("text-white/75", compact ? "text-[0.5625rem]" : "text-xs")}>
              {name}
            </p>
          </div>
          <p className={cn("text-white/70", compact ? "text-[0.5rem] leading-snug" : "text-[0.6875rem]")}>
            {tagline}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "absolute rotate-[5deg] overflow-hidden rounded-xl border border-border/60 bg-white shadow-[0_28px_60px_-26px_rgba(15,23,42,0.42)]",
          compact
            ? "right-[4%] top-2 w-[46%] max-w-[9.5rem]"
            : "right-[4%] top-4 w-[50%] max-w-[15.5rem] sm:right-[8%]",
        )}
      >
        <div className="flex h-1.5" aria-hidden>
          <span className="flex-[2] bg-[#1B4F8C]" />
          <span className="flex-1 bg-[#F5C400]" />
        </div>
        <div className="px-4 py-4">
          <div className="flex items-center gap-2.5 border-b border-border/80 pb-3">
            <Image
              src={logo.src}
              alt=""
              width={compact ? 32 : 44}
              height={compact ? 32 : 44}
              className={cn("object-contain", compact ? "h-8 w-auto" : "h-10 w-auto")}
            />
            <p className={cn("font-semibold text-brand-dark", compact ? "text-[0.625rem]" : "text-sm")}>
              Briefpapier
            </p>
          </div>
          <p className="mt-3 h-2 w-3/4 rounded bg-[#DCE6F2]" aria-hidden />
          <p className="mt-2 h-2 w-full rounded bg-[#E8EEF5]" aria-hidden />
          <p className="mt-2 h-2 w-5/6 rounded bg-[#EEF2F7]" aria-hidden />
        </div>
      </div>

      {!compact ? (
        <div className="absolute bottom-2 left-[22%] w-[46%] max-w-[12rem] rotate-[2deg] rounded-lg border border-border bg-white px-3 py-2.5 shadow-[0_14px_32px_-18px_rgba(15,23,42,0.35)]">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#F5C400]" aria-hidden />
            <p className="text-[0.625rem] font-semibold text-brand-dark">E-Mail-Signatur</p>
          </div>
          <p className="mt-1 text-[0.5625rem] text-ink-muted">{name}</p>
        </div>
      ) : null}
    </div>
  );

  if (compact) {
    return (
      <figure className="h-full w-full min-w-[20rem] bg-[#D5DCE6] p-3">{scene}</figure>
    );
  }

  return (
    <figure
      className={cn(
        shellFeature,
        "bg-gradient-to-b from-[#D8DEE6] via-[#E4E9F0] to-[#EDF1F6] p-6 sm:p-8",
      )}
    >
      <ShowcaseBadge />
      <div className="mt-6">{scene}</div>
    </figure>
  );
}

export function CorporateSocialIllustration() {
  const posts = [
    { src: "/hero/mager-preview.webp", label: "Leistungsvorstellung" },
    { src: "/hero/hofmann-preview.webp", label: "Regionaler Auftritt" },
    { src: "/hero/da-sound-preview.webp", label: "Projekt-Einblick" },
  ] as const;

  return (
    <figure
      className={cn(
        shellFeature,
        "bg-gradient-to-b from-white to-[#EEF2F7] p-7 sm:p-8",
      )}
    >
      <ShowcaseBadge />
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {posts.map((post) => (
          <li
            key={post.src}
            className="overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_12px_32px_-22px_rgba(15,23,42,0.22)]"
          >
            <div className="relative aspect-[4/5]">
              <Image src={post.src} alt="" fill className="object-cover object-top" sizes="30vw" />
              <div className="absolute inset-x-0 top-0 h-11 bg-gradient-to-b from-[#123A6B]/95 to-transparent" />
              <span className="absolute left-0 top-0 h-1 w-full bg-[#F5C400]" aria-hidden />
              <Image
                src={brand319.logo.src}
                alt=""
                width={32}
                height={32}
                className="absolute left-3 top-3 size-8 object-contain brightness-0 invert"
              />
            </div>
            <p className="px-3 py-2.5 text-xs font-medium text-ink">{post.label}</p>
          </li>
        ))}
      </ul>
    </figure>
  );
}