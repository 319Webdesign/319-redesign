import Link from "next/link";

const textLink =
  "font-medium text-brand underline underline-offset-4 transition-colors hover:text-brand-dark";

export function ImmobilienPricingContextNote({
  extras,
}: {
  extras: readonly string[];
}) {
  return (
    <p>
      Automatisierte Objektübernahme, Schnittstellen und erweiterte Filter sind
      keine festen Bestandteile der Einstiegspakete ab 890 € bzw. 1.340 € – sie
      werden individuell kalkuliert. Optional oder separat: {extras.join(", ")}.{" "}
      <Link href="/digitale-loesungen" className={textLink}>
        Digitale Schnittstellen
      </Link>{" "}
      und{" "}
      <Link href="/lokale-seo" className={textLink}>
        lokale SEO-Betreuung
      </Link>{" "}
      besprechen wir gesondert.
    </p>
  );
}