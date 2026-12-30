import type { LegalBlock, LegalRow } from "@/data/legal";
import Link from "next/link";
import { cn } from "@/lib/cn";

function LegalLink({
  href,
  children,
  external,
}: {
  href: string;
  children: string;
  external?: boolean;
}) {
  const className =
    "font-medium text-brand underline-offset-4 transition-colors hover:underline";

  if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a
        href={href}
        className={className}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

function DefinitionList({ rows }: { rows: readonly LegalRow[] }) {
  return (
    <dl className="divide-y divide-border border-y border-border">
      {rows.map((row) => (
        <div key={row.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
          <dt className="text-sm font-semibold text-ink">{row.label}</dt>
          <dd className="text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem]">
            {row.lines ? (
              row.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))
            ) : row.href && row.value ? (
              <LegalLink href={row.href}>{row.value}</LegalLink>
            ) : (
              row.value
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Block({ block }: { block: LegalBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem]">
          {block.text}
        </p>
      );
    case "h3":
      return (
        <h3 className="pt-2 font-display text-lg font-medium tracking-tight text-brand-dark sm:text-xl">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul className="list-disc space-y-2.5 pl-5 text-base leading-[1.7] text-ink-muted sm:text-[1.0625rem] marker:text-brand">
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      );
    case "card":
      return <DefinitionList rows={block.rows} />;
    case "link":
      return (
        <p>
          <LegalLink href={block.href} external={block.external}>
            {block.label}
          </LegalLink>
        </p>
      );
  }
}

export function LegalBlocks({
  blocks,
  className,
}: {
  blocks: readonly LegalBlock[];
  className?: string;
}) {
  return (
    <div className={cn("space-y-5", className)}>
      {blocks.map((block, index) => (
        <Block key={`${block.type}-${index}`} block={block} />
      ))}
    </div>
  );
}

export function LegalDefinitionGrid({
  leftTitle,
  leftRows,
  rightTitle,
  rightRows,
}: {
  leftTitle: string;
  leftRows: readonly LegalRow[];
  rightTitle: string;
  rightRows: readonly LegalRow[];
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-12">
      <ImpressumColumn title={leftTitle} rows={leftRows} />
      <ImpressumColumn title={rightTitle} rows={rightRows} />
    </div>
  );
}

function ImpressumColumn({
  title,
  rows,
}: {
  title: string;
  rows: readonly LegalRow[];
}) {
  return (
    <div>
      <h2 className="font-display text-xl font-medium tracking-tight text-brand-dark sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4">
        <DefinitionList rows={rows} />
      </div>
    </div>
  );
}