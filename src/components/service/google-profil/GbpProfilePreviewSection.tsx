import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { GbpListingIllustration } from "@/components/service/google-profil/GbpListingIllustration";
import { googleProfilPreviewSection } from "@/data/google-unternehmensprofil-page";
import { Check } from "lucide-react";

export function GbpProfilePreviewSection() {
  const content = googleProfilPreviewSection;

  return (
    <section
      className="border-b border-border bg-[#F7F8FA]"
      aria-labelledby="gbp-preview-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <HomeSectionHeader
          eyebrow={content.eyebrow}
          title={content.title}
          lead={content.lead}
          titleId="gbp-preview-heading"
        />

        <div className="mt-10 grid items-start gap-10 lg:mt-12 lg:grid-cols-2 lg:gap-14">
          <GbpListingIllustration />
          <div>
            <h3 className="font-display text-lg font-semibold text-brand-dark sm:text-xl">
              Diese Bausteine stärken Ihren Auftritt
            </h3>
            <ul className="mt-5 space-y-3">
              {content.benefits.map((item) => (
                <li key={item} className="flex gap-2.5 text-sm text-ink sm:text-base">
                  <Check
                    className="mt-0.5 size-4 shrink-0 text-cta"
                    strokeWidth={2.25}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}