import { Button } from "@/components/ui/Button";
import {
  mailtoHref,
  type OfferInquiry,
  whatsappInquiryHref,
} from "@/data/offers";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { ArrowRight } from "lucide-react";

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

const trustHint = "Persönlich · Unverbindlich · Individuell";

export function PricingCardCtaFooter({
  mode,
  inquiry,
  inquiryHref,
  href,
  linkLabel,
  className,
}: {
  mode: "inquiry" | "link";
  inquiry?: OfferInquiry;
  /** Kontaktformular statt mailto – hat Vorrang bei inquiry */
  inquiryHref?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  const primaryLabel =
    mode === "inquiry" ? "Unverbindlich anfragen" : (linkLabel ?? "Mehr erfahren");

  const primaryHref =
    mode === "inquiry"
      ? inquiryHref ?? (inquiry ? mailtoHref(inquiry) : href ?? "/kontakt")
      : href ?? "/kontakt";

  const whatsappHref =
    mode === "inquiry" && inquiry
      ? whatsappInquiryHref(inquiry.whatsappText, siteConfig.whatsappHref)
      : null;

  return (
    <footer
      className={cn(
        "mt-auto border-t border-border pt-6",
        className,
      )}
    >
      <Button
        href={primaryHref}
        variant="primary"
        size="md"
        className="hero-home-cta group w-full max-w-none !shadow-none"
      >
        <span className="inline-flex w-full items-center justify-center gap-2">
          {primaryLabel}
          <ArrowRight
            className="size-4 shrink-0 transition-transform duration-150 motion-safe:group-hover:translate-x-0.5"
            strokeWidth={2}
            aria-hidden
          />
        </span>
      </Button>

      {whatsappHref ? (
        <p className="mt-4 text-center">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-sm px-1 py-0.5 text-sm font-medium text-ink-muted transition-colors hover:text-brand-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
          >
            <WhatsAppIcon className="size-4 shrink-0 text-[#25D366]" />
            Lieber per WhatsApp schreiben?
          </a>
        </p>
      ) : null}

      <p className="mt-3 text-center text-xs leading-relaxed text-ink-subtle sm:text-[0.8125rem]">
        {trustHint}
      </p>
    </footer>
  );
}