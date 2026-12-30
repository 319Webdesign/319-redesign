"use client";

import { ContactPackageHint } from "@/components/kontakt/ContactPackageHint";
import { ContactServiceChips } from "@/components/kontakt/ContactServiceChips";
import { Button } from "@/components/ui/Button";
import {
  isPaketCompatibleWithServices,
  type ResolvedContactPaket,
} from "@/data/contact-packages";
import {
  kontaktFormContent,
  type KontaktServiceId,
} from "@/data/kontakt";
import type { ContactLeistung } from "@/lib/build-contact-url";
import { trackRequestQuote } from "@/lib/analytics";
import { cn } from "@/lib/cn";
import { ArrowRight, CircleCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "message" | "websiteUrl", string>
>;

const formCardClass =
  "relative isolate rounded-[24px] border border-black/[0.06] bg-[#FFFFFF] px-5 py-6 shadow-[0_20px_50px_-22px_rgba(15,23,42,0.38)] sm:px-6 sm:py-7 lg:px-7";

const inputClass =
  "h-12 w-full rounded-lg border border-[#D8DEE8] bg-[#F7F8FA] px-4 text-base text-brand-dark outline-none transition-motion placeholder:text-ink-subtle focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 focus-visible:outline-none";

const textareaClass =
  "min-h-[112px] w-full rounded-lg border border-[#D8DEE8] bg-[#F7F8FA] px-4 py-3 text-base text-brand-dark outline-none transition-motion placeholder:text-ink-subtle focus:border-brand focus:bg-white focus:ring-2 focus:ring-brand/20 focus-visible:outline-none";

const labelClass = "mb-1.5 block text-sm font-medium text-brand-dark";

const defaultMessagePlaceholder =
  "Was möchten Sie umsetzen oder verbessern?\nEin paar Stichpunkte reichen.";

export type ContactFormProps = {
  initialServices?: KontaktServiceId[];
  campaignDetail?: string;
  messagePlaceholder?: string;
  initialPaket?: ResolvedContactPaket | null;
  quelle?: string;
  leistungParam?: ContactLeistung;
};

export function ContactForm({
  initialServices = [],
  campaignDetail,
  messagePlaceholder = defaultMessagePlaceholder,
  initialPaket = null,
  quelle,
  leistungParam,
}: ContactFormProps) {
  const formId = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [services, setServices] = useState<KontaktServiceId[]>(initialServices);
  const [selectedPaket, setSelectedPaket] = useState<ResolvedContactPaket | null>(
    initialPaket,
  );
  const [honeypot, setHoneypot] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const leadTrackedRef = useRef(false);

  useEffect(() => {
    if (initialServices.length > 0) {
      setServices(initialServices);
    }
  }, [initialServices]);

  useEffect(() => {
    setSelectedPaket(initialPaket);
  }, [initialPaket]);

  function handleServicesChange(next: KontaktServiceId[]) {
    setServices(next);
    if (selectedPaket && !isPaketCompatibleWithServices(selectedPaket, next)) {
      setSelectedPaket(null);
    }
  }

  function validateClient(): FieldErrors {
    const errors: FieldErrors = {};
    if (name.trim().length < 2) {
      errors.name = "Bitte geben Sie Ihren Namen an.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
    }
    if (phone.trim() && phone.trim().length < 6) {
      errors.phone = "Bitte geben Sie eine gültige Telefonnummer an.";
    }
    if (message.trim().length < 10) {
      errors.message =
        "Bitte beschreiben Sie Ihr Vorhaben mit mindestens ein paar Worten.";
    }
    if (websiteUrl.trim()) {
      try {
        const normalized = websiteUrl.trim().startsWith("http")
          ? websiteUrl.trim()
          : `https://${websiteUrl.trim()}`;
        new URL(normalized);
      } catch {
        errors.websiteUrl = "Bitte geben Sie eine gültige Website-Adresse an.";
      }
    }
    return errors;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;

    setFormError(null);

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      return;
    }

    setPending(true);
    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          message: message.trim(),
          websiteUrl: websiteUrl.trim(),
          services,
          paket: selectedPaket?.id,
          leistung: leistungParam,
          quelle: quelle?.trim() || undefined,
          campaignDetail: campaignDetail?.trim() || undefined,
          hp_field: honeypot,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        ignored?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setFormError(
          data.error ||
            "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut.",
        );
        return;
      }

      if (!data.ignored && !leadTrackedRef.current) {
        leadTrackedRef.current = true;
        trackRequestQuote({
          form_name: "contact_form",
          lead_type: "quote",
        });
      }

      setSuccess(true);
    } catch {
      setFormError(
        "Die Anfrage konnte nicht gesendet werden. Bitte prüfen Sie Ihre Verbindung oder schreiben Sie mir direkt.",
      );
    } finally {
      setPending(false);
    }
  }

  if (success) {
    return (
      <div className={formCardClass} role="status" aria-live="polite">
        <CircleCheck
          className="size-11 text-emerald-600"
          strokeWidth={1.75}
          aria-hidden
        />
        <h3 className="mt-4 font-display text-2xl font-medium tracking-tight text-brand-dark">
          {kontaktFormContent.successTitle}
        </h3>
        <p className="mt-2 max-w-xl text-base leading-relaxed text-ink-muted">
          {kontaktFormContent.successText}
        </p>
        <div className="mt-6">
          <Link
            href={kontaktFormContent.successLink.href}
            className="text-sm font-semibold text-brand underline decoration-brand/30 underline-offset-4 transition-colors hover:text-brand-dark"
          >
            {kontaktFormContent.successLink.label}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      id={`${formId}-form`}
      onSubmit={onSubmit}
      noValidate
      className={formCardClass}
    >
      <header>
        <h2 className="font-display text-xl font-semibold tracking-tight text-brand-dark sm:text-[1.375rem]">
          {kontaktFormContent.headline}
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-ink-muted sm:text-[0.9375rem]">
          {kontaktFormContent.lead}
        </p>
      </header>

      <div
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden"
        aria-hidden
      >
        <label htmlFor={`${formId}-hp`}>Website</label>
        <input
          id={`${formId}-hp`}
          name="hp_field"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className="mt-5 space-y-4">
        <ContactServiceChips
          idPrefix={formId}
          selected={services}
          onChange={handleServicesChange}
        />

        {selectedPaket ? (
          <ContactPackageHint
            paket={selectedPaket}
            onRemove={() => setSelectedPaket(null)}
          />
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-name`} className={labelClass}>
              Name <span className="text-cta">*</span>
            </label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={
                fieldErrors.name ? `${formId}-name-error` : undefined
              }
              className={cn(inputClass, fieldErrors.name && "border-red-500")}
            />
            {fieldErrors.name ? (
              <p
                id={`${formId}-name-error`}
                className="mt-1.5 text-sm text-red-600"
                role="alert"
              >
                {fieldErrors.name}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${formId}-email`} className={labelClass}>
              E-Mail-Adresse <span className="text-cta">*</span>
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={
                fieldErrors.email ? `${formId}-email-error` : undefined
              }
              className={cn(inputClass, fieldErrors.email && "border-red-500")}
            />
            {fieldErrors.email ? (
              <p
                id={`${formId}-email-error`}
                className="mt-1.5 text-sm text-red-600"
                role="alert"
              >
                {fieldErrors.email}
              </p>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label htmlFor={`${formId}-phone`} className={labelClass}>
              Telefonnummer{" "}
              <span className="font-normal text-ink-subtle">(optional)</span>
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={
                fieldErrors.phone ? `${formId}-phone-error` : undefined
              }
              className={cn(inputClass, fieldErrors.phone && "border-red-500")}
            />
            {fieldErrors.phone ? (
              <p
                id={`${formId}-phone-error`}
                className="mt-1.5 text-sm text-red-600"
                role="alert"
              >
                {fieldErrors.phone}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor={`${formId}-website`} className={labelClass}>
              Website{" "}
              <span className="font-normal text-ink-subtle">(optional)</span>
            </label>
            <input
              id={`${formId}-website`}
              name="websiteUrl"
              type="url"
              inputMode="url"
              autoComplete="url"
              placeholder="www.beispiel.de"
              value={websiteUrl}
              onChange={(e) => setWebsiteUrl(e.target.value)}
              aria-invalid={Boolean(fieldErrors.websiteUrl)}
              aria-describedby={
                fieldErrors.websiteUrl ? `${formId}-website-error` : undefined
              }
              className={cn(
                inputClass,
                fieldErrors.websiteUrl && "border-red-500",
              )}
            />
            {fieldErrors.websiteUrl ? (
              <p
                id={`${formId}-website-error`}
                className="mt-1.5 text-sm text-red-600"
                role="alert"
              >
                {fieldErrors.websiteUrl}
              </p>
            ) : null}
          </div>
        </div>

        <div>
          <label htmlFor={`${formId}-message`} className={labelClass}>
            Ihre Nachricht <span className="text-cta">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={3}
            required
            placeholder={messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={
              fieldErrors.message ? `${formId}-message-error` : undefined
            }
            className={cn(
              textareaClass,
              fieldErrors.message && "border-red-500",
            )}
          />
          {fieldErrors.message ? (
            <p
              id={`${formId}-message-error`}
              className="mt-1.5 text-sm text-red-600"
              role="alert"
            >
              {fieldErrors.message}
            </p>
          ) : null}
        </div>
      </div>

      {formError ? (
        <p className="mt-3 text-sm text-red-600" role="alert">
          {formError}
        </p>
      ) : null}

      <div className="mt-5">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={pending}
          className="hero-home-cta w-full max-w-none justify-center rounded-full"
        >
          <span className="inline-flex items-center gap-2">
            {pending ? "Wird gesendet…" : kontaktFormContent.submitLabel}
            {!pending ? (
              <ArrowRight className="size-4" aria-hidden />
            ) : null}
          </span>
        </Button>
        <p className="mt-3 text-center text-xs leading-relaxed text-ink-subtle sm:text-sm">
          Mit dem Absenden nehmen Sie die{" "}
          <Link
            href={kontaktFormContent.privacyHref}
            className="font-medium text-brand underline-offset-2 hover:underline"
          >
            Datenschutzerklärung
          </Link>{" "}
          zur Kenntnis. {kontaktFormContent.submitNote}
        </p>
      </div>
    </form>
  );
}