import type { DigitaleSolutionVisual } from "@/data/digitale-loesungen-page";
import { cn } from "@/lib/cn";
import { Check, Mail, Settings2 } from "lucide-react";
import type { ReactNode } from "react";

function MiniCanvas({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "min-h-[12.5rem] min-w-0 overflow-hidden rounded-[14px] bg-gradient-to-b from-[#DFE8F3] to-[#CED9E8] p-2.5 sm:min-h-[13.5rem] sm:p-3",
        className,
      )}
      aria-hidden
    >
      <div className="flex h-full min-h-[11rem] flex-col overflow-hidden rounded-[11px] border border-white/90 bg-white shadow-[0_18px_44px_-22px_rgba(15,23,42,0.32)] sm:min-h-[12rem]">
        {children}
      </div>
    </div>
  );
}

function FormsMini() {
  return (
    <MiniCanvas>
      <div className="border-b border-border/70 bg-[#F8FAFC] px-3 py-2.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[0.6875rem] font-semibold text-brand-dark">Angebotsanfrage</p>
          <span className="text-[0.625rem] font-medium text-brand">Schritt 2 / 3</span>
        </div>
        <div className="mt-2 flex gap-1">
          {[1, 2, 3].map((n) => (
            <span
              key={n}
              className={cn("h-1 flex-1 rounded-full", n <= 2 ? "bg-cta" : "bg-border")}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 p-3">
        <label className="block">
          <span className="text-[0.625rem] font-medium text-ink-muted">Projektart</span>
          <span className="mt-1 block rounded-lg border border-border bg-white px-2.5 py-2 text-[0.6875rem] text-brand-dark shadow-inner">
            Website & Unterhalt
          </span>
        </label>
        <div>
          <span className="text-[0.625rem] font-medium text-ink-muted">Leistungsumfang</span>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {["Klein", "Mittel", "Umfangreich"].map((opt, i) => (
              <span
                key={opt}
                className={cn(
                  "rounded-full border px-2.5 py-1 text-[0.625rem] font-medium",
                  i === 1
                    ? "border-brand bg-brand/5 text-brand"
                    : "border-border text-ink-muted",
                )}
              >
                {opt}
              </span>
            ))}
          </div>
        </div>
        <span className="block min-h-[2.25rem] rounded-lg border border-dashed border-border/90 bg-[#FAFBFD] px-2 py-1.5 text-[0.625rem] leading-snug text-ink-subtle">
          Kurzbeschreibung Ihres Vorhabens …
        </span>
        <span className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-cta px-4 py-2 text-[0.6875rem] font-semibold text-brand-dark shadow-[0_6px_16px_-8px_rgba(245,196,0,0.9)]">
          Weiter
          <span aria-hidden>→</span>
        </span>
      </div>
    </MiniCanvas>
  );
}

function AutomationMini() {
  return (
    <MiniCanvas>
      <div className="flex flex-1 items-center justify-between gap-1 px-2 py-3 sm:px-3">
        <MiniNode
          icon={<Mail className="size-3.5 text-brand" strokeWidth={1.75} />}
          title="E-Mail"
          subtitle="Neu"
          accent
        />
        <FlowLine />
        <MiniNode
          icon={<Settings2 className="size-3.5 text-brand" strokeWidth={1.75} />}
          title="Verarbeitung"
          subtitle="Auto"
        />
        <FlowLine />
        <MiniNode
          icon={<Check className="size-3.5 text-brand" strokeWidth={2.25} />}
          title="Aufgabe"
          subtitle="Erstellt"
          done
        />
      </div>
    </MiniCanvas>
  );
}

function MiniNode({
  icon,
  title,
  subtitle,
  accent,
  done,
}: {
  icon: ReactNode;
  title: string;
  subtitle: string;
  accent?: boolean;
  done?: boolean;
}) {
  return (
    <div className="relative z-[1] w-[30%] max-w-[5.5rem] rounded-xl border border-border/80 bg-white p-2 shadow-[0_10px_24px_-14px_rgba(15,23,42,0.28)]">
      <span
        className={cn(
          "absolute -right-1 -top-1 size-2 rounded-full ring-2 ring-white",
          done ? "bg-cta" : accent ? "bg-brand" : "bg-border",
        )}
      />
      <span className="flex size-7 items-center justify-center rounded-lg bg-[#EEF3FA]">{icon}</span>
      <p className="mt-2 text-[0.625rem] font-semibold leading-tight text-brand-dark">{title}</p>
      <p className="text-[0.5625rem] text-ink-muted">{subtitle}</p>
    </div>
  );
}

function FlowLine() {
  return (
    <svg className="h-2 w-[14%] min-w-[1.25rem] shrink-0" viewBox="0 0 40 8" aria-hidden>
      <line x1="0" y1="4" x2="30" y2="4" stroke="#F5C400" strokeWidth="2" strokeDasharray="3 3" />
      <polygon points="30,1 38,4 30,7" fill="#1B4F8C" />
    </svg>
  );
}

function ApiMini() {
  return (
    <MiniCanvas className="relative">
      <div className="relative flex flex-1 items-center justify-center px-3 py-4">
        <AppWindow title="Website" className="left-2 top-4 sm:left-3" />
        <AppWindow title="CRM" className="right-2 top-4 sm:right-3" muted />
        <div className="z-10 flex size-14 flex-col items-center justify-center rounded-2xl border border-cta/35 bg-[#123A6B] text-white shadow-[0_14px_32px_-12px_rgba(18,58,107,0.65)]">
          <span className="text-[0.625rem] font-bold tracking-wide">API</span>
          <span className="mt-0.5 size-1.5 animate-pulse rounded-full bg-cta motion-reduce:animate-none" />
        </div>
        <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
          <line x1="22%" y1="32%" x2="46%" y2="50%" stroke="#1B4F8C" strokeWidth="2" opacity="0.45" />
          <line x1="78%" y1="32%" x2="54%" y2="50%" stroke="#1B4F8C" strokeWidth="2" opacity="0.45" />
          <circle cx="46%" cy="50%" r="3" fill="#F5C400" />
          <circle cx="54%" cy="50%" r="3" fill="#F5C400" />
        </svg>
      </div>
    </MiniCanvas>
  );
}

function AppWindow({
  title,
  className,
  muted,
}: {
  title: string;
  className: string;
  muted?: boolean;
}) {
  return (
    <div
      className={cn(
        "absolute w-[34%] max-w-[6.5rem] overflow-hidden rounded-lg border border-border/80 bg-white shadow-[0_12px_28px_-14px_rgba(15,23,42,0.3)]",
        className,
      )}
    >
      <div className="flex items-center gap-1 border-b border-border/70 bg-[#F4F7FB] px-2 py-1.5">
        <span className="size-1.5 rounded-full bg-cta" />
        <span className="size-1.5 rounded-full bg-border" />
        <span className="size-1.5 rounded-full bg-border" />
      </div>
      <div className="space-y-1.5 p-2">
        <p className="text-[0.5625rem] font-semibold text-brand-dark">{title}</p>
        <div className={cn("h-1.5 rounded", muted ? "w-4/5 bg-border/70" : "w-full bg-brand/20")} />
        <div className="h-1.5 w-3/5 rounded bg-border/60" />
      </div>
    </div>
  );
}

function DashboardMini() {
  return (
    <MiniCanvas>
      <div className="border-b border-border/70 px-3 py-2">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[0.6875rem] font-semibold text-brand-dark">Übersicht</p>
          <div className="flex gap-1">
            {["7T", "30T", "Jahr"].map((p, i) => (
              <span
                key={p}
                className={cn(
                  "rounded-md px-1.5 py-0.5 text-[0.5625rem] font-medium",
                  i === 1 ? "bg-brand text-white" : "bg-[#EEF3F9] text-ink-muted",
                )}
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-1.5 px-3 pt-2">
        {[
          { l: "Anfragen", v: "24" },
          { l: "Projekte", v: "12" },
          { l: "Quote", v: "38%" },
        ].map((k) => (
          <div key={k.l} className="rounded-lg border border-border/60 bg-[#FAFCFF] px-1.5 py-1.5 text-center">
            <p className="text-[0.5rem] text-ink-subtle">{k.l}</p>
            <p className="font-display text-sm font-semibold text-brand-dark">{k.v}</p>
          </div>
        ))}
      </div>
      <div className="relative mx-3 mb-3 mt-2 flex-1 min-h-[4.5rem] rounded-lg border border-border/50 bg-[#F8FAFD] p-2">
        <svg className="h-full w-full" viewBox="0 0 200 70" preserveAspectRatio="none" aria-hidden>
          <line x1="0" y1="55" x2="200" y2="55" stroke="#E2E8F0" strokeWidth="1" />
          <line x1="0" y1="35" x2="200" y2="35" stroke="#E2E8F0" strokeWidth="1" />
          <polyline
            points="0,52 35,40 70,44 105,22 140,30 175,15 200,10"
            fill="none"
            stroke="#1B4F8C"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="105" cy="22" r="4" fill="#F5C400" stroke="#fff" strokeWidth="1.5" />
        </svg>
        <span className="absolute right-2 top-2 rounded-full bg-cta/15 px-1.5 py-0.5 text-[0.5rem] font-medium text-brand-dark">
          Live
        </span>
      </div>
    </MiniCanvas>
  );
}

function PortalMini() {
  return (
    <MiniCanvas>
      <div className="border-b border-border/70 bg-[#F8FAFC] px-3 py-2">
        <p className="text-[0.6875rem] font-semibold text-brand-dark">Kundenbereich</p>
        <p className="text-[0.5625rem] text-ink-muted">Projekt Website · Beispiel</p>
      </div>
      <div className="space-y-2.5 p-3">
        <div>
          <div className="flex justify-between text-[0.625rem]">
            <span className="font-medium text-brand-dark">Fortschritt</span>
            <span className="font-semibold text-brand">68%</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-border/70">
            <span className="block h-full w-[68%] rounded-full bg-gradient-to-r from-brand to-cta" />
          </div>
        </div>
        <ul className="space-y-1">
          {["Briefing.pdf", "Angebot_v2.pdf", "Freigabe.pdf"].map((f, i) => (
            <li
              key={f}
              className="flex items-center justify-between rounded-lg border border-border/70 bg-white px-2 py-1.5 text-[0.625rem]"
            >
              <span className="text-ink-muted">{f}</span>
              <span className={cn("font-medium", i === 2 ? "text-brand" : "text-ink-subtle")}>
                {i === 2 ? "neu" : "✓"}
              </span>
            </li>
          ))}
        </ul>
        <div className="rounded-lg border border-cta/30 bg-cta/10 px-2.5 py-2 text-[0.625rem]">
          <span className="font-semibold text-brand-dark">Anfrage offen</span>
          <span className="text-ink-muted"> · Rückmeldung ausstehend</span>
        </div>
      </div>
    </MiniCanvas>
  );
}

function WebappMini() {
  const rows = [
    { task: "Angebot versenden", status: "Offen", tone: "bg-cta" },
    { task: "Kick-off Termin", status: "Heute", tone: "bg-brand" },
    { task: "Content prüfen", status: "Erledigt", tone: "bg-border" },
  ];
  return (
    <MiniCanvas className="!p-2">
      <div className="grid min-h-[12rem] grid-cols-[4.25rem_1fr] overflow-hidden rounded-[11px]">
        <nav className="space-y-1.5 bg-[#123A6B] p-2">
          {["Start", "Aufgaben", "Kunden"].map((item, i) => (
            <span
              key={item}
              className={cn(
                "block rounded-md px-2 py-1.5 text-[0.5625rem] font-medium",
                i === 1 ? "bg-white/15 text-white" : "text-white/65",
              )}
            >
              {item}
            </span>
          ))}
        </nav>
        <div className="flex flex-col bg-white p-2">
          <div className="flex items-center justify-between border-b border-border/70 pb-2">
            <p className="text-[0.6875rem] font-semibold text-brand-dark">Aufgaben</p>
            <span className="rounded-md bg-[#EEF3F9] px-1.5 py-0.5 text-[0.5rem] text-ink-muted">
              3 Einträge
            </span>
          </div>
          <table className="mt-2 w-full text-left text-[0.5625rem]">
            <thead className="text-ink-subtle">
              <tr>
                <th className="pb-1 font-medium">Vorgang</th>
                <th className="pb-1 text-right font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.task} className="border-t border-border/50">
                  <td className="py-1.5 pr-2 text-ink">{row.task}</td>
                  <td className="py-1.5 text-right">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F4F7FB] px-2 py-0.5 font-medium text-brand-dark">
                      <span className={cn("size-1.5 rounded-full", row.tone)} />
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </MiniCanvas>
  );
}

export function DigitaleSolutionVisual({ kind }: { kind: DigitaleSolutionVisual }) {
  switch (kind) {
    case "forms":
      return <FormsMini />;
    case "automation":
      return <AutomationMini />;
    case "api":
      return <ApiMini />;
    case "dashboard":
      return <DashboardMini />;
    case "portal":
      return <PortalMini />;
    case "webapp":
      return <WebappMini />;
    default:
      return <FormsMini />;
  }
}