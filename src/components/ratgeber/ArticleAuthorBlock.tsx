import { siteConfig } from "@/data/site";
import Image from "next/image";
import Link from "next/link";

type Variant = "compact" | "section";

export function ArticleAuthorBlock({ variant }: { variant: Variant }) {
  if (variant === "section") {
    return (
      <section
        className="border-t border-border bg-white"
        aria-labelledby="ratgeber-autor-heading"
      >
        <div className="mx-auto max-w-6xl px-6 py-14 sm:px-8 sm:py-16">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
            Über den Autor
          </p>
          <h2
            id="ratgeber-autor-heading"
            className="mt-3 font-display text-3xl font-medium tracking-tight text-ink sm:text-4xl"
          >
            Hallo, ich bin Maik.
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[12rem_1fr] lg:items-start">
            <Image
              src="/maik.webp"
              alt="Maik Schmidt, Webdesigner bei 319Webdesign"
              width={192}
              height={192}
              sizes="160px"
              className="size-40 rounded-2xl object-cover shadow-md"
            />
            <AuthorSectionCopy />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="autorenprofil-titel" className="mt-12 border-t border-border pt-10">
      <h2 id="autorenprofil-titel" className="font-display text-lg font-medium text-ink">
        Über den Autor
      </h2>
      <div className="mt-4 flex gap-4 sm:gap-5">
        <Image
          src="/maik.webp"
          alt=""
          width={72}
          height={72}
          sizes="72px"
          className="size-[4.5rem] shrink-0 rounded-xl object-cover"
        />
        <div>
          <p className="font-medium text-ink">Maik Schmidt</p>
          <p className="mt-1 text-sm leading-relaxed text-ink-muted">
            Ich entwickle Websites für Handwerksbetriebe und regionale Unternehmen.
            In meinem Ratgeber teile ich praktische Erfahrungen aus der Zusammenarbeit
            mit Betrieben in Rhein-Main.
          </p>
          <Link
            href="/uber-mich"
            className="mt-3 inline-block text-sm font-semibold text-brand hover:text-brand-dark"
          >
            Mehr über mich
          </Link>
        </div>
      </div>
    </section>
  );
}

function AuthorSectionCopy() {
  return (
    <div>
      <p className="text-lg leading-relaxed text-ink-muted">
        Ich entwickle Websites für Handwerksbetriebe und regionale Unternehmen. In
        meinem Ratgeber teile ich praktische Erfahrungen und beantworte Fragen, die
        mir bei der Zusammenarbeit mit Unternehmen begegnen.
      </p>
      <Link
        href="/uber-mich"
        className="mt-5 inline-flex text-sm font-semibold text-brand hover:text-brand-dark"
      >
        Mehr über mich
      </Link>
      <p className="mt-4 text-sm text-ink-subtle">
        {siteConfig.name} · Trebur
      </p>
    </div>
  );
}