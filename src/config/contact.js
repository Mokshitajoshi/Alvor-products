const configuredPhone = import.meta.env.VITE_WHATSAPP_PHONE || '919450210505';

export const whatsappPhone = configuredPhone.replace(/\D/g, '');

export function createWhatsAppLink(message) {
  return `https://wa.me/${whatsappPhone}?text=${encodeURIComponent(message)}`;
}
