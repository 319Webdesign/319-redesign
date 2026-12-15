import {
  ServiceRoutePage,
  serviceMetadata,
} from "@/components/services/ServiceRoutePage";
import type { Metadata } from "next";

export const metadata: Metadata = serviceMetadata("immobilienmakler-webdesign");

export default function ImmobilienmaklerWebdesignPage() {
  return <ServiceRoutePage slug="immobilienmakler-webdesign" />;
}
