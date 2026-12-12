/**
 * Builds prefilled WhatsApp links from NEXT_PUBLIC_WHATSAPP_NUMBER.
 * Returns null when the number is still unconfirmed (TODO(OQ-05)).
 */

export type WhatsAppMessageKind = "default" | "page" | "shortlist" | "studio";

export function getWhatsAppNumber(): string {
  const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
  return raw.replace(/\D/g, "");
}

export function buildWhatsAppMessage(
  context?: string,
  kind: WhatsAppMessageKind = context ? "page" : "default"
): string {
  const cleanContext = context?.trim();
  if (!cleanContext || kind === "default") {
    return "Hi Omara, I found you on your website and would like help with my home.";
  }
  if (kind === "shortlist") {
    return `Hi Omara, here's my shortlist from your website: ${cleanContext}. Can you help?`;
  }
  if (kind === "studio") {
    return `Hi Omara, I made this look in Room Studio: ${cleanContext}. Can we talk?`;
  }
  return `Hi Omara, I'm looking at ${cleanContext} on your website.`;
}

export function waLink(
  context?: string,
  kind: WhatsAppMessageKind = context ? "page" : "default"
): string | null {
  const number = getWhatsAppNumber();
  if (!number) return null;
  const text = encodeURIComponent(buildWhatsAppMessage(context, kind));
  return `https://wa.me/${number}?text=${text}`;
}
