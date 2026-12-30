import Image from "next/image";

const labels = [
  { id: "leistungen", text: "Leistungen klar strukturiert", top: "14%", left: "8%" },
  { id: "kontakt", text: "Telefon & Anfrage", top: "62%", left: "6%" },
  { id: "region", text: "Einsatzgebiet", top: "20%", right: "4%" },
  { id: "referenzen", text: "Referenzen & Vertrauen", top: "72%", right: "2%" },
] as const;

export function ArticleInfographicHandwerker() {
  return (
    <figure className="my-2 overflow-hidden rounded-2xl border border-border bg-[#F4F6F9] p-4 sm:p-6">
      <figcaption className="mb-3 text-sm font-medium text-ink">
        Kundenprojekt Elektrotechnik Mager – typische Bausteine einer Handwerker-Website
      </figcaption>
      <HandwerkerLabelledPreview />
    </figure>
  );
}

function HandwerkerLabelledPreview() {
  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden rounded-xl border border-border-strong bg-white shadow-md">
      <Image
        src="/portfolio/desktop/mager.webp"
        alt="Desktop-Vorschau der Website Elektrotechnik Mager mit markierten Bereichen"
        width={960}
        height={600}
        className="h-auto w-full object-cover object-top"
        sizes="(min-width: 768px) 720px, 100vw"
      />
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {labels.map((label) => (
          <span
            key={label.id}
            className="absolute max-w-[9.5rem] rounded-lg bg-[#0F172A]/88 px-2.5 py-1.5 text-[0.625rem] font-medium leading-snug text-white shadow-lg sm:max-w-[11rem] sm:text-xs"
            style={{
              top: label.top,
              left: "left" in label ? label.left : undefined,
              right: "right" in label ? label.right : undefined,
            }}
          >
            <span className="mr-1.5 inline-block size-1.5 rounded-full bg-cta" />
            {label.text}
          </span>
        ))}
      </div>
    </div>
  );
}