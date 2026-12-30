import { Brand319WebsiteMock } from "@/components/service/corporate/Brand319WebsiteMock";
import { brand319 } from "@/data/brand-319";
import Image from "next/image";

/** Desktop-only Komposition für „Logo und Website aus einer Hand“. */
export function CorporateDesignWebVisual() {
  const { logo, primaryColors, secondaryColors } = brand319;
  const swatches = [...primaryColors, ...secondaryColors];

  return (
    <div
      className="relative overflow-visible pb-10 pr-6 pt-1 sm:pb-12 sm:pr-10"
      aria-hidden
    >
      <ul className="mb-4 flex gap-2 sm:mb-5 sm:gap-2.5">
        {swatches.map((c) => (
          <li
            key={c.hex}
            className={`h-9 flex-1 rounded-[14px] sm:h-11 ${c.className} shadow-[0_6px_18px_-8px_rgba(15,23,42,0.35)] ring-1 ring-black/[0.07]`}
          />
        ))}
      </ul>

      <div
        className="[perspective:1400px] sm:[perspective:1600px]"
        style={{ perspectiveOrigin: "50% 42%" }}
      >
        <div
          className="origin-center transform-gpu rounded-[16px] shadow-[0_28px_64px_-28px_rgba(15,23,42,0.38),0_10px_24px_-14px_rgba(15,23,42,0.18)] will-change-transform [transform:rotateY(-1.25deg)_rotateX(0.75deg)] sm:rounded-[18px] sm:[transform:rotateY(-2.25deg)_rotateX(1.25deg)]"
        >
          <div className="overflow-hidden rounded-[16px] ring-1 ring-black/[0.06] sm:rounded-[18px]">
            <Brand319WebsiteMock layout="desktop" className="min-h-0" />
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-1 right-0 z-10 w-[7.25rem] overflow-hidden rounded-[14px] border border-white/80 bg-white shadow-[0_18px_42px_-16px_rgba(15,23,42,0.45)] sm:bottom-2 sm:w-[8.25rem]"
        style={{ transform: "rotate(4deg)" }}
      >
        <div className="flex h-1" aria-hidden>
          <span className="flex-[2] bg-[#1B4F8C]" />
          <span className="flex-1 bg-[#F5C400]" />
        </div>
        <div className="flex items-center justify-center px-3 py-3.5 sm:py-4">
          <Image
            src={logo.src}
            alt=""
            width={112}
            height={112}
            className="h-auto w-[78%] max-w-[5.5rem] object-contain"
          />
        </div>
      </div>
    </div>
  );
}