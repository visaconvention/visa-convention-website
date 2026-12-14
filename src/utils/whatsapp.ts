import { siteConfig } from '../data/site-config';

export interface WhatsAppLinkOptions {
  phone?: string;
  service?: string;
  country?: string;
  university?: string;
  customMessage?: string;
}

/**
 * Builds a compliant click-to-chat WhatsApp URL with prefilled advisory context.
 * Strict Integrity: Never auto-sends messages; requires conscious user interaction.
 */
export function buildWhatsAppLink(options: WhatsAppLinkOptions = {}): string {
  const rawPhone = options.phone || siteConfig.whatsappNumber;
  const cleanPhone = rawPhone.replace(/[^0-9]/g, '');

  let message = 'Hello, I would like to enquire about your services.';

  if (options.customMessage) {
    const trimmed = options.customMessage.trim();
    message = trimmed || message;
  } else if (options.university) {
    message = `Hello, I would like application guidance for ${options.university.trim()}.`;
  } else if (options.service) {
    const svc = options.service.trim().toLowerCase();
    if (/tourist/.test(svc)) {
      message = 'Hello, I would like assistance with a tourist visa enquiry.';
    } else if (/work/.test(svc)) {
      message = 'Hello, I would like guidance on work visa documentation.';
    } else if (/flight|ticket|reservation/.test(svc)) {
      message = 'Hello, I would like assistance with a flight booking.';
    } else if (/study|mbbs|phd/.test(svc)) {
      message = 'Hello, I would like guidance on studying abroad.';
    } else {
      message = 'Hello, I would like to enquire about your services.';
    }
  } else if (options.country) {
    message = 'Hello, I would like guidance on studying abroad.';
  }

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export function getDefaultWhatsAppUrl(): string {
  return buildWhatsAppLink();
}
