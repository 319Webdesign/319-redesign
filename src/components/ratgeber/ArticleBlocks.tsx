import { AlertTriangle, ArrowRight, Check, Info, Lightbulb } from "lucide-react";
import Link from "next/link";
import { ArticleInfographic } from "@/components/ratgeber/infographics/ArticleInfographic";
import { RichText } from "@/components/ui/RichText";
import type { RatgeberBlock } from "@/data/ratgeber";
import { cn } from "@/lib/cn";

const calloutStyles = {
  info: { icon: Info, className: "border-brand/30 bg-bg-soft" },
  tip: { icon: Lightbulb, className: "border-brand/30 bg-bg-soft" },
  warning: { icon: AlertTriangle, className: "border-cta/40 bg-cta/5" },
} as const;

function Block({ block }: { block: RatgeberBlock }) {
  switch (block.type) {
    case "p":
      return (
        <p className="text-base leading-[1.7] text-ink-muted sm:text-lg [&_a]:font-medium [&_a]:text-brand [&_a]:underline-offset-4 hover:[&_a]:underline">
          <RichText text={block.text} />
        </p>
      );
    case "h3":
      return (
        <h3 className="pt-3 font-display text-xl font-medium tracking-tight text-ink sm:text-[1.35rem]">
          {block.text}
        </h3>
      );
    case "list": {
      const Tag = block.ordered ? "ol" : "ul";
      return (
        <Tag
          className={cn(
            "space-y-3 pl-5 text-base leading-[1.7] text-ink-muted marker:text-brand sm:text-lg [&_a]:font-medium [&_a]:text-brand [&_a]:underline-offset-4 hover:[&_a]:underline",
            block.ordered ? "list-decimal" : "list-disc",
          )}
        >
          {block.items.map((item) => (
            <li key={item} className="pl-1.5">
              <RichText text={item} />
            </li>
          ))}
        </Tag>
      );
    }
    case "checklist":
      return (
        <div className="rounded-2xl border border-border bg-bg p-6 sm:p-7">
          {block.title ? (
            <p className="mb-4 font-display text-lg font-medium text-ink">
              {block.title}
            </p>
          ) : null}
          <ul className="space-y-3">
            {block.items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-base leading-relaxed text-ink"
              >
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-cta/30 ring-1 ring-cta/25">
                  <Check className="size-3 text-brand-dark" strokeWidth={2.75} aria-hidden />
                </span>
                <span>
                  <RichText text={item} />
                </span>
              </li>
            ))}
          </ul>
        </div>
      );
    case "table":
      return (
        <figure className="-mx-6 overflow-x-auto px-6 sm:mx-0 sm:px-0">
          <table className="w-full min-w-[36rem] border-collapse text-left text-sm sm:text-base">
            <caption className="mb-3 text-left text-sm text-ink-subtle">
              {block.caption}
            </caption>
            <thead>
              <tr className="border-b-2 border-border-strong">
                {block.head.map((cell) => (
                  <th
                    key={cell}
                    scope="col"
                    className="py-3 pr-4 font-medium text-ink"
                  >
                    {cell}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row) => (
                <tr key={row.join("|")} className="border-b border-border">
                  {row.map((cell, index) =>
                    index === 0 ? (
                      <th
                        key={cell}
                        scope="row"
                        className="py-3 pr-4 align-top font-medium text-ink"
                      >
                        {cell}
                      </th>
                    ) : (
                      <td
                        key={`${index}-${cell}`}
                        className="py-3 pr-4 align-top leading-relaxed text-ink-muted"
                      >
                        {cell}
                      </td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </figure>
      );
    case "callout": {
      const style = calloutStyles[block.tone];
      const Icon = style.icon;
      return (
        <aside
          className={cn(
            "flex gap-4 rounded-2xl border p-5 sm:p-6",
            style.className,
            block.tone === "tip" && "border-l-4 border-l-cta",
          )}
        >
          <Icon
            className={cn(
              "mt-0.5 size-5 shrink-0",
              block.tone === "warning" ? "text-cta" : "text-brand",
            )}
            strokeWidth={1.75}
            aria-hidden
          />
          <div>
            <p className="font-medium text-ink">{block.title}</p>
            <p className="mt-1.5 text-base leading-[1.7] text-ink-muted sm:text-lg">
              <RichText text={block.text} />
            </p>
          </div>
        </aside>
      );
    }
    case "timeline":
      return (
        <ol className="grid gap-4 sm:gap-5">
          {block.items.map((item, index) => (
            <li
              key={item.period}
              className="relative rounded-2xl border border-border bg-bg-soft p-5 sm:p-6"
            >
              <span
                className="absolute -top-px left-6 h-1 w-12 rounded-b-full bg-cta"
                aria-hidden
              />
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="rounded-full bg-brand/10 px-2.5 py-0.5 text-[0.6875rem] font-semibold uppercase tracking-wide text-brand">
                  {item.period}
                </span>
                {index === 0 ? (
                  <span className="text-[0.6875rem] font-medium text-ink-subtle">
                    Schematische Darstellung
                  </span>
                ) : null}
              </div>
              <p className="mt-3 font-display text-lg font-medium text-ink">
                {item.title}
              </p>
              <p className="mt-2 text-base leading-[1.7] text-ink-muted sm:text-lg">
                {item.text}
              </p>
            </li>
          ))}
        </ol>
      );
    case "infographic":
      return <ArticleInfographic variant={block.variant} />;
    case "example":
      return (
        <aside className="border-l-2 border-brand pl-5 sm:pl-6">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-brand">
            {block.label}
          </p>
          <p className="mt-2 font-display text-lg font-medium text-ink">
            {block.title}
          </p>
          <p className="mt-2 text-base leading-relaxed text-ink-muted">
            <RichText text={block.text} />
          </p>
          {block.link ? (
            <Link
              href={block.link.href}
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-brand transition-motion hover:text-brand-dark"
            >
              {block.link.label}
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          ) : null}
        </aside>
      );
  }
}

export function ArticleBlocks({ blocks }: { blocks: RatgeberBlock[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((block, index) => (
        <Block key={index} block={block} />
      ))}
    </div>
  );
}
