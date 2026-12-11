/** Single source for business details shown on the site and in structured data. */

export const SITE_URL = "https://vrundavanhomedecor.in";
export const BUSINESS_NAME = "Vrundavan Home Decor";

/** Keep on one domain with SITE_URL once the .in mailbox is confirmed to receive mail. */
export const EMAIL = "hello@vrundavanhomedecor.com";

export const PHONES = [
  { display: "+91 95587 25537", e164: "+919558725537", whatsapp: true },
  { display: "+91 93757 01397", e164: "+919375701397", whatsapp: false },
] as const;

export const WHATSAPP_NUMBER = PHONES[0].e164.slice(1);

export const ADDRESS = {
  street: "Arodrape House, Commerce Six Rd, Swastik Society, Navrangpura",
  locality: "Ahmedabad",
  region: "Gujarat",
  postalCode: "380009",
  country: "IN",
} as const;

export const ADDRESS_LINES =
  "Arodrape House, Commerce Six Rd, Swastik Society,\nNavrangpura, Ahmedabad, Gujarat 380009";

export const MAP_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.5884090852624!2d72.55908797600836!3d23.03887991571814!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e8545bbd1d50b%3A0x29075162fcf98291!2sVrundavan%20Home%20Decor!5e0!3m2!1sen!2sin!4v1788325970875!5m2!1sen!2sin";

export const MAP_LINK_URL =
  "https://www.google.com/maps/search/?api=1&query=Vrundavan+Home+Decor+Navrangpura+Ahmedabad";

type Day = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export interface OpeningHours {
  /** Shown as written, e.g. "Mon – Sat" */
  label: string;
  days: Day[];
  /** 24-hour "HH:MM"; omit both for a closed day */
  opens?: string;
  closes?: string;
}

/** Showroom opening hours, shown in the contact section and in structured data. */
export const OPENING_HOURS: OpeningHours[] = [
  {
    label: "Monday – Sunday",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "10:30",
    closes: "20:00",
  },
];

export function formatTime(time: string): string {
  const [h = 0, m = 0] = time.split(":").map(Number);
  const suffix = h >= 12 ? "pm" : "am";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, "0")} ${suffix}`;
}

export const SOCIAL_LINKS = [
  "https://www.instagram.com/vrundavan_homedecor_cg/?utm_source=ig_web_button_share_sheet",
  "https://www.facebook.com/VrundavanHomeDecor",
];

export function absoluteUrl(path: string): string {
  return new URL(path, `${SITE_URL}/`).href;
}

/** schema.org LocalBusiness node shared by every page's structured data. */
export function localBusinessNode() {
  return {
    "@type": ["LocalBusiness", "HomeGoodsStore"],
    "@id": `${SITE_URL}/#localbusiness`,
    name: BUSINESS_NAME,
    url: `${SITE_URL}/`,
    telephone: PHONES.map((p) => p.e164),
    email: EMAIL,
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
    sameAs: SOCIAL_LINKS,
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.locality,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: ADDRESS.country,
    },
    hasMap: MAP_LINK_URL,
    areaServed: { "@type": "City", name: ADDRESS.locality },
    ...(OPENING_HOURS.some((h) => h.opens && h.closes)
      ? {
          openingHoursSpecification: OPENING_HOURS.filter((h) => h.opens && h.closes).map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
  };
}
