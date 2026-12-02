export const SITE = {
  name: "WRITE WITH LIGHT PHOTOGRAPHY",
  shortName: "Write With Light",
  founder: "Girish Payani",
  location: "Vijayapura, Karnataka, India",
  locationShort: "Vijayapura, Karnataka, India",
  tagline:
    "Cinematic weddings, portraits and pre-wedding stories captured with light — and taught with light in our photography academy.",
  description:
    "WRITE WITH LIGHT PHOTOGRAPHY is a Vijayapura, Karnataka based photography studio and academy founded by Girish Payani. Wedding, pre-wedding, portrait, fashion and event photography, plus practical photography education.",
  instagramUrl: "https://www.instagram.com/write_with_light_/",
  instagramHandle: "@write_with_light_",
  whatsappDisplay: "+91 82087 16150",
  whatsappE164: "918208716150",
  whatsappTel: "+918208716150",
  email: "hello@writewithlight.photography",
  address: "Vijayapura, Karnataka, India",
};

export const WHATSAPP_NUMBER = SITE.whatsappE164;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export interface WhatsAppContext {
  name: string;
  phone: string;
  enquiryType: string;
  details?: string;
  message?: string;
}

export function buildWhatsAppMessage(ctx: WhatsAppContext): string {
  const lines = [
    "Hi! I'm reaching out to WRITE WITH LIGHT PHOTOGRAPHY.",
    "",
    `Enquiry type: ${ctx.enquiryType}`,
  ];
  if (ctx.name) lines.push(`Name: ${ctx.name}`);
  if (ctx.phone) lines.push(`Phone: ${ctx.phone}`);
  if (ctx.details) lines.push(`Event / course details: ${ctx.details}`);
  if (ctx.message) lines.push(``, "Message:", ctx.message);
  return lines.join("\n");
}

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Studio", href: "/studio" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Academy", href: "/academy" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const ENQUIRY_TYPES = [
  { value: "wedding", label: "Wedding" },
  { value: "pre-weddings", label: "Pre-Wedding" },
  { value: "portrait", label: "Portrait" },
  { value: "fashion", label: "Fashion" },
  { value: "event", label: "Event" },
  { value: "other-photography", label: "Other Photography Enquiry" },
  { value: "academy", label: "Photography Academy" },
] as const;

export type EnquiryTypeValue = (typeof ENQUIRY_TYPES)[number]["value"];
