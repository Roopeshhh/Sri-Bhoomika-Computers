import { BUSINESS_INFO } from '../data/siteData';

/**
 * Generates a WhatsApp click-to-chat URL with an optional pre-filled message.
 * @param {string} [message]
 * @returns {string}
 */
export function getWhatsAppUrl(message = '') {
  const fullNumber = `${BUSINESS_INFO.whatsappCountryCode}${BUSINESS_INFO.phoneRaw}`;
  const defaultMsg =
    'Hello Sri Bhoomika Computers, I would like to enquire about your computer sales and servicing.';
  const text = encodeURIComponent(message.trim() || defaultMsg);
  return `https://wa.me/${fullNumber}?text=${text}`;
}

/**
 * Generates a tel: URL for click-to-call actions.
 * @returns {string}
 */
export function getCallUrl() {
  return `tel:+${BUSINESS_INFO.whatsappCountryCode}${BUSINESS_INFO.phoneRaw}`;
}

/**
 * Generates a mailto: URL with optional subject and body.
 * @param {string} [subject]
 * @param {string} [body]
 * @returns {string}
 */
export function getEmailUrl(subject = '', body = '') {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${BUSINESS_INFO.email}${query ? `?${query}` : ''}`;
}
