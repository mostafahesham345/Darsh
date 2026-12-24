/* =============================================================================
   The business is called "Darsh", and nothing else.

   The hosting environment and older CMS documents may still say "Darsh Tech".
   Import this module first in server.js: it corrects the environment before any
   other module reads it, so page titles, structured data, emails and PDFs all
   agree. lib/content.js uses the same function on CMS text.
   ============================================================================= */

const OLD_NAME = /\b(darsh)[\s_-]*tech\b/gi;

/** "Darsh Tech" → "Darsh" in a string, or anywhere inside an object or array. */
export function useBrandName(value) {
  if (typeof value === 'string') {
    // Addresses are left alone: rewriting one would break it.
    return /^(https?:|mailto:)|@\S+\.\S/i.test(value) ? value : value.replace(OLD_NAME, '$1');
  }
  if (Array.isArray(value)) return value.map(useBrandName);
  if (value && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, useBrandName(v)]));
  }
  return value;
}

for (const key of ['BUSINESS_NAME', 'BUSINESS_TAGLINE', 'SMTP_FROM_NAME', 'ADMIN_NAME']) {
  if (process.env[key]) process.env[key] = useBrandName(process.env[key]);
}
