import { Button } from "@/components/ui/Button";
import {
  inquiryCtaLabel,
  mailtoHref,
  type OfferInquiry,
  whatsappCtaLabel,
  whatsappInquiryHref,
} from "@/data/offers";
import { siteConfig } from "@/data/site";
import { cn } from "@/lib/cn";
import { Mail, MessageCircle } from "lucide-react";

export function InquiryActions({
  inquiry,
  tone = "light",
  size = "lg",
  className,
  emailLabel = inquiryCtaLabel,
  showWhatsApp = true,
}: {
  inquiry: OfferInquiry;
  tone?: "light" | "dark";
  size?: "md" | "lg";
  className?: string;
  emailLabel?: string;
  showWhatsApp?: boolean;
}) {
  const emailHref = mailtoHref(inquiry);
  const whatsappHref = whatsappInquiryHref(
    inquiry.whatsappText,
    siteConfig.whatsappHref,
  );

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center",
        className,
      )}
    >
      <Button
        href={emailHref}
        variant="primary"
        size={size}
        icon={<Mail className={size === "md" ? "size-4" : "size-5"} aria-hidden />}
        className="w-full sm:w-auto"
      >
        {emailLabel}
      </Button>
      {showWhatsApp ? (
        <Button
          href={whatsappHref}
          variant="ghost"
          size={size}
          icon={
            <MessageCircle
              className={size === "md" ? "size-4" : "size-5"}
              aria-hidden
            />
          }
          className={cn(
            "w-full font-semibold sm:w-auto",
            tone === "dark"
              ? "!bg-[#25D366] !text-white hover:!bg-[#20BD5A] hover:!text-white"
              : "!bg-[#25D366] !text-white hover:!bg-[#20BD5A] hover:!text-white",
          )}
        >
          {whatsappCtaLabel}
        </Button>
      ) : null}
    </div>
  );
}
