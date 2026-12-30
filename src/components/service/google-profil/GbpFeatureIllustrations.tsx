import {
  GBP_DEMO,
  GBP_DEMO_IMAGES,
} from "@/components/service/google-profil/gbp-demo-visuals";
import { cn } from "@/lib/cn";
import type { LucideIcon } from "lucide-react";
import {
  Building2,
  CheckCircle2,
  Circle,
  Clock,
  Globe,
  Loader2,
  MapPinned,
  MessageSquare,
  Phone,
  ShieldCheck,
  Tags,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

const frame =
  "overflow-hidden rounded-[18px] border border-border/80 bg-gradient-to-b from-[#E8EEF5] to-[#DCE6F2] p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.85)]";

function Inner({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "min-h-[14rem] rounded-[14px] border border-white/80 bg-white p-4 shadow-[0_18px_44px_-24px_rgba(15,23,42,0.28)] sm:min-h-[15rem] sm:p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

type StepStatus = "done" | "active" | "pending";

const setupSteps: {
  icon: LucideIcon;
  label: string;
  detail: string;
  status: StepStatus;
}[] = [
  {
    icon: Building2,
    label: "Unternehmensdaten",
    detail: "Name, Branche, Kurzbeschreibung",
    status: "done",
  },
  {
    icon: MapPinned,
    label: "Standort und Einzugsgebiet",
    detail: "Adresse, Karte, Servicegebiet",
    status: "done",
  },
  {
    icon: Phone,
    label: "Kontaktdaten",
    detail: "Telefon, Website, Öffnungszeiten",
    status: "active",
  },
  {
    icon: ShieldCheck,
    label: "Verifizierung",
    detail: "Inhaberschaft bei Google bestätigen",
    status: "pending",
  },
];

export function GbpSetupIllustration() {
  const doneCount = setupSteps.filter((s) => s.status === "done").length;
  const progress = Math.round((doneCount / setupSteps.length) * 100);

  return (
    <div className={frame} aria-hidden>
      <Inner>
        <div className="flex flex-wrap items-end justify-between gap-2">
          <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
            Einrichtungsübersicht · Beispiel
          </p>
          <p className="font-display text-sm font-semibold tabular-nums text-brand">
            {progress} %
          </p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#E8EEF4] ring-1 ring-border/50">
          <div
            className="h-full rounded-full bg-gradient-to-r from-brand to-[#2563a8]"
            style={{ width: `${progress}%` }}
          />
        </div>
        <ul className="mt-4 space-y-2.5">
          {setupSteps.map((row) => (
            <li
              key={row.label}
              className={cn(
                "flex items-start gap-3 rounded-xl border px-3 py-3",
                row.status === "active"
                  ? "border-brand/25 bg-[#EEF4FC] shadow-[0_8px_20px_-16px_rgba(27,79,140,0.45)]"
                  : "border-border/70 bg-[#FAFBFD]",
              )}
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg",
                  row.status === "done"
                    ? "bg-[#E6F4EA] text-[#188038]"
                    : row.status === "active"
                      ? "bg-brand/12 text-brand"
                      : "bg-[#EEF1F5] text-ink-subtle",
                )}
              >
                <row.icon className="size-4" strokeWidth={2} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-brand-dark">{row.label}</p>
                <p className="mt-0.5 text-xs text-ink-muted">{row.detail}</p>
              </div>
              <StatusBadge status={row.status} />
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-2 text-[0.6875rem] leading-snug text-ink-subtle">
          <ShieldCheck className="size-3.5 shrink-0 text-brand" aria-hidden />
          Unterstützung bei der Verifizierung – keine Garantie auf sofortige Freischaltung
        </p>
      </Inner>
    </div>
  );
}

function StatusBadge({ status }: { status: StepStatus }) {
  if (status === "done") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E6F4EA] px-2 py-1 text-[0.625rem] font-semibold text-[#188038]">
        <CheckCircle2 className="size-3" aria-hidden />
        Erledigt
      </span>
    );
  }
  if (status === "active") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-cta/20 px-2 py-1 text-[0.625rem] font-semibold text-[#8B6914]">
        <Loader2 className="size-3 motion-safe:animate-spin" aria-hidden />
        In Arbeit
      </span>
    );
  }
  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#EEF1F5] px-2 py-1 text-[0.625rem] font-semibold text-ink-subtle">
      <Circle className="size-2 fill-current" aria-hidden />
      Ausstehend
    </span>
  );
}

export function GbpOptimizeIllustration() {
  return (
    <div className={frame} aria-hidden>
      <Inner className="min-h-[16rem]">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
          Bearbeitungsansicht · Beispiel
        </p>
        <div className="mt-3 space-y-3">
          <Field
            label="Unternehmensbeschreibung"
            icon={Building2}
            filled
            value={GBP_DEMO.description.slice(0, 118).concat("…")}
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Hauptkategorie" icon={Tags} value="Baudienstleistungen" />
            <Field
              label="Öffnungszeiten"
              icon={Clock}
              value="Mo–Fr 7:30–17:00, Sa nach Vereinbarung"
            />
          </div>
          <div>
            <p className="text-[0.625rem] font-semibold uppercase tracking-wide text-ink-subtle">
              Leistungen
            </p>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {GBP_DEMO.services.map((t) => (
                <li
                  key={t}
                  className="rounded-md border border-brand/15 bg-[#EEF4FB] px-2.5 py-1 text-[0.6875rem] font-medium text-brand-dark"
                >
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Field
            label="Website"
            icon={Globe}
            value="www.musterwerkstatt-beispiel.de"
            mono
          />
        </div>
      </Inner>
    </div>
  );
}

function Field({
  label,
  icon: Icon,
  value,
  filled,
  mono,
}: {
  label: string;
  icon: LucideIcon;
  value: string;
  filled?: boolean;
  mono?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border px-3 py-2.5",
        filled ? "border-brand/20 bg-[#F8FBFF]" : "border-border bg-white",
      )}
    >
      <p className="flex items-center gap-1.5 text-[0.625rem] font-semibold uppercase tracking-wide text-ink-subtle">
        <Icon className="size-3.5 text-brand" strokeWidth={2} aria-hidden />
        {label}
      </p>
      <p
        className={cn(
          "mt-1.5 text-sm leading-snug text-brand-dark",
          mono && "font-mono text-[0.8125rem]",
        )}
      >
        {value}
      </p>
    </div>
  );
}

export function GbpMediaIllustration() {
  return (
    <div className={frame} aria-hidden>
      <Inner className="min-h-[17rem]">
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
          Bilder & Beiträge · Beispiel
        </p>
        <ul className="mt-3 grid grid-cols-3 gap-2">
          {GBP_DEMO_IMAGES.gallery.map((img) => (
            <li
              key={img.src}
              className="relative aspect-square overflow-hidden rounded-lg ring-1 ring-border/80"
            >
              <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="100px" />
            </li>
          ))}
        </ul>
        <article className="mt-4 overflow-hidden rounded-xl border border-border/80 bg-[#FAFCFF]">
          <div className="relative aspect-[2.2/1] w-full sm:aspect-[2.4/1]">
            <Image
              src={GBP_DEMO_IMAGES.post.src}
              alt={GBP_DEMO_IMAGES.post.alt}
              fill
              className="object-cover object-top"
              sizes="280px"
            />
            <span className="absolute left-2 top-2 rounded-md bg-black/55 px-2 py-0.5 text-[0.5625rem] font-semibold uppercase tracking-wide text-white">
              Google-Beitrag · Beispiel
            </span>
          </div>
          <div className="p-3.5 sm:p-4">
            <h4 className="font-display text-sm font-semibold text-brand-dark sm:text-base">
              Unser aktuelles Bauprojekt
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Sanierung eines Wohnhauses in Beispielstadt: Ausbau, Betonarbeiten und termingerechte
              Übergabe – Einblick in laufende Arbeiten auf der Baustelle.
            </p>
          </div>
        </article>
      </Inner>
    </div>
  );
}

export function GbpReviewsIllustration() {
  return (
    <div className={frame} aria-hidden>
      <Inner>
        <p className="text-xs font-semibold uppercase tracking-wide text-ink-subtle">
          Auswertung · Beispielkennzahlen
        </p>
        <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
          <Metric label="Profilaufrufe" value="512" accent />
          <Metric label="Website-Klicks" value="86" />
          <Metric label="Anruf-Klicks" value="34" />
          <Metric label="Neue Bewertungen" value="2" highlight />
        </ul>
        <svg
          className="mt-3 h-20 w-full rounded-lg bg-[#F4F7FB] px-2 py-2 ring-1 ring-border/60"
          viewBox="0 0 280 64"
          aria-hidden
        >
          <text x="8" y="12" fill="#64748B" fontSize="8" fontWeight="600">
            Interaktionen (4 Wochen)
          </text>
          {[44, 32, 20].map((y) => (
            <line key={y} x1="8" y1={y} x2="272" y2={y} stroke="#E2E8F0" strokeWidth="1" />
          ))}
          {[0, 1, 2, 3].map((i) => {
            const h = [28, 38, 32, 48][i];
            return (
              <rect
                key={i}
                x={24 + i * 64}
                y={52 - h}
                width={36}
                height={h}
                rx={4}
                fill={i === 3 ? "#1B4F8C" : "#93B4D9"}
              />
            );
          })}
        </svg>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {[
            { title: "Bewertungen prüfen", sub: "Neue Einträge im Blick" },
            { title: "Kennzahlen einordnen", sub: "Trends für nächsten Monat" },
          ].map((item) => (
            <li
              key={item.title}
              className="flex gap-2.5 rounded-lg border border-border/70 bg-white px-3 py-2.5"
            >
              <MessageSquare className="mt-0.5 size-4 shrink-0 text-brand" aria-hidden />
              <div>
                <p className="text-xs font-semibold text-brand-dark">{item.title}</p>
                <p className="text-[0.6875rem] text-ink-muted">{item.sub}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 flex items-center gap-1.5 text-[0.625rem] font-medium text-ink-subtle">
          <CheckCircle2 className="size-3.5 text-cta" aria-hidden />
          Fiktive Beispieldaten – keine Kundenrezensionen
        </p>
      </Inner>
    </div>
  );
}

function Metric({
  label,
  value,
  accent,
  highlight,
}: {
  label: string;
  value: string;
  accent?: boolean;
  highlight?: boolean;
}) {
  return (
    <li
      className={cn(
        "rounded-xl px-2.5 py-2.5 text-left ring-1",
        accent
          ? "bg-brand text-white ring-brand/30"
          : highlight
            ? "bg-[#FFF8E1] ring-cta/25"
            : "bg-[#EEF3FA] ring-brand/10",
      )}
    >
      <p
        className={cn(
          "text-[0.5625rem] font-semibold uppercase tracking-wide leading-snug",
          accent ? "text-white/75" : "text-ink-subtle",
        )}
      >
        {label}
      </p>
      <p
        className={cn(
          "font-display text-lg font-semibold tabular-nums tracking-tight sm:text-xl",
          accent ? "text-white" : "text-brand-dark",
        )}
      >
        {value}
      </p>
    </li>
  );
}