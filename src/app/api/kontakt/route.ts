import {
  kontaktLeistungEmailLabel,
  resolveContactPaket,
} from "@/data/contact-packages";
import {
  contactQuelleLabel,
  isValidContactQuelle,
} from "@/data/contact-sources";
import {
  kontaktServiceLabel,
  kontaktTopics,
  isKontaktServiceId,
  type KontaktTopicId,
} from "@/data/kontakt";
import { isContactLeistung } from "@/lib/build-contact-url";
import { isMailConfigured, sendContactMail } from "@/lib/send-contact-mail";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;

type RateEntry = { count: number; resetAt: number };

const rateLimitStore = new Map<string, RateEntry>();

const TOPIC_IDS = new Set(kontaktTopics.map((t) => t.id));

type ContactPayload = {
  name: string;
  email: string;
  phone?: string;
  message: string;
  topic?: string;
  services?: string[];
  leistung?: string;
  paket?: string;
  quelle?: string;
  campaignDetail?: string;
  hasWebsite?: "ja" | "nein" | "";
  websiteUrl?: string;
  hp_field?: string;
};

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= RATE_LIMIT_MAX) {
    return true;
  }

  entry.count += 1;
  return false;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function sanitize(value: unknown, max = 2000): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function topicLabel(topicId: string): string {
  return kontaktTopics.find((t) => t.id === topicId)?.label ?? topicId;
}

function normalizeServices(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  const unique: string[] = [];
  for (const entry of raw) {
    if (typeof entry !== "string") continue;
    const id = entry.trim();
    if (!isKontaktServiceId(id)) continue;
    if (!unique.includes(id)) unique.push(id);
    if (unique.length >= 7) break;
  }
  return unique;
}

export async function POST(request: Request) {
  const ip = getClientIp(request);

  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut.",
      },
      { status: 429 },
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Ungültige Anfrage." },
      { status: 400 },
    );
  }

  if (sanitize(body.hp_field, 200)) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  const name = sanitize(body.name, 120);
  const email = sanitize(body.email, 180).toLowerCase();
  const phone = sanitize(body.phone, 60);
  const message = sanitize(body.message, 5000);
  const topic = sanitize(body.topic, 60);
  const campaignDetail = sanitize(body.campaignDetail, 120);
  const services = normalizeServices(body.services);
  const leistungRaw = sanitize(body.leistung, 40);
  const paketRaw = sanitize(body.paket, 60);
  const quelleRaw = sanitize(body.quelle, 80);
  const leistung = isContactLeistung(leistungRaw) ? leistungRaw : undefined;
  const quelle = isValidContactQuelle(quelleRaw) ? quelleRaw : undefined;
  const resolvedPaket =
    leistung && paketRaw
      ? resolveContactPaket(leistung, paketRaw)
      : null;

  const hasWebsite =
    body.hasWebsite === "ja" || body.hasWebsite === "nein"
      ? body.hasWebsite
      : "";
  const websiteUrl = sanitize(body.websiteUrl, 300);

  const fieldErrors: Record<string, string> = {};

  if (!name || name.length < 2) {
    fieldErrors.name = "Bitte geben Sie Ihren Namen an.";
  }
  if (!email || !isValidEmail(email)) {
    fieldErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse an.";
  }
  if (phone && phone.length < 6) {
    fieldErrors.phone = "Bitte geben Sie eine gültige Telefonnummer an.";
  }
  if (!message || message.length < 10) {
    fieldErrors.message =
      "Bitte beschreiben Sie Ihr Vorhaben mit mindestens ein paar Worten.";
  }
  if (topic && !TOPIC_IDS.has(topic as KontaktTopicId)) {
    fieldErrors.topic = "Bitte wählen Sie ein gültiges Thema.";
  }
  if (paketRaw && !resolvedPaket) {
    fieldErrors.paket = "Bitte wählen Sie ein gültiges Paket.";
  }
  if (websiteUrl) {
    try {
      const normalized = websiteUrl.startsWith("http")
        ? websiteUrl
        : `https://${websiteUrl}`;
      new URL(normalized);
    } catch {
      fieldErrors.websiteUrl =
        "Bitte geben Sie eine gültige Website-Adresse an.";
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { ok: false, error: "Bitte prüfen Sie Ihre Angaben.", fieldErrors },
      { status: 400 },
    );
  }

  if (!isMailConfigured()) {
    console.error("[kontakt] SMTP oder Resend ist nicht konfiguriert.");
    return NextResponse.json(
      {
        ok: false,
        error:
          "Das Formular ist momentan nicht erreichbar. Bitte schreiben Sie mir direkt eine E-Mail oder rufen Sie an.",
      },
      { status: 503 },
    );
  }

  const servicesLine =
    services.length > 0
      ? services.map((id) => kontaktServiceLabel(id)).join(", ")
      : "Nicht angegeben";

  const topicLine = topic ? topicLabel(topic) : null;
  const campaignLine = campaignDetail || null;

  const leistungLine = leistung ? kontaktLeistungEmailLabel[leistung] : "–";
  const paketLine = resolvedPaket?.name ?? "–";
  const paketPriceLine = resolvedPaket?.priceLine ?? "–";
  const herkunftLine = quelle ? contactQuelleLabel(quelle) : "–";

  const websiteLine = websiteUrl
    ? websiteUrl
    : hasWebsite === "ja"
      ? "Ja (keine URL angegeben)"
      : hasWebsite === "nein"
        ? "Nein"
        : "–";

  const mailSubjectPaket = resolvedPaket?.name ?? "Projektanfrage";

  const textBody = [
    `Neue Projektanfrage – ${mailSubjectPaket}`,
    ``,
    `KONTAKTDATEN`,
    ``,
    `Name: ${name}`,
    `E-Mail: ${email}`,
    `Telefon: ${phone || "–"}`,
    `Bestehende Website: ${websiteLine}`,
    ``,
    `PROJEKTINTERESSE`,
    ``,
    `Leistung: ${leistungLine}`,
    `Paket: ${paketLine}`,
    `Einstiegspreis: ${paketPriceLine}`,
    `Ausgewählte Leistungen (Formular): ${servicesLine}`,
    ...(campaignLine ? [`Kampagnen-Hinweis: ${campaignLine}`] : []),
  ...(topicLine ? [`Thema (Legacy): ${topicLine}`] : []),
    `Herkunft: ${herkunftLine}`,
    ``,
    `NACHRICHT`,
    ``,
    message,
  ].join("\n");

  const htmlBody = `
    <h2>Neue Projektanfrage – ${escapeHtml(mailSubjectPaket)}</h2>
    <h3>KONTAKTDATEN</h3>
    <p>
      <strong>Name:</strong> ${escapeHtml(name)}<br/>
      <strong>E-Mail:</strong> ${escapeHtml(email)}<br/>
      <strong>Telefon:</strong> ${escapeHtml(phone || "–")}<br/>
      <strong>Bestehende Website:</strong> ${escapeHtml(websiteLine)}
    </p>
    <h3>PROJEKTINTERESSE</h3>
    <p>
      <strong>Leistung:</strong> ${escapeHtml(leistungLine)}<br/>
      <strong>Paket:</strong> ${escapeHtml(paketLine)}<br/>
      <strong>Einstiegspreis:</strong> ${escapeHtml(paketPriceLine)}<br/>
      <strong>Ausgewählte Leistungen (Formular):</strong> ${escapeHtml(servicesLine)}<br/>
      <strong>Herkunft:</strong> ${escapeHtml(herkunftLine)}
      ${
        campaignLine
          ? `<br/><strong>Kampagnen-Hinweis:</strong> ${escapeHtml(campaignLine)}`
          : ""
      }${
        topicLine
          ? `<br/><strong>Thema (Legacy):</strong> ${escapeHtml(topicLine)}`
          : ""
      }
    </p>
    <h3>NACHRICHT</h3>
    <p>${escapeHtml(message).replaceAll("\n", "<br/>")}</p>
  `;

  try {
    await sendContactMail({
      name,
      email,
      subject: `Projektanfrage – ${mailSubjectPaket} (${name})`,
      text: textBody,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true });
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unbekannter Fehler";
    console.error("[kontakt] Versandfehler:", errorMessage);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder schreiben Sie mir direkt.",
      },
      { status: 502 },
    );
  }
}