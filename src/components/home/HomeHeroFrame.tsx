"use client";

import { HeroProjectShowcase } from "@/components/home/HeroProjectShowcase";
import type { ReactNode } from "react";
import { useRef } from "react";

export function HomeHeroFrame({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-b border-border"
    >
      <HeroProjectShowcase sectionRef={sectionRef} />

      <div className="site-container relative z-10 flex items-center py-12 sm:py-14 lg:min-h-[38.75rem] lg:py-[4.5rem] xl:py-20">
        <div className="hero-home-copy w-full max-w-[34rem] text-center lg:max-w-[min(36rem,52%)] lg:pr-4 lg:text-left">
          {children}
        </div>
      </div>
    </section>
  );
}