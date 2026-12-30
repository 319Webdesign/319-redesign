import { siteConfig } from "@/data/site";

export const legalContact = {
  company: "319Webdesign",
  /** Geschäftsbezeichnung / Markenname */
  tradeName: "319Webdesign",
  legalForm: "Einzelunternehmen",
  owner: "Maik Schmidt",
  profession: "Webdesigner",
  street: siteConfig.address.street,
  zipCity: `${siteConfig.address.zip} ${siteConfig.address.city}`,
  country: siteConfig.address.country,
  email: siteConfig.email,
  phoneDisplay: siteConfig.phone,
  phoneHref: siteConfig.phoneHref,
} as const;

export type LegalMeta = {
  title: { absolute: string };
  description: string;
  ogTitle: string;
  ogDescription: string;
  canonical: string;
};

export type LegalRow = {
  label: string;
  value?: string;
  lines?: readonly string[];
  href?: string;
};

export type LegalBlock =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "card"; rows: readonly LegalRow[] }
  | { type: "link"; href: string; label: string; external?: boolean };

export type LegalSection = {
  id?: string;
  title: string;
  blocks: readonly LegalBlock[];
};

export type LegalImpressumGrid = {
  companyTitle: string;
  companyRows: readonly LegalRow[];
  contactTitle: string;
  contactRows: readonly LegalRow[];
};

export type LegalPageContent = {
  eyebrow: string;
  title: string;
  lead: string;
  /** Zusätzlicher Einleitungstext unterhalb des Datenschutz-Hero (TOC-Bereich). */
  datenschutzIntro?: string;
  breadcrumbLabel: string;
  path: string;
  impressumGrid?: LegalImpressumGrid;
  sections: readonly LegalSection[];
};

export const impressumMeta: LegalMeta = {
  title: {
    absolute: "Impressum – Rechtliche Angaben | 319Webdesign",
  },
  description:
    "Impressum 319Webdesign (Maik Schmidt), Weserstrasse 4, 65468 Trebur – Angaben gemäß § 5 DDG.",
  ogTitle: "Impressum – Rechtliche Angaben | 319Webdesign",
  ogDescription:
    "Impressum 319Webdesign (Maik Schmidt), Weserstrasse 4, 65468 Trebur – Angaben gemäß § 5 DDG.",
  canonical: "/impressum",
};

export const datenschutzMeta: LegalMeta = {
  title: {
    absolute: "Datenschutz – DSGVO-konform | 319Webdesign",
  },
  description:
    "Datenschutzerklärung von 319Webdesign: Informationen zu DSGVO, Cookies, Server-Logs und Kontaktformular.",
  ogTitle: "Datenschutz – DSGVO-konform | 319Webdesign",
  ogDescription:
    "Datenschutzerklärung von 319Webdesign: Informationen zu DSGVO, Cookies, Server-Logs und Kontaktformular.",
  canonical: "/datenschutz",
};

const impressumCompanyRows: LegalRow[] = [
  { label: "Name", value: legalContact.owner },
  {
    label: "Geschäftsbezeichnung",
    value: legalContact.tradeName,
  },
  { label: "Unternehmensform", value: legalContact.legalForm },
  { label: "Berufsbezeichnung", value: legalContact.profession },
  {
    label: "Anschrift",
    lines: [legalContact.street, legalContact.zipCity, legalContact.country],
  },
];

const impressumContactRows: LegalRow[] = [
  {
    label: "E-Mail",
    value: legalContact.email,
    href: `mailto:${legalContact.email}`,
  },
  {
    label: "Telefon",
    value: legalContact.phoneDisplay,
    href: legalContact.phoneHref,
  },
];

export const impressumContent: LegalPageContent = {
  eyebrow: "Rechtliches",
  title: "Impressum",
  lead: "Angaben zum Anbieter und rechtliche Informationen zu 319Webdesign.",
  breadcrumbLabel: "Impressum",
  path: "/impressum",
  impressumGrid: {
    companyTitle: "Unternehmensangaben",
    companyRows: impressumCompanyRows,
    contactTitle: "Kontaktinformationen",
    contactRows: impressumContactRows,
  },
  sections: [
    {
      id: "haftung-inhalte",
      title: "Haftung für Inhalte",
      blocks: [
        {
          type: "p",
          text: "Als Diensteanbieter sind wir gemäß § 7 Abs.1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.",
        },
        {
          type: "p",
          text: "Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist jedoch erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden von entsprechenden Rechtsverletzungen werden wir diese Inhalte umgehend entfernen.",
        },
      ],
    },
    {
      id: "haftung-links",
      title: "Haftung für Links",
      blocks: [
        {
          type: "p",
          text: "Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft. Rechtswidrige Inhalte waren zum Zeitpunkt der Verlinkung nicht erkennbar.",
        },
        {
          type: "p",
          text: "Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist jedoch ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links umgehend entfernen.",
        },
      ],
    },
    {
      id: "urheberrecht",
      title: "Urheberrecht",
      blocks: [
        {
          type: "p",
          text: "Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet.",
        },
        {
          type: "p",
          text: "Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte umgehend entfernen.",
        },
      ],
    },
    {
      id: "verbraucherschlichtung",
      title: "Verbraucherschlichtung",
      blocks: [
        {
          type: "p",
          text: "Wir sind weder verpflichtet noch bereit, an einem Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.",
        },
      ],
    },
  ],
};

export const datenschutzContent: LegalPageContent = {
  eyebrow: "Rechtliches",
  title: "Datenschutzerklärung",
  lead: "Informationen zur Verarbeitung Ihrer personenbezogenen Daten beim Besuch dieser Website.",
  datenschutzIntro:
    "Die folgenden Hinweise beschreiben, welche personenbezogenen Daten beim Besuch dieser Website verarbeitet werden und zu welchem Zweck. Sofern Sie uns kontaktieren, verarbeiten wir die von Ihnen mitgeteilten Angaben zur Bearbeitung Ihrer Anfrage.",
  breadcrumbLabel: "Datenschutz",
  path: "/datenschutz",
  sections: [
    {
      id: "datenschutz-auf-einen-blick",
      title: "1. Datenschutz auf einen Blick",
      blocks: [
        { type: "h3", text: "Allgemeine Hinweise" },
        {
          type: "p",
          text: "Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.",
        },
      ],
    },
    {
      id: "verantwortliche-stelle",
      title: "2. Verantwortliche Stelle",
      blocks: [
        {
          type: "p",
          text: "Die verantwortliche Stelle für die Datenverarbeitung auf dieser Website ist:",
        },
        {
          type: "card",
          rows: [
            {
              label: "Unternehmen",
              lines: [legalContact.tradeName, legalContact.legalForm],
            },
            {
              label: "Name des Inhabers",
              value: legalContact.owner,
            },
            {
              label: "Anschrift",
              lines: [
                legalContact.street,
                legalContact.zipCity,
                legalContact.country,
              ],
            },
            {
              label: "E-Mail",
              value: legalContact.email,
              href: `mailto:${legalContact.email}`,
            },
            {
              label: "Telefon",
              value: legalContact.phoneDisplay,
              href: legalContact.phoneHref,
            },
          ],
        },
        {
          type: "p",
          text: "Verantwortliche Stelle ist die natürliche oder juristische Person, die allein oder gemeinsam mit anderen über die Zwecke und Mittel der Verarbeitung von personenbezogenen Daten entscheidet.",
        },
      ],
    },
    {
      id: "hosting",
      title: "3. Hosting",
      blocks: [
        {
          type: "p",
          text: "Diese Website wird bei Vercel Inc. gehostet. Beim Aufruf werden technisch erforderliche Daten verarbeitet, damit die Seite ausgeliefert werden kann. Dazu können Server-Log-Dateien gehören, die Ihr Browser bzw. Ihr Endgerät automatisch übermittelt. Welche Daten der Hoster genau speichert und wie lange, ergibt sich aus den Vereinbarungen mit dem Hoster und dessen Datenschutzinformationen.",
        },
        { type: "h3", text: "Server-Log-Dateien" },
        {
          type: "p",
          text: "Der Provider erhebt und speichert automatisch Informationen in Server-Log-Dateien. Dies können insbesondere sein:",
        },
        {
          type: "ul",
          items: [
            "Browsertyp und Browserversion",
            "verwendetes Betriebssystem",
            "Referrer-URL",
            "Hostname des zugreifenden Rechners",
            "Uhrzeit der Serveranfrage",
            "IP-Adresse",
          ],
        },
        {
          type: "p",
          text: "Eine Zusammenführung dieser Daten mit anderen Datenquellen erfolgt durch uns nicht. Die Verarbeitung dient der technischen Bereitstellung und Sicherheit der Website.",
        },
      ],
    },
    {
      id: "cookies-einwilligung",
      title: "4. Cookies, Local Storage und Einwilligung",
      blocks: [
        {
          type: "p",
          text: "Diese Website verwendet technisch notwendige Mechanismen für den Betrieb (z. B. Auslieferung der Seite). Optional können Sie zusätzlich Statistik- und Marketing-Dienste zulassen.",
        },
        {
          type: "p",
          text: "Ihre Auswahl speichern wir im Local Storage Ihres Browsers unter dem Schlüssel „319-consent“ (Kategorien Statistik und Marketing). Notwendige Funktionen bleiben auch ohne Zustimmung nutzbar.",
        },
        {
          type: "p",
          text: "Sie können Ihre Entscheidung jederzeit über „Cookie-Einstellungen“ im Footer oder auf dieser Seite ändern oder widerrufen. Vor einer Einwilligung für Google-Dienste setzen wir den Google Consent Mode v2 auf „denied“ (analytics_storage, ad_storage, ad_user_data, ad_personalization).",
        },
        { type: "h3", text: "Google Analytics 4 (Statistik)" },
        {
          type: "p",
          text: "Mit Ihrer Zustimmung zur Kategorie „Statistik“ nutzen wir Google Analytics 4 (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland; Mutterkonzern: Google LLC, USA). Das Google-Tag wird erst nach Ihrer Einwilligung geladen. Wir erfassen dann u. a. Seitenaufrufe sowie Klicks auf Telefon-, E-Mail- und WhatsApp-Links. IP-Adressen werden in der Konfiguration anonymisiert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO.",
        },
        { type: "h3", text: "Google Ads (Marketing)" },
        {
          type: "p",
          text: "Mit Ihrer Zustimmung zur Kategorie „Marketing“ messen wir erfolgreiche Projektanfragen (Events „request_quote“ und „conversion_event_request_quote“) für Google Ads. Ein bloßer Besuch der Kontaktseite oder das Ausfüllen des Formulars ohne erfolgreichen Versand gilt nicht als Conversion. Rechtsgrundlage ist Art. 6 Abs. 1 lit. a DSGVO.",
        },
      ],
    },
    {
      id: "google-bewertungen",
      title: "5. Google-Unternehmensprofil und Bewertungen",
      blocks: [
        {
          type: "p",
          text: "Auf dieser Website können Kundenbewertungen aus meinem Google-Unternehmensprofil angezeigt werden. Dazu ruft unser Server die Bewertungsdaten über die Google Places API ab. Verarbeitet werden serverseitig u. a. Bewertungstexte, Sternebewertungen, Autorennamen und Zeitangaben. Diese Inhalte werden auf der Website ausgegeben.",
        },
        {
          type: "p",
          text: "Profilbilder der Rezensenten werden, sofern von Google bereitgestellt, in Ihrem Browser direkt von Servern von Google (googleusercontent.com) geladen. Dabei kann Google technische Daten (z. B. IP-Adresse, Browserinformationen) erhalten, weil Ihr Gerät eine Verbindung zu Google aufbaut. Die Darstellung dient der authentischen Wiedergabe öffentlicher Bewertungen.",
        },
        {
          type: "p",
          text: "Sofern Bewertungstexte zur Anzeige ins Deutsche übersetzt werden, erfolgt dies serverseitig über die Google Cloud Translation API.",
        },
      ],
    },
    {
      id: "kontaktformular",
      title: "6. Kontaktformular und E-Mail",
      blocks: [
        {
          type: "p",
          text: "Wenn Sie das Kontaktformular nutzen, verarbeiten wir die von Ihnen eingegebenen Daten zur Bearbeitung Ihrer Anfrage. Dazu gehören insbesondere Name, E-Mail-Adresse, optional Telefonnummer und Nachricht, Angaben zu einer bestehenden Website sowie die im Formular gewählten Leistungen. Zusätzlich können interne Herkunftsinformationen (z. B. von welcher Seite Sie kamen) und ein Hinweis zu Leistung oder Paket in der Benachrichtigungs-E-Mail enthalten sein.",
        },
        {
          type: "p",
          text: "Die Übermittlung erfolgt verschlüsselt über HTTPS an unseren Server. Von dort werden die Daten per E-Mail an uns übermittelt und in unserem E-Mail-Postfach bearbeitet. Für das Kontaktformular betreiben wir keine separate Datenbank auf dieser Website.",
        },
        {
          type: "p",
          text: "Zum Schutz vor Missbrauch verwenden wir ein unsichtbares Honeypot-Feld sowie eine kurzfristige Begrenzung der Anzahl von Anfragen pro IP-Adresse im Arbeitsspeicher des Servers. Die IP-Adresse wird dabei nicht in den E-Mail-Inhalt aufgenommen.",
        },
        {
          type: "p",
          text: "Der Versand erfolgt über einen von uns konfigurierten E-Mail-Dienst (SMTP oder Resend). Anbieter und Verarbeitungsdetails ergeben sich aus dem jeweils eingesetzten Versandweg.",
        },
        {
          type: "p",
          text: "Sofern Sie uns Links mit Werbe-Parametern in der Adresszeile (z. B. utm_-Parameter oder gclid) folgen, können diese in der URL sichtbar sein. Sie werden derzeit nicht automatisch an das Kontaktformular übermittelt.",
        },
      ],
    },
    {
      id: "externe-links",
      title: "7. Externe Links (WhatsApp und soziale Netzwerke)",
      blocks: [
        {
          type: "p",
          text: "Auf der Website finden sich Links zu WhatsApp, Instagram und Facebook. Beim Anklicken verlassen Sie unsere Website. Für die Datenverarbeitung auf den Seiten der Anbieter gelten deren Datenschutzhinweise.",
        },
      ],
    },
    {
      id: "ihre-rechte",
      title: "8. Ihre Rechte",
      blocks: [
        { type: "p", text: "Sie haben jederzeit das Recht:" },
        {
          type: "ul",
          items: [
            "Auskunft über Ihre bei uns gespeicherten personenbezogenen Daten zu erhalten (Art. 15 DSGVO)",
            "Berichtigung unrichtiger Daten zu verlangen (Art. 16 DSGVO)",
            "Löschung Ihrer bei uns gespeicherten Daten zu verlangen (Art. 17 DSGVO)",
            "Einschränkung der Datenverarbeitung zu verlangen, soweit wir Ihre Daten aufgrund gesetzlicher Pflichten noch nicht löschen dürfen (Art. 18 DSGVO)",
            "Widerspruch gegen die Verarbeitung Ihrer Daten bei uns zu erheben (Art. 21 DSGVO)",
            "Datenübertragbarkeit, sofern Sie in die Datenverarbeitung eingewilligt haben oder einen Vertrag mit uns abgeschlossen haben (Art. 20 DSGVO)",
          ],
        },
        {
          type: "p",
          text: "Sofern Sie uns eine Einwilligung erteilt haben, können Sie diese jederzeit mit Wirkung für die Zukunft widerrufen.",
        },
        {
          type: "p",
          text: "Sie können sich jederzeit mit einer Beschwerde an eine Aufsichtsbehörde wenden, z. B. an die zuständige Aufsichtsbehörde des Bundeslands Ihres Wohnsitzes oder an die für uns als verantwortliche Stelle zuständige Behörde.",
        },
      ],
    },
    {
      id: "stand",
      title: "9. Stand dieser Datenschutzerklärung",
      blocks: [
        {
          type: "p",
          text: "Wir behalten uns vor, diese Datenschutzerklärung anzupassen, damit sie stets den aktuellen rechtlichen Anforderungen entspricht oder um Änderungen unserer Leistungen in der Datenschutzerklärung umzusetzen. Für Ihren erneuten Besuch gilt dann die neue Datenschutzerklärung.",
        },
        {
          type: "p",
          text: "Stand: Dezember 2026",
        },
      ],
    },
  ],
};