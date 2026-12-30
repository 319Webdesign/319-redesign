import Image from "next/image";

const before = {
  src: "/tierhotel-vorher.png",
  alt: "Älterer Webauftritt von Tierhotel Rhein-Main – Vorher",
  width: 1906,
  height: 871,
} as const;

const after = {
  src: "/portfolio/desktop/tierhotel.webp",
  alt: "Überarbeiteter Webauftritt von Tierhotel Rhein-Main – Nachher",
  width: 1920,
  height: 1200,
} as const;

function MockupCard({
  src,
  dimmed,
  roundedClass,
  shadowClass,
}: {
  src: string;
  dimmed?: boolean;
  roundedClass: string;
  shadowClass: string;
}) {
  return (
    <div
      className={`relative aspect-[16/10] overflow-hidden ${roundedClass} ${shadowClass} ring-1 ring-black/10`}
    >
      <Image
        src={src}
        alt=""
        fill
        priority
        sizes="(min-width: 1024px) 34vw, 90vw"
        className={`object-cover object-top ${dimmed ? "brightness-[0.9] saturate-[0.92]" : ""}`}
      />
    </div>
  );
}

export function ServiceRelaunchHeroPreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-2xl px-2 py-4 sm:px-3 sm:py-5 lg:mx-0 lg:max-w-none lg:px-4 lg:py-4 lg:pb-8"
      aria-hidden
    >
      <div className="relative min-h-[17rem] w-full sm:min-h-[19rem] lg:min-h-[26rem] xl:min-h-[28rem]">
        <div className="absolute left-0 top-0 z-[1] w-[72%] origin-top-left -rotate-6 lg:w-[74%]">
          <div className="relative">
            <MockupCard
              src={before.src}
              dimmed
              roundedClass="rounded-[14px]"
              shadowClass="shadow-[0_18px_42px_-14px_rgba(0,0,0,0.48)]"
            />
            <span className="pointer-events-none absolute left-2.5 top-2.5 z-20 rounded-md bg-[#0b1e36]/90 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-white shadow-[0_4px_14px_rgba(0,0,0,0.25)]">
              Vorher
            </span>
          </div>
        </div>

        <div className="absolute bottom-3 right-1 z-[2] w-[84%] origin-bottom-right rotate-[3deg] lg:bottom-5 lg:right-2 lg:w-[88%] xl:w-[90%]">
          <div className="relative">
            <MockupCard
              src={after.src}
              roundedClass="rounded-2xl"
              shadowClass="shadow-[0_28px_56px_-16px_rgba(0,0,0,0.52)]"
            />
            <span className="pointer-events-none absolute right-2.5 top-2.5 z-20 rounded-md bg-cta px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0b1e36] shadow-[0_4px_14px_rgba(0,0,0,0.22)]">
              Nachher
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}