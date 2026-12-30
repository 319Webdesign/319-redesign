import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type ServiceAboutContent = {
  eyebrow: string;
  title: string;
  paragraphs: readonly string[];
  highlights: readonly string[];
  cta: { label: string; href: string };
  image: { src: string; alt: string };
};

export function ServiceAboutSection({
  content,
}: {
  content: ServiceAboutContent;
}) {
  const { image } = content;

  return (
    <section
      className="border-b border-border bg-bg"
      aria-labelledby="service-about-heading"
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
              eyebrow={content.eyebrow}
              title={content.title}
              titleId="service-about-heading"
            />

            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">
              {content.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <ul className="mt-6 space-y-3">
              {content.highlights.map((item) => (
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
              <Link
                href={content.cta.href}
                className="group inline-flex items-center gap-2 text-sm font-semibold text-brand-dark transition-colors hover:text-brand"
              >
                {content.cta.label}
                <ArrowRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}