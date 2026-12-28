import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Button } from "@/components/ui/Button";
import { homeAboutContent } from "@/data/home-page";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";

export function HomeAboutSection() {
  const { image } = homeAboutContent;

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="home-about-heading"
    >
      <div className="site-container py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] max-h-[28rem] overflow-hidden rounded-[20px] bg-bg-muted lg:max-h-none">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover object-top"
                sizes="(min-width: 1024px) 38vw, 92vw"
                loading="lazy"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <HomeSectionHeader
              eyebrow={homeAboutContent.eyebrow}
              title={homeAboutContent.title}
              titleId="home-about-heading"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {homeAboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {homeAboutContent.highlights.map((item) => (
                <li
                  key={item}
                  className="flex gap-2.5 text-sm font-medium text-ink sm:text-base"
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

            <p className="mt-8">
              <Button
                href={homeAboutContent.href}
                variant="secondary"
                size="md"
                className="hero-home-cta group w-full border-brand text-brand hover:bg-brand-soft sm:w-auto"
              >
                <span className="inline-flex items-center gap-2">
                  {homeAboutContent.ctaLabel}
                  <ArrowRight
                    className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                    strokeWidth={2}
                    aria-hidden
                  />
                </span>
              </Button>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}