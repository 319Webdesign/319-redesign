import { cn } from "@/lib/cn";
import Image from "next/image";

type HeroBackdropProps = {
  imageClassName?: string;
  overlayClassName?: string;
};

export function HeroBackdrop({
  imageClassName = "object-cover object-[68%_85%]",
  overlayClassName = "bg-[linear-gradient(105deg,rgba(18,58,107,0.94)_0%,rgba(27,79,140,0.82)_38%,rgba(27,79,140,0.4)_68%,rgba(15,30,55,0.25)_100%)]",
}: HeroBackdropProps = {}) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <Image
        src="/hero.png"
        alt=""
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        quality={75}
        className={imageClassName}
      />
      <div className={cn("absolute inset-0", overlayClassName)} />
    </div>
  );
}
