import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { HandwerkerSeoKeywordsIllustration } from "@/components/service/handwerker/HandwerkerSeoKeywordsIllustration";
import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

export function HandwerkerLocalSeoSection({
  eyebrow,
  title,
  lead,
  bullets,
  link,
  disclaimer,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  bullets: readonly string[];
  link: { label: string; href: string };
  disclaimer: string;
}) {
  return (
    <section className="border-b border-border bg-bg">
      <div className="site-container py-8 md:py-12 lg:py-16">
        <div className="grid min-w-0 gap-10 lg:grid-cols-2 lg:items-start lg:gap-14">
          <div className="min-w-0">
            <HomeSectionHeader eyebrow={eyebrow} title={title} lead={lead} />
            <ul className="mt-6 space-y-3">
              {bullets.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm text-ink sm:text-base"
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
            <p className="mt-6">
              <Link
                href={link.href}
                className="group inline-flex items-center gap-2 font-semibold text-brand-dark transition-colors hover:text-brand"
              >
                {link.label}
                <ArrowRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </p>
            <p className="mt-5 text-sm leading-relaxed text-ink-muted">
              {disclaimer}
            </p>
          </div>
          <HandwerkerSeoKeywordsIllustration />
        </div>
      </div>
    </section>
  );
}