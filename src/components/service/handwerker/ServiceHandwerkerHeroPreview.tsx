import Image from "next/image";

function MockupCard({
  src,
  alt,
  roundedClass,
  shadowClass,
  rotationClass,
  positionClass,
  widthClass,
  zIndex,
}: {
  src: string;
  alt: string;
  roundedClass: string;
  shadowClass: string;
  rotationClass: string;
  positionClass: string;
  widthClass: string;
  zIndex: string;
}) {
  return (
    <div
      className={`absolute ${positionClass} ${widthClass} ${rotationClass} ${zIndex}`}
    >
      <div
        className={`relative aspect-[16/10] overflow-hidden ${roundedClass} ${shadowClass} ring-1 ring-black/12`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(min-width: 1024px) 42vw, 94vw"
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

export function ServiceHandwerkerHeroPreview() {
  return (
    <div
      className="relative mx-auto w-full max-w-2xl overflow-visible px-1 py-2 sm:px-2 lg:mx-0 lg:ml-2 lg:max-w-none lg:py-0 xl:ml-4"
      aria-label="Website-Vorschauen von Elektrotechnik Mager und Baudienstleistungen Hofmann"
    >
      <div className="relative min-h-[18.5rem] w-full overflow-visible sm:min-h-[21rem] lg:min-h-[30rem] xl:min-h-[32rem]">
        <MockupCard
          src="/portfolio/desktop/mager.webp"
          alt="Website von Elektrotechnik Mager GmbH"
          roundedClass="rounded-2xl lg:rounded-[18px]"
          shadowClass="shadow-[0_32px_64px_-18px_rgba(0,0,0,0.55),0_12px_28px_-12px_rgba(15,23,42,0.35)]"
          rotationClass="origin-center -rotate-[3.5deg] motion-safe:lg:-rotate-[4deg]"
          positionClass="left-[-2%] top-[4%] sm:left-0 lg:left-[-1%] lg:top-[2%]"
          widthClass="w-[92%] sm:w-[90%] lg:w-[94%] xl:w-[92%]"
          zIndex="z-[2]"
        />
        <MockupCard
          src="/portfolio/desktop/hofmann.webp"
          alt="Website von Baudienstleistungen Hofmann"
          roundedClass="rounded-[14px] lg:rounded-2xl"
          shadowClass="shadow-[0_26px_54px_-16px_rgba(0,0,0,0.48),0_8px_22px_-10px_rgba(15,23,42,0.3)]"
          rotationClass="origin-center rotate-[2.5deg] motion-safe:lg:rotate-[3.5deg]"
          positionClass="right-[-3%] bottom-[2%] sm:right-0 lg:right-[-2%] lg:bottom-[4%]"
          widthClass="w-[72%] sm:w-[70%] lg:w-[74%] xl:w-[72%]"
          zIndex="z-[1]"
        />
      </div>
    </div>
  );
}