import { ArticleCoverFrame } from "@/components/ratgeber/illustrations/ArticleCoverFrame";
import { Check } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/cn";

const checks = ["Leistungen", "Einsatzgebiet", "Telefon & Formular"] as const;

export function ArticleCoverHandwerker({
  variant = "card",
  className,
}: {
  variant?: "card" | "hero";
  className?: string;
}) {
  return (
    <ArticleCoverFrame
      label="Illustration: Handwerker-Website mit Smartphone und Checkliste"
      variant={variant}
      className={className}
    >
      <p className="text-[0.625rem] font-semibold uppercase tracking-[0.14em] text-ink-subtle sm:text-[0.6875rem]">
        Kundenprojekt · Elektrotechnik Mager
      </p>
      <div className="relative mt-3 min-h-0 flex-1">
        <div
          className={cn(
            "absolute left-0 top-0 w-[62%] overflow-hidden rounded-xl border-2 border-white bg-white shadow-[0_16px_40px_-20px_rgba(15,23,42,0.35)]",
            variant === "hero" ? "rotate-[-2deg]" : "rotate-[-1.5deg]",
          )}
        >
          <Image
            src="/portfolio/desktop/mager.webp"
            alt=""
            width={640}
            height={400}
            className="h-auto w-full object-cover object-[center_12%]"
            sizes="(min-width: 1024px) 300px, 50vw"
          />
        </div>
        <div
          className={cn(
            "absolute bottom-1 right-0 w-[44%] max-w-[10rem] overflow-hidden rounded-[1.35rem] border-[3px] border-[#1a1a1a] bg-[#1a1a1a] shadow-[0_20px_44px_-18px_rgba(0,0,0,0.45)] sm:max-w-[11rem]",
            variant === "hero" && "bottom-3 sm:max-w-[12rem]",
          )}
          aria-hidden
        >
          <PhoneStatusBar />
          <Image
            src="/portfolio/desktop/mager.webp"
            alt=""
            width={280}
            height={520}
            className="h-auto w-full object-cover object-[center_8%]"
            sizes="150px"
          />
        </div>
        <ul
          className="absolute bottom-0 left-[6%] max-w-[54%] space-y-1.5 rounded-xl border border-border bg-white p-2.5 shadow-md sm:p-3"
          aria-hidden
        >
          {checks.map((item) => (
            <li key={item} className="flex items-center gap-2 text-[0.625rem] text-ink sm:text-xs">
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-cta/25">
                <Check className="size-2.5 text-brand-dark" strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </ArticleCoverFrame>
  );
}

function PhoneStatusBar() {
  return (
    <div className="flex items-center justify-center bg-[#1a1a1a] py-1">
      <h5 className="h-1.5 w-12 rounded-full bg-white/20" />
    </div>
  );
}