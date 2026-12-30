import { HomeHeroFrame } from "@/components/home/HomeHeroFrame";
import { contactQuelleOnly } from "@/lib/build-contact-url";
import { HeroGoogleRating } from "@/components/home/HeroGoogleRating";
import { Button } from "@/components/ui/Button";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export async function HomeHero() {
  return (
    <HomeHeroFrame>
      <>
        <div className="hero-home-rating relative z-10 mx-auto lg:mx-0">
          <HeroGoogleRating className="mx-auto lg:mx-0" />
        </div>

        <h1 className="hero-home-title mt-6 text-white">
          <span className="min-[1280px]:block">Websites, die</span>{" "}
          <span className="min-[1280px]:block">Vertrauen schaffen</span>{" "}
          <span className="min-[1280px]:block min-[1280px]:whitespace-nowrap">
            und Kunden gewinnen.
          </span>
        </h1>

        <p className="hero-home-lead mx-auto mt-6 lg:mx-0">
          Individuelles Webdesign für Handwerksbetriebe und Unternehmen in
          Darmstadt und Rhein-Main. Persönlich betreut und für Google optimiert.
        </p>

        <div className="hero-home-ctas mx-auto mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-start sm:gap-4 lg:mx-0">
          <Button
            href={contactQuelleOnly("startseite")}
            variant="primary"
            size="md"
            className="hero-home-cta group w-full shrink-0 sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              Kostenloses Erstgespräch
              <ArrowRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>

          <Button
            href="/#ablauf"
            variant="secondary"
            size="md"
            className="hero-home-cta group w-full shrink-0 border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
          >
            <span className="inline-flex items-center gap-2">
              So funktioniert es
              <ArrowUpRight
                className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                strokeWidth={2}
                aria-hidden
              />
            </span>
          </Button>
        </div>

        <p className="hero-home-trust mx-auto mt-3 max-w-[37.5rem] text-left text-[0.8125rem] leading-relaxed sm:text-sm lg:mx-0">
          Kostenlos und unverbindlich – Sie entscheiden erst nach dem Angebot.
        </p>
      </>
    </HomeHeroFrame>
  );
}