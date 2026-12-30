"use client";

import {
  heroShowcaseLeftColumn,
  heroShowcaseRightColumn,
  type HeroShowcaseImage,
} from "@/data/hero-showcase";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";
import { cn } from "@/lib/cn";
import { Pause, Play } from "lucide-react";
import Image from "next/image";
import { useEffect, useState, type RefObject } from "react";

type HeroProjectShowcaseProps = {
  sectionRef: RefObject<HTMLElement | null>;
  leftColumn?: readonly HeroShowcaseImage[];
  rightColumn?: readonly HeroShowcaseImage[];
};

function ShowcaseCard({ image }: { image: HeroShowcaseImage }) {
  return (
    <div
      className="hero-showcase-card relative w-[clamp(15rem,20vw,25rem)] shrink-0 overflow-hidden rounded-[14px] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.42),0_6px_16px_-8px_rgba(0,0,0,0.28)]"
      style={{ aspectRatio: "16 / 10" }}
    >
      <Image
        src={image.src}
        alt=""
        fill
        quality={80}
        sizes="(min-width: 1280px) 400px, (min-width: 768px) 32vw, 0px"
        className="object-cover object-top"
        draggable={false}
      />
    </div>
  );
}

function ShowcaseGroup({
  images,
  keyPrefix,
  hidden,
}: {
  images: readonly HeroShowcaseImage[];
  keyPrefix: string;
  hidden?: boolean;
}) {
  return (
    <div
      className="flex flex-col gap-5"
      aria-hidden={hidden || undefined}
    >
      {images.map((image) => (
        <ShowcaseCard key={`${keyPrefix}${image.src}`} image={image} />
      ))}
    </div>
  );
}

function ShowcaseColumn({
  images,
  direction,
  paused,
  className,
}: {
  images: readonly HeroShowcaseImage[];
  direction: "up" | "down";
  paused: boolean;
  className?: string;
}) {
  const trackClass =
    direction === "up" ? "hero-showcase-track-up" : "hero-showcase-track-down";

  return (
    <div className={cn("hero-showcase-column overflow-hidden", className)}>
      <div
        className={cn(
          trackClass,
          "flex flex-col will-change-transform",
          paused && "hero-showcase-paused",
        )}
      >
        <ShowcaseGroup images={images} keyPrefix="a-" />
        <ShowcaseGroup images={images} keyPrefix="b-" hidden />
      </div>
    </div>
  );
}

export function HeroProjectShowcase({
  sectionRef,
  leftColumn = heroShowcaseLeftColumn,
  rightColumn = heroShowcaseRightColumn,
}: HeroProjectShowcaseProps) {
  const reducedMotion = useHydratedReducedMotion();
  const [isMdUp, setIsMdUp] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [inView, setInView] = useState(true);
  const [tabVisible, setTabVisible] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsMdUp(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.08 },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, [sectionRef]);

  useEffect(() => {
    const onVisibility = () => {
      setTabVisible(document.visibilityState === "visible");
    };
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  const animationPaused =
    !inView || userPaused || reducedMotion || !tabVisible;

  return (
    <>
      <div
        className="hero-home-bg pointer-events-none absolute inset-0 z-0"
        aria-hidden
      />
      <div
        className="hero-home-glow pointer-events-none absolute inset-0 z-0"
        aria-hidden
      />

      {isMdUp ? (
        <div
          className="hero-showcase-mask pointer-events-none absolute inset-0 z-0"
          aria-hidden
        >
          <div className="hero-showcase-stage absolute inset-y-[-5%] left-[42%] right-0 max-[1199px]:left-[40%] min-[1280px]:left-[44%]">
            <div className="hero-showcase-rotate flex h-full w-full items-center justify-end pr-6 max-[1279px]:justify-center min-[1280px]:pr-10 min-[1536px]:pr-14">
              <div className="flex origin-center gap-6 max-[1199px]:scale-[0.9] min-[1280px]:translate-x-14 min-[1280px]:scale-100 min-[1536px]:translate-x-[5.5rem]">
                <ShowcaseColumn
                  images={leftColumn}
                  direction="up"
                  paused={animationPaused}
                />
                <ShowcaseColumn
                  images={rightColumn}
                  direction="down"
                  paused={animationPaused}
                  className="mt-14 hidden min-[1280px]:mt-16 min-[1280px]:block"
                />
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {isMdUp && !reducedMotion ? (
        <button
          type="button"
          className="absolute bottom-4 right-4 z-20 inline-flex size-10 items-center justify-center rounded-full border border-white/25 bg-[#07182E]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#07182E]/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/80"
          aria-label={
            userPaused
              ? "Hintergrundanimation abspielen"
              : "Hintergrundanimation pausieren"
          }
          onClick={() => setUserPaused((value) => !value)}
        >
          {userPaused ? (
            <Play className="size-4" strokeWidth={2} aria-hidden />
          ) : (
            <Pause className="size-4" strokeWidth={2} aria-hidden />
          )}
        </button>
      ) : null}
    </>
  );
}