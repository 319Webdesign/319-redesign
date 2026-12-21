import { PackageNotes } from "@/components/offers/PackageNotes";
import { WebsitePackageTable } from "@/components/offers/WebsitePackageTable";
import { websitePackageNotes } from "@/data/offers";
import type { ReactNode } from "react";

export function WebsitePackagesSection({
  title = "Drei Pakete im Vergleich",
  lead = "Die Tabelle zeigt, was bei welchem Preis enthalten ist. So lassen sich Umfang und Leistungen direkt gegenüberstellen.",
  children,
}: {
  title?: string;
  lead?: string;
  children?: ReactNode;
}) {
  return (
    <section
      id="pakete"
      className="scroll-mt-24 border-b border-border bg-bg-soft"
    >
      <div className="mx-auto max-w-6xl px-6 py-10 sm:px-8 sm:py-12">
        <h2 className="font-display text-2xl font-medium tracking-tight text-ink sm:text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-ink-muted">
          {lead}
        </p>

        <WebsitePackageTable />

        <PackageNotes>
          {websitePackageNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
          {children}
        </PackageNotes>
      </div>
    </section>
  );
}
