import { Sparkles } from "lucide-react";

export function ArticleKeyTakeaways({ items }: { items: string[] }) {
  return (
    <aside
      aria-labelledby="takeaways-titel"
      className="rounded-2xl border border-brand/15 bg-[#E8F2FC] p-6 sm:p-8"
    >
      <div className="flex items-start gap-3">
        <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-xl bg-cta/25 text-brand-dark">
          <Sparkles className="size-4" strokeWidth={2} aria-hidden />
        </span>
        <div className="min-w-0">
          <h2
            id="takeaways-titel"
            className="font-display text-xl font-medium tracking-tight text-ink"
          >
            Das Wichtigste in Kürze
          </h2>
          <ul className="mt-4 space-y-3">
            {items.map((item) => (
              <li
                key={item}
                className="flex gap-3 text-base leading-[1.7] text-ink sm:text-[1.0625rem]"
              >
                <span
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-cta"
                  aria-hidden
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}