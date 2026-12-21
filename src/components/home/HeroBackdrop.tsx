import Image from "next/image";

export function HeroBackdrop() {
  return (
    <>
      <Image
        src="/hero.png"
        alt=""
        fill
        preload
        sizes="100vw"
        quality={75}
        className="object-cover object-[68%_85%]"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,_rgba(18,58,107,0.94)_0%,_rgba(27,79,140,0.82)_38%,_rgba(27,79,140,0.4)_68%,_rgba(15,30,55,0.25)_100%)]"
        aria-hidden
      />
    </>
  );
}
