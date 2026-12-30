import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/data/site";
import { ArrowRight, ArrowUpRight, Phone } from "lucide-react";

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M17.47 14.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.27-.47-2.42-1.5-.9-.8-1.5-1.78-1.68-2.08-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.11 3.22 5.11 4.51.71.31 1.27.49 1.7.63.72.23 1.37.2 1.89.12.58-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35M12.05 21.8h-.01a9.8 9.8 0 0 1-4.99-1.37l-.36-.21-3.7.97.99-3.61-.24-.37a9.78 9.78 0 0 1-1.5-5.22c0-5.4 4.4-9.8 9.82-9.8a9.73 9.73 0 0 1 6.93 2.87 9.73 9.73 0 0 1 2.87 6.93c0 5.41-4.4 9.81-9.81 9.81m8.35-18.16A11.78 11.78 0 0 0 12.04 0C5.47 0 .12 5.35.12 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.9 11.9 0 0 0 5.74 1.46h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.5-8.42" />
    </svg>
  );
}

export type ServiceContactContent = {
  title: string;
  lead: string;
  primaryLabel: string;
  primaryHref?: string;
  whatsappLabel: string;
  trust: string;
};

export function ServiceContactSection({
  content,
}: {
  content: ServiceContactContent;
}) {
  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="service-contact-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />

      <div className="site-container relative z-10 py-10 md:py-14 lg:py-16">
        <div className="mx-auto max-w-3xl text-center">
          <h2
            id="service-contact-heading"
            className="text-balance font-display text-[2rem] font-medium leading-[1.12] tracking-tight text-white sm:text-[2.5rem] lg:text-[2.75rem]"
          >
            {content.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-white/75 sm:text-lg">
            {content.lead}
          </p>

          <div className="hero-home-ctas mx-auto mt-8 flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:justify-center sm:gap-4">
            <Button
              href={content.primaryHref ?? "/kontakt"}
              variant="primary"
              size="md"
              className="hero-home-cta group w-full shrink-0 sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                {content.primaryLabel}
                <ArrowRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Button>

            <Button
              href={siteConfig.whatsappHref}
              variant="secondary"
              size="md"
              className="hero-home-cta group w-full shrink-0 border-white/55 bg-transparent text-white hover:border-white hover:bg-white/10 hover:text-white sm:w-auto"
            >
              <span className="inline-flex items-center gap-2">
                <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
                {content.whatsappLabel}
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:-translate-y-px motion-safe:group-hover:translate-x-px"
                  strokeWidth={2}
                  aria-hidden
                />
              </span>
            </Button>
          </div>

          <p className="hero-home-trust mx-auto mt-3 max-w-xl text-center text-[0.8125rem] leading-relaxed sm:text-sm">
            {content.trust}
          </p>

          <a
            href={siteConfig.phoneHref}
            className="mt-6 inline-flex items-center justify-center gap-2 text-sm font-medium text-white/80 transition-colors hover:text-white"
          >
            <Phone className="size-4" aria-hidden />
            {siteConfig.phone}
          </a>
        </div>
      </div>
    </section>
  );
}