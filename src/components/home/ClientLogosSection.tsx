"use client";

import Image from "next/image";
import { clientLogos, type ClientLogo } from "@/data/clients";
import { cn } from "@/lib/cn";
import { useHydratedReducedMotion } from "@/lib/use-hydrated-reduced-motion";

function LogoItem({
  name,
  src,
  href,
  widthClass,
  decorative = false,
}: ClientLogo & { decorative?: boolean }) {
  const image = (
    <div
      className={cn(
        "group relative flex h-11 items-center justify-center sm:h-12",
        widthClass ?? "w-[10.5rem]",
      )}
    >
      <Image
        src={src}
        alt={decorative ? "" : `Logo ${name}`}
        fill
        loading="lazy"
        unoptimized
        sizes="220px"
        className={cn(
          "object-contain object-center opacity-70 grayscale transition-[opacity,filter,transform] duration-200 ease-out",
          href &&
            "group-hover:scale-[1.03] group-hover:opacity-100 group-hover:grayscale-0",
          !href && "group-hover:opacity-90",
        )}
      />
    </div>
  );

  return (
    <li className="flex shrink-0 items-center justify-center px-6 sm:px-8 md:px-10">
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={decorative ? undefined : `${name} – Website öffnen`}
          tabIndex={decorative ? -1 : undefined}
          aria-hidden={decorative || undefined}
          className="rounded-sm outline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
        >
          {image}
        </a>
      ) : (
        image
      )}
    </li>
  );
}

export function ClientLogosSection({
  logos = clientLogos,
  lead = "Unternehmen, die bereits auf 319Webdesign vertrauen",
}: {
  logos?: readonly ClientLogo[];
  lead?: string;
} = {}) {
  const prefersReducedMotion = useHydratedReducedMotion();
  const items = [...logos];

  return (
    <section
      className="client-logos-marquee-section w-full max-w-[100vw] overflow-hidden border-b border-border bg-bg-soft/60"
      aria-labelledby="client-logos-heading"
    >
      <div className="site-container pb-4 pt-8 sm:pb-5 sm:pt-10">
        <p
          id="client-logos-heading"
          className="text-center text-sm text-ink-muted"
        >
          {lead}
        </p>
      </div>

      <div className="logo-marquee relative w-full overflow-hidden py-2 pb-8 sm:pb-10">
        {prefersReducedMotion ? (
          <ul className="site-container flex list-none flex-wrap items-center justify-center gap-y-6">
            {items.map((client) => (
              <LogoItem key={client.src} {...client} />
            ))}
          </ul>
        ) : (
          <div className="logo-marquee-viewport relative h-12 w-full sm:h-14">
          <ul
            className="logo-marquee-track flex h-full w-max list-none items-center"
            aria-label="Kundenlogos"
          >
            {items.map((client) => (
              <LogoItem key={`a-${client.src}`} {...client} />
            ))}
            {items.map((client) => (
              <LogoItem key={`b-${client.src}`} {...client} decorative />
            ))}
          </ul>
          </div>
        )}
      </div>
    </section>
  );
}