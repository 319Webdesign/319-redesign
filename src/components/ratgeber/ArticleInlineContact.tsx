import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function ArticleInlineContact({
  text,
  buttonLabel,
  href,
}: {
  text: string;
  buttonLabel: string;
  href: string;
}) {
  return (
    <aside className="rounded-2xl border border-border bg-bg-soft px-5 py-5 sm:px-6 sm:py-6">
      <p className="text-base leading-relaxed text-ink-muted sm:text-[1.0625rem]">{text}</p>
      <Link
        href={href}
        className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand transition-colors hover:text-brand-dark"
      >
        {buttonLabel}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </aside>
  );
}