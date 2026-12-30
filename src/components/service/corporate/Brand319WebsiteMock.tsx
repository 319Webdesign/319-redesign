import { brand319 } from "@/data/brand-319";
import Image from "next/image";
import { cn } from "@/lib/cn";

/** Statische Vorschau der eigenen Website – ohne Rekursion per Screenshot. */
export function Brand319WebsiteMock({
  className,
  layout = "desktop",
}: {
  className?: string;
  layout?: "desktop" | "mobile";
}) {
  const { logo } = brand319;
  const isMobile = layout === "mobile";

  return (
    <div
      className={cn(
        "overflow-hidden bg-[#F4F7FB] font-sans text-white",
        isMobile ? "min-h-[28rem] text-left" : "min-h-[18rem]",
        className,
      )}
      aria-hidden
    >
      <div
        className="relative bg-cover bg-center"
        style={{
          backgroundImage:
            "url(/hero.png), linear-gradient(105deg, rgba(18,58,107,0.94) 0%, rgba(27,79,140,0.82) 38%, rgba(27,79,140,0.4) 68%, rgba(15,30,55,0.25) 100%)",
          backgroundBlendMode: "overlay, normal",
        }}
      >
        <div className="border-b border-white/10 bg-[#123A6B]/90 px-3 py-2.5">
          <div className="flex items-center justify-between gap-2">
            <Image
              src={logo.src}
              alt=""
              width={isMobile ? 72 : 88}
              height={isMobile ? 28 : 32}
              className={cn(
                "h-auto w-auto object-contain brightness-0 invert",
                isMobile ? "max-h-6" : "max-h-8",
              )}
            />
            {!isMobile ? (
              <ul className="flex gap-3 text-[0.5625rem] font-medium text-white/85">
                <li>Leistungen</li>
                <li>Referenzen</li>
                <li>Kontakt</li>
              </ul>
            ) : null}
          </div>
        </div>

        <div className={cn("relative", isMobile ? "px-4 py-8" : "px-8 py-10")}>
          <p
            className={cn(
              "font-semibold uppercase tracking-[0.14em] text-[#F5C400]",
              isMobile ? "text-[0.5625rem]" : "text-[0.625rem]",
            )}
          >
            Webdesign · Rhein-Main
          </p>
          <p
            className={cn(
              "mt-3 font-display font-medium leading-[1.12] tracking-tight",
              isMobile ? "text-xl" : "max-w-[18rem] text-[1.65rem]",
            )}
          >
            Websites, die Vertrauen schaffen.
          </p>
          <p
            className={cn(
              "mt-3 leading-relaxed text-white/82",
              isMobile ? "text-xs" : "max-w-[20rem] text-sm",
            )}
          >
            Persönlich umgesetzt für Handwerk und regionale Unternehmen.
          </p>
          <span
            className={cn(
              "mt-5 inline-block rounded-full bg-[#F5C400] font-semibold text-[#123A6B]",
              isMobile ? "px-4 py-2 text-xs" : "px-5 py-2.5 text-sm",
            )}
          >
            Erstgespräch
          </span>
        </div>
      </div>

      {!isMobile ? (
        <div className="grid grid-cols-3 gap-px border-t border-border/40 bg-border/40">
          {["Webdesign", "Lokale SEO", "Betreuung"].map((label) => (
            <div
              key={label}
              className="bg-white px-4 py-5 text-center text-xs font-medium text-brand-dark"
            >
              {label}
            </div>
          ))}
        </div>
      ) : (
        <div className="border-t border-border bg-white px-4 py-5">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            Leistungen
          </p>
          <p className="mt-2 text-sm font-medium text-brand-dark">Webdesign & SEO</p>
        </div>
      )}
    </div>
  );
}