import type { ComponentType } from "react";
import type { ServiceSlug } from "@/data/services";
import { GoogleProfilSections } from "./GoogleProfilSections";
import { ImmobilienSections } from "./ImmobilienSections";
import { RelaunchSections } from "./RelaunchSections";

/** Zusätzliche Sektionen je Leistungsseite, gerendert vor Referenzen und Ablauf. */
export const serviceSections: Partial<Record<ServiceSlug, ComponentType>> = {
  "website-relaunch": RelaunchSections,
  "google-unternehmensprofil": GoogleProfilSections,
  "immobilienmakler-webdesign": ImmobilienSections,
};
