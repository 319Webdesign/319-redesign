"use client";

import { ReferenceProjectCard } from "@/components/home/reference/ReferenceProjectCard";
import { ReferenceReveal } from "@/components/home/reference/ReferenceReveal";
import type { HomeReferenceSlide } from "@/data/home-references";
import Link from "next/link";

export function ReferenceProjectList({
  slides,
  portfolioHref = "/portfolio",
  portfolioLabel = "Alle Referenzen entdecken",
}: {
  slides: HomeReferenceSlide[];
  portfolioHref?: string;
  portfolioLabel?: string;
}) {
  return (
    <>
      <ul className="mt-8 flex list-none flex-col gap-7 lg:mt-10">
        {slides.map((slide, index) => (
          <li key={slide.id}>
            <ReferenceReveal>
              <ReferenceProjectCard
                slide={slide}
                priorityImage={index === 0}
              />
            </ReferenceReveal>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-center lg:mt-10">
        <Link
          href={portfolioHref}
          className="group inline-flex items-center gap-2 text-base font-semibold text-brand-dark underline-offset-4 transition-colors hover:text-brand hover:underline"
        >
          {portfolioLabel}
          <span
            className="inline-block transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
            aria-hidden
          >
            →
          </span>
        </Link>
      </p>
    </>
  );
}