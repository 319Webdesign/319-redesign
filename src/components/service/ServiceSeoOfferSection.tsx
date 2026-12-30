import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { PackageNotes } from "@/components/offers/PackageNotes";
import { Button } from "@/components/ui/Button";
import { seoOffer, seoPriceLabel } from "@/data/offers";
import { contactLeistungOnly } from "@/lib/build-contact-url";
import type { OfferInquiry } from "@/data/offers";
import { cn } from "@/lib/cn";
import { ArrowRight, Check } from "lucide-react";

export function ServiceSeoOfferSection({
  sectionId = "leistungsumfang",
  eyebrow = "Transparentes Angebot",
  title = "Eine Leistungsseite gezielt optimieren lassen.",
  lead = seoOffer.priceNote,
  inquiry,
}: {
  sectionId?: string;
  eyebrow?: string;
  title?: string;
  lead?: string;
  inquiry: OfferInquiry;
}) {
  const notes = [seoOffer.googleNote, seoOffer.extraNote];

  return (
    <section
      id={sectionId}
      className="scroll-mt-24 border-b border-border bg-[#F7F8FA]"
      aria-labelledby="seo-offer-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={eyebrow}
          title={title}
          lead={`${lead} ${seoOffer.result}`}
          titleId="seo-offer-heading"
        />

        <div className="mt-8 overflow-hidden rounded-[18px] border border-border bg-white shadow-[0_16px_48px_-28px_rgba(15,23,42,0.2)]">
          <div className="border-b border-border bg-[#F4F6F9] px-6 py-5 sm:px-8">
            <p className="text-sm font-medium text-ink-muted">{seoOffer.name}</p>
            <p className="mt-1 font-display text-2xl font-semibold tabular-nums text-brand-dark sm:text-[1.875rem]">
              {seoPriceLabel}
              <span className="text-lg font-medium text-ink-muted"> einmalig</span>
            </p>
          </div>
          <ul className="divide-y divide-border px-6 py-2 sm:px-8">
            {seoOffer.includes.map((item, index) => (
              <li
                key={item}
                className={cn(
                  "flex gap-3 py-3.5 text-sm leading-snug text-ink sm:text-base",
                  index % 2 === 0 ? "bg-white" : "bg-[#FAFBFD]",
                )}
              >
                <Check
                  className="mt-0.5 size-4 shrink-0 text-cta"
                  strokeWidth={2.25}
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
          <p className="border-t border-border px-6 py-6 sm:px-8">
            <Button
              href={contactLeistungOnly("seo", "lokale-seo")}
              variant="primary"
              size="md"
              className="hero-home-cta group w-full sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                Angebot anfragen
                <ArrowRight
                  className="size-4 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </span>
            </Button>
          </p>
        </div>

        <PackageNotes className="mt-6">
          {notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </PackageNotes>
      </div>
    </section>
  );
}