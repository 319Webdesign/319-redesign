import { GbpBusinessLogoMark } from "@/components/service/google-profil/GbpBusinessLogoMark";
import {
  GBP_DEMO,
  GBP_DEMO_IMAGES,
} from "@/components/service/google-profil/gbp-demo-visuals";
import { GbpStylizedMap } from "@/components/service/google-profil/GbpStylizedMap";
import { Clock, Globe, MapPin, Navigation, Phone } from "lucide-react";
import Image from "next/image";

/** Fiktives Google-Unternehmensprofil – Beispielansicht, keine echten Daten. */
export function GbpListingIllustration() {
  const d = GBP_DEMO;

  return (
    <figure
      className="overflow-hidden rounded-[20px] border border-border/80 bg-white shadow-[0_24px_64px_-28px_rgba(15,23,42,0.28)]"
      aria-labelledby="gbp-listing-demo-label"
    >
      <div
        id="gbp-listing-demo-label"
        className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 bg-[#F4F7FB] px-4 py-2.5 text-[0.625rem] font-semibold uppercase tracking-wide text-ink-subtle sm:px-5"
      >
        <span>Beispielprofil · fiktiver Handwerksbetrieb</span>
        <span className="rounded-full bg-white px-2 py-0.5 font-medium normal-case text-brand">
          Nur zur Veranschaulichung
        </span>
      </div>

      <div className="relative aspect-[2.35/1] w-full sm:aspect-[2.5/1]">
        <Image
          src={GBP_DEMO_IMAGES.cover}
          alt={GBP_DEMO_IMAGES.coverAlt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 1024px) 100vw, 560px"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <div className="absolute -bottom-9 left-5 size-[4.75rem] overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_12px_28px_-8px_rgba(0,0,0,0.35)] sm:-bottom-10 sm:left-6 sm:size-[5.25rem]">
          <GbpBusinessLogoMark className="size-full" />
        </div>
      </div>

      <figcaption className="px-5 pb-6 pt-11 sm:px-6 sm:pt-12">
        <h3 className="font-display text-xl font-semibold text-brand-dark sm:text-2xl">
          {d.businessName}
        </h3>
        <p className="mt-1 text-sm text-ink-muted">
          {d.category} · {d.city}
        </p>

        <p className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#188038]">
            <span className="size-2 rounded-full bg-[#34A853]" aria-hidden />
            {d.statusOpen}
          </span>
          <span className="text-ink-subtle">·</span>
          <span className="text-ink-muted">{d.statusCloses}</span>
        </p>
        <p className="mt-1 flex items-center gap-2 text-sm text-ink-muted">
          <Clock className="size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
          {d.hoursDetail}
        </p>

        <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-2.5">
          <ActionBtn icon={Phone} label={d.phoneLabel} emphasis />
          <ActionBtn icon={Navigation} label={d.routeLabel} />
          <ActionBtn icon={Globe} label={d.websiteLabel} />
        </div>

        <div className="mt-5 overflow-hidden rounded-xl border border-border/70 bg-[#F8FAFC]">
          <GbpStylizedMap className="h-auto w-full" />
          <p className="flex items-start gap-2 border-t border-border/70 px-3 py-2.5 text-xs text-ink-muted sm:text-sm">
            <MapPin className="mt-0.5 size-4 shrink-0 text-brand" strokeWidth={2} aria-hidden />
            {d.address}
          </p>
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-muted">{d.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {d.services.map((s) => (
            <li key={s}>
              <span className="rounded-full bg-[#EEF3FA] px-3 py-1 text-xs font-medium text-brand-dark ring-1 ring-brand/10">
                {s}
              </span>
            </li>
          ))}
        </ul>

        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            Fotos · Beispielgalerie
          </p>
          <ul className="mt-2 grid grid-cols-3 gap-2">
            {GBP_DEMO_IMAGES.gallery.map((img) => (
              <li
                key={img.src}
                className="relative aspect-[4/3] overflow-hidden rounded-lg ring-1 ring-border/80"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </li>
            ))}
          </ul>
        </div>
      </figcaption>
    </figure>
  );
}

function ActionBtn({
  icon: Icon,
  label,
  emphasis,
}: {
  icon: typeof Phone;
  label: string;
  emphasis?: boolean;
}) {
  return (
    <span
      className={
        emphasis
          ? "flex flex-col items-center justify-center rounded-xl bg-[#E8F0FA] py-2.5 text-[0.625rem] font-semibold text-brand ring-1 ring-brand/20 sm:text-xs"
          : "flex flex-col items-center justify-center rounded-xl border border-border bg-white py-2.5 text-[0.625rem] font-semibold text-brand-dark shadow-[0_4px_12px_-8px_rgba(15,23,42,0.2)] sm:text-xs"
      }
    >
      <Icon className="mb-1 size-4" strokeWidth={2} aria-hidden />
      {label}
    </span>
  );
}