"use client";

import { HeroProjectShowcase } from "@/components/home/HeroProjectShowcase";
import type { HeroShowcaseImage } from "@/data/hero-showcase";
import { cn } from "@/lib/cn";
import type { ReactNode } from "react";
import { useRef } from "react";

const defaultCopyClassName =
  "max-w-[34rem] text-center lg:max-w-[min(36rem,52%)] lg:pr-4 lg:text-left";

export function HomeHeroFrame({
  children,
  aside,
  copyClassName,
  asideGridClassName,
  showProjectShowcase = true,
  showcaseLeftColumn,
  showcaseRightColumn,
  containerClassName,
  asideColumnClassName,
  sectionClassName,
}: {
  children: ReactNode;
  aside?: ReactNode;
  copyClassName?: string;
  asideGridClassName?: string;
  containerClassName?: string;
  asideColumnClassName?: string;
  sectionClassName?: string;
  showProjectShowcase?: boolean;
  showcaseLeftColumn?: readonly HeroShowcaseImage[];
  showcaseRightColumn?: readonly HeroShowcaseImage[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={sectionRef}
      className={cn(
        "relative border-b border-border",
        sectionClassName ?? "overflow-hidden",
      )}
    >
      {showProjectShowcase ? (
        <HeroProjectShowcase
          sectionRef={sectionRef}
          leftColumn={showcaseLeftColumn}
          rightColumn={showcaseRightColumn}
        />
      ) : (
        <>
          <div
            className="hero-home-bg pointer-events-none absolute inset-0 z-0"
            aria-hidden
          />
          <div
            className="hero-home-glow pointer-events-none absolute inset-0 z-0"
            aria-hidden
          />
        </>
      )}

      <div
        className={cn(
          "site-container relative z-10 flex items-center py-12 sm:py-14 lg:min-h-[38.75rem] lg:py-[4.5rem] xl:py-20",
          containerClassName,
        )}
      >
        {aside ? (
          <div
            className={cn(
              "grid w-full min-w-0 items-center gap-10 lg:grid-cols-2 lg:gap-12",
              asideGridClassName,
            )}
          >
            <div
              className={cn(
                "hero-home-copy flex w-full min-w-0 max-w-full flex-col justify-center",
                copyClassName ?? defaultCopyClassName,
              )}
            >
              {children}
            </div>
            <div
              className={cn(
                "relative mx-auto hidden w-full min-w-0 max-w-md lg:block lg:max-w-none",
                asideColumnClassName,
              )}
            >
              {aside}
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "hero-home-copy w-full min-w-0 max-w-full",
              copyClassName ?? defaultCopyClassName,
            )}
          >
            {children}
          </div>
        )}
      </div>
    </section>
  );
}