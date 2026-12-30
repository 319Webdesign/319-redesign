import Image from "next/image";

export function ServiceImmobilienHeroPreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-2xl overflow-hidden px-0 py-2 sm:px-1 lg:mx-0 lg:ml-0 lg:max-w-none lg:w-full lg:py-0 xl:-mr-2 xl:overflow-visible"
      aria-label="Startseite von HE Immologis mit Smartphone-Vorschau"
    >
      <div className="relative min-h-[22rem] w-full overflow-hidden sm:min-h-[25rem] lg:min-h-[32rem] xl:min-h-[36.5rem] xl:overflow-visible">
        <div className="absolute left-[-3%] top-[1%] z-[2] w-[98%] origin-center -rotate-[2.5deg] motion-safe:lg:-rotate-[2.5deg] motion-safe:xl:-rotate-[3deg] sm:left-[-1%] lg:left-0 lg:w-[96%] xl:left-[-3%] xl:w-[100%]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_32px_64px_-18px_rgba(0,0,0,0.55),0_12px_28px_-12px_rgba(15,23,42,0.35)] ring-1 ring-black/12">
            <Image
              src="/case-he.png"
              alt="Startseite der Immobilienwebsite von HE Immologis"
              fill
              priority
              sizes="(min-width: 1024px) 48vw, 96vw"
              className="object-cover object-top"
            />
          </div>
        </div>

        <div className="absolute bottom-[3%] right-0 z-[3] w-[36%] min-w-[7.5rem] max-w-[12rem] origin-bottom-right rotate-[4deg] motion-safe:lg:rotate-[4deg] motion-safe:xl:rotate-[5deg] sm:right-[-1%] lg:bottom-[5%] lg:right-[2%] lg:w-[34%] lg:max-w-[12.5rem] xl:right-[-3%] xl:w-[39%] xl:max-w-[14rem]">
          <div className="rounded-[1.35rem] bg-[#1a1a1a] p-1 shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)] ring-1 ring-black/25">
            <div className="relative aspect-[390/844] overflow-hidden rounded-[1.15rem] bg-bg-muted">
              <Image
                src="/case-he-mobile.png"
                alt="Mobile Startseite von HE Immologis"
                fill
                priority
                sizes="140px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}