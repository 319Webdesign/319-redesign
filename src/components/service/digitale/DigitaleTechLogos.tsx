import Image from "next/image";

const logos = [
  { name: "Next.js", src: "/next.svg", height: 22 },
  { name: "React", src: "/tech/react.svg", height: 26 },
  { name: "TypeScript", src: "/tech/typescript.svg", height: 26 },
  { name: "Supabase", src: "/tech/supabase.svg", height: 26 },
  { name: "Vercel", src: "/vercel.svg", height: 22, onDark: true },
] as const;

export function DigitaleTechLogos() {
  return (
    <ul
      className="mt-8 flex flex-wrap items-end gap-5 sm:gap-6 lg:mt-10 lg:gap-8"
      aria-label="Eingesetzte Technologien"
    >
      {logos.map((logo) => (
        <li key={logo.name}>
          <span className="flex flex-col items-center gap-2">
            <span
              className={`flex h-11 w-[7.75rem] items-center justify-center rounded-xl border px-3 py-2 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.2)] ${
                "onDark" in logo && logo.onDark
                  ? "border-white/10 bg-[#0a0a0a]"
                  : "border-border/80 bg-white"
              }`}
            >
              <Image
                src={logo.src}
                alt=""
                width={120}
                height={logo.height}
                className="h-auto w-auto max-h-7 max-w-[5.5rem] object-contain opacity-95"
              />
            </span>
            <span className="text-[0.6875rem] font-medium text-ink-subtle">{logo.name}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}