import { HomeSectionHeader } from "@/components/home/HomeSectionHeader";
import { Brand319DevicePreview } from "@/components/service/corporate/Brand319DevicePreview";
import { brand319 } from "@/data/brand-319";
import { corporateDesignUnitySection } from "@/data/corporate-design-page";
import Image from "next/image";

export function CorporateBrandUnitySection() {
  const { logo, primaryColors, name, showcaseLabel } = brand319;

  return (
    <section
      className="relative overflow-hidden border-b border-white/10 bg-brand"
      aria-labelledby="corporate-unity-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(128deg,rgba(18,58,107,1)_0%,rgba(27,79,140,0.95)_42%,rgba(15,30,55,1)_100%)]"
        aria-hidden
      />
      <div className="site-container relative z-10 py-8 md:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
          <div>
            <HomeSectionHeader
              eyebrow={corporateDesignUnitySection.eyebrow}
              title={corporateDesignUnitySection.title}
              lead={corporateDesignUnitySection.lead}
              titleId="corporate-unity-heading"
              onDark
            />
            <p className="mt-6 text-sm leading-relaxed text-white/65">{showcaseLabel}</p>
          </div>

          <div className="relative min-h-[20rem] rounded-[22px] border border-white/15 bg-white/5 p-5 backdrop-blur-sm sm:min-h-[22rem] sm:p-7">
            <Brand319DevicePreview className="relative z-[1] mx-auto max-w-md pr-4 sm:pr-8" />

            <div
              className="absolute bottom-7 left-5 z-[2] w-[9.75rem] rotate-[-9deg] overflow-hidden rounded-xl shadow-[0_20px_48px_-18px_rgba(0,0,0,0.55)] sm:bottom-9 sm:left-7"
            >
              <div className="h-1 bg-[#F5C400]" aria-hidden />
              <div className="space-y-1.5 bg-[#123A6B] px-3 py-3 text-white">
                <Image
                  src={logo.src}
                  alt=""
                  width={36}
                  height={36}
                  className="h-8 w-auto object-contain brightness-0 invert"
                />
                <p className="text-[0.625rem] font-semibold">{name}</p>
              </div>
            </div>

            <div
              className="absolute bottom-10 left-[38%] z-[2] w-[10.25rem] rotate-[6deg] overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_22px_52px_-20px_rgba(0,0,0,0.5)] sm:bottom-12"
            >
              <div className="flex h-1.5" aria-hidden>
                <span className="flex-[2] bg-[#1B4F8C]" />
                <span className="flex-1 bg-[#F5C400]" />
              </div>
              <div className="flex items-center gap-2 px-3 py-2.5">
                <Image
                  src={logo.src}
                  alt=""
                  width={32}
                  height={32}
                  className="size-7 object-contain"
                />
                <p className="text-[0.625rem] font-semibold text-brand-dark">Maik Schmidt</p>
              </div>
            </div>

            <ul
              className="absolute right-4 top-6 z-[2] flex flex-col gap-2 sm:right-6"
              aria-label="Primärfarben"
            >
              {primaryColors.map((c) => (
                <li
                  key={c.hex}
                  className={`size-9 rounded-lg ring-2 ring-white/45 shadow-lg ${c.className}`}
                  title={`${c.name} ${c.hex}`}
                />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}