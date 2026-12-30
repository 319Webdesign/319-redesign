"use client";

import { openCookieSettings } from "@/lib/consent";
import { Button } from "@/components/ui/Button";

export function LegalCookieSettingsButton() {
  return (
    <Button
      type="button"
      variant="secondary"
      size="md"
      onClick={() => openCookieSettings()}
    >
      Cookie-Einstellungen ändern
    </Button>
  );
}