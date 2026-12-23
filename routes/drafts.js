import { Router } from 'express';
import multer from 'multer';
import { requireAdmin } from '../lib/auth.js';
import { isReady } from '../lib/firebase.js';
import { BUSINESS_PHONE, phoneParts } from '../lib/seo.js';
import { MAX_BYTES, countOpen, deleteDraft, draftsProblem, isSlug, lint, listDrafts, loadDraft, saveDraft, slugify } from '../lib/drafts.js';

/* ---------- Admin: /admin/drafts ---------- */
export const admin = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: MAX_BYTES, files: 1, fields: 10 } }).single('file');
const origin = (req) => (process.env.BASE_URL || `${req.protocol}://${req.get('host')}`).trim().replace(/\/+$/, '');

async function page(req, res, extra = {}, status = 200) {
  const flash = req.session.draftFlash || null;
  delete req.session.draftFlash;
  let drafts = []; let problem = draftsProblem();
  const list = await listDrafts();
  drafts = list.drafts;
  if (list.failed) { console.warn('[drafts] list:', list.failed.message); problem = problem || 'Could not read the drafts from the database.'; }
  res.status(status).render('admin/drafts', {
    adminEmail: req.session.admin.email, firebaseReady: isReady(), drafts, problem, flash,
    base: `${origin(req)}/drafts/`, error: null, warnings: [], form: {}, ...extra,
  });
}

admin.get('/', requireAdmin, (req, res, next) => page(req, res).catch(next));

admin.post('/', requireAdmin, (req, res, next) => {
  upload(req, res, async (err) => {
    const form = { business: String(req.body?.business || '').trim().slice(0, 80), slug: String(req.body?.slug || '').trim(), replace: !!req.body?.replace };
    const fail = (error) => page(req, res, { error, form }, 400);
    try {
      if (err) return await fail(err.code === 'LIMIT_FILE_SIZE' ? 'That file is over 4 MB. Ask Claude to make the pictures smaller.' : 'The upload did not work. Please try again.');
      const problem = draftsProblem();
      if (problem) return await fail(problem);
      if (!form.business) return await fail('Add the business name.');
      const slug = slugify(form.slug || form.business);
      if (!isSlug(slug)) return await fail('Add a web address using English letters or numbers.');
      const html = req.file?.buffer.toString('utf8') || '';
      if (!/<(?:!doctype html|html|body)\b/i.test(html.slice(0, 5000))) return await fail('Choose the HTML file Claude made. It should end in .html.');
      const done = await saveDraft({ slug, business: form.business, html, replace: form.replace });
      if (done.error) return await fail(`There is already a draft at /drafts/${slug}. Tick "Replace" to swap it, or use another address.`);
      req.session.draftFlash = { slug, warnings: lint(html) };
      return res.redirect('/admin/drafts');
    } catch (e) { return next(e); }
  });
});

admin.post('/:slug/delete', requireAdmin, async (req, res, next) => {
  try { if (isSlug(req.params.slug)) await deleteDraft(req.params.slug); res.redirect('/admin/drafts'); } catch (err) { next(err); }
});

/* ---------- Public: /drafts/<slug> ---------- */
export const pages = Router();
pages.use((req, res, next) => {
  res.set({ 'X-Robots-Tag': 'noindex, nofollow, noarchive', 'Cache-Control': 'private, no-store', 'Referrer-Policy': 'no-referrer', 'X-Content-Type-Options': 'nosniff' });
  next();
});

pages.get('/:slug', async (req, res, next) => {
  try {
    const draft = await loadDraft(req.params.slug);
    if (!draft) return next();
    res.set('Content-Security-Policy', "frame-ancestors 'none'; base-uri 'none'; object-src 'none'");
    res.render('draft', { draft, phone: BUSINESS_PHONE ? phoneParts() : null });
  } catch (err) { next(err); }
});

/* The uploaded file. The sandbox gives it no access to this site's cookies,
   admin or portal, and the policy stops it from sending or loading anything. */
pages.get('/:slug/view', async (req, res, next) => {
  try {
    const draft = await loadDraft(req.params.slug);
    if (!draft) return next();
    res.set('Content-Security-Policy', "sandbox allow-scripts allow-forms allow-modals; default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src data: blob:; form-action 'none'; base-uri 'none'; frame-ancestors 'self'");
    res.type('html').send(draft.html);
  } catch (err) { next(err); }
});

/* Sent by the page after a few seconds on screen, so mail scanners that only
   fetch the link are not counted. One per visitor per half hour; never the owner. */
const seen = new Map();
pages.post('/:slug/open', async (req, res) => {
  res.status(204).end();
  const { slug } = req.params; const now = Date.now(); const key = `${req.ip} ${slug}`;
  if (!isSlug(slug) || req.session?.admin || now - (seen.get(key) || 0) < 30 * 60_000) return;
  if (seen.size > 5000) seen.clear();
  seen.set(key, now);
  try { if (await loadDraft(slug)) await countOpen(slug); } catch (err) { console.warn('[drafts] open:', err.message); }
});
