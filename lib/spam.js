/* =============================================================================
   Contact-form spam defences.

   Layered, no third-party service:

     1. FORM TOKEN. The homepage renders a signed timestamp into a data-
        attribute on the form, and the browser script copies it into the POST.
        A bot that posts straight to /contact (never loads the page, or scrapes
        the HTML without running JS) has no token. A bot that does load the
        page usually submits within a second or two, which the minimum age
        catches: no human writes a project enquiry in under 3 seconds.

     2. CONTENT HEURISTICS. Signals that are near-certain spam for an agency
        contact form: links in the name/company fields, link-stuffed messages,
        and the stock phrases of SEO / backlink / crypto pitches.

   Token failures are dropped silently (the bot is told "ok" so it learns
   nothing). Content matches are SAVED with status 'spam' and no email is sent,
   so a false positive can still be found in /admin/leads.
   ========================================================================== */

import { createHmac, timingSafeEqual } from 'node:crypto';

const SECRET = process.env.FORM_SECRET || process.env.SESSION_SECRET || 'dev-only-change-me';
const MIN_AGE_MS = 3 * 1000;
const MAX_AGE_MS = 24 * 60 * 60 * 1000;

function sign(ts) {
  return createHmac('sha256', SECRET).update(`contact:${ts}`).digest('base64url');
}

/** A fresh token for the contact form: "<timestamp>.<signature>". */
export function issueFormToken() {
  const ts = Date.now().toString();
  return `${ts}.${sign(ts)}`;
}

/**
 * Check a submitted token.
 * @returns {'ok'|'missing'|'invalid'|'too-fast'|'expired'}
 */
export function checkFormToken(token) {
  if (!token || typeof token !== 'string') return 'missing';
  const [ts, sig] = token.split('.');
  if (!ts || !sig || !/^\d+$/.test(ts)) return 'invalid';
  const expected = Buffer.from(sign(ts));
  const given = Buffer.from(sig);
  if (expected.length !== given.length || !timingSafeEqual(expected, given)) return 'invalid';
  const age = Date.now() - Number(ts);
  if (age < MIN_AGE_MS) return 'too-fast';
  if (age > MAX_AGE_MS) return 'expired';
  return 'ok';
}

const URL_SRC = /(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|ru|xyz|top|info|biz|io|co)\b)/.source;
const HAS_URL = new RegExp(URL_SRC, 'i');
const ALL_URLS = () => new RegExp(URL_SRC, 'gi');

// Phrases that show up in cold spam pitches and essentially never in a genuine
// "I'd like a website / software built" enquiry. Kept deliberately specific:
// plain "SEO" is NOT here, because a real prospect may well ask for it.
const SPAM_PHRASES = [
  'backlink', 'guest post', 'link building', 'da/pa', 'domain authority',
  'first page of google', 'rank your website', 'ranking your website',
  'increase your traffic', 'boost your traffic', 'targeted traffic',
  'seo services for your', 'seo audit for your', 'i noticed your website',
  'i was checking your website', 'dear website owner', 'dear business owner',
  'website owner', 'outsource', 'white label', 'virtual assistant',
  'crypto', 'bitcoin', 'forex', 'casino', 'betting', 'loan offer',
  'viagra', 'cialis', 'unsubscribe', 'opt out', 'opt-out',
  'telegram', 'whatsapp me', 'buy followers', 'instagram followers',
  'press release distribution', 'video explainer', 'explainer video',
  'app development company', 'we are a team of', 'our team of developers',
];

/**
 * Content check. Returns a short reason string if the lead looks like spam,
 * or null if it looks genuine.
 */
export function spamReason({ name = '', email = '', company = '', message = '' }) {
  if (HAS_URL.test(name) || HAS_URL.test(company)) return 'link in name/company';

  if (name.length > 80 || company.length > 120) return 'oversized field';

  const links = (message.match(ALL_URLS()) || []).length;
  if (links >= 3) return 'link-stuffed message';

  // Messages written entirely in Cyrillic or CJK are almost always bulk spam
  // for a US local business; mixed text is left alone.
  const letters = message.replace(/[^\p{L}]/gu, '');
  if (letters.length > 20) {
    const foreign = (letters.match(/[\p{Script=Cyrillic}\p{Script=Han}\p{Script=Hangul}]/gu) || []).length;
    if (foreign / letters.length > 0.5) return 'non-latin bulk text';
  }

  const haystack = `${name} ${company} ${message}`.toLowerCase();
  const hit = SPAM_PHRASES.find((p) => haystack.includes(p));
  if (hit) return `phrase: ${hit}`;

  if (/^[^@]+@(mail\.ru|yandex\.|bk\.ru|list\.ru|inbox\.ru)/i.test(email)) return 'spam-heavy email domain';

  return null;
}
