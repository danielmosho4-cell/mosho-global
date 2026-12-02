// WhatsApp number in international format (Nigeria +234, without the leading 0 or the +).
export const WHATSAPP_NUMBER = "2349080336036";

export function whatsappLink(message = "Hello Mosho Global, I need help with tickets."): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
