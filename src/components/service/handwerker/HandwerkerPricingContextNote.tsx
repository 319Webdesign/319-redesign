import Link from "next/link";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-dark";

export function HandwerkerPricingContextNote({
  extras,
}: {
  extras: readonly string[];
}) {
  return (
    <>
      <p>
        Optional oder separat vereinbar – je nach Bedarf Ihres Betriebs:{" "}
        {extras.join(", ")}.{" "}
        <Link href="/lokale-seo" className={textLink}>
          Lokale SEO-Betreuung
        </Link>{" "}
        und das{" "}
        <Link href="/leistungen/google-unternehmensprofil" className={textLink}>
          Google Unternehmensprofil
        </Link>{" "}
        sind eigene Leistungen.
      </p>
    </>
  );
}