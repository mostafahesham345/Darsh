import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { getAllSections } from '../lib/content.js';
import { isReady } from '../lib/firebase.js';
import { trackVisit } from '../lib/analytics.js';
import { createLead, createReview, listApprovedReviews } from '../lib/business.js';
import { sendMail, emailShell, escapeHtml, mailReady } from '../lib/mail.js';
import {
  services,
  servicesMeta,
  servicesIndexMeta,
  getService,
  getServiceDetail,
} from '../lib/services-data.js';
import {
  industries,
  industriesIndexMeta,
  upcomingIndustries,
  getIndustry,
  getIndustryDemos,
  getIndustryServices,
  resolveCaseStudy,
} from '../lib/industries-data.js';
import { pages as companyPages, cities, region, projects as allProjects, faqGroups, resolveProjects } from '../lib/company-data.js';
import { guides, guidesIndex } from '../lib/guides-data.js';
import { samples } from '../lib/samples-data.js';
import { absoluteUrl, areaNames, buildArticle, buildItemList, buildPageGraph, buildService } from '../lib/seo.js';
import { SITE_PAGES } from '../lib/site-pages.js';
import { issueFormToken, checkFormToken, spamReason } from '../lib/spam.js';

const router = Router();

/* Simple per-IP rate limit for the contact form (in-memory, best-effort). */
const contactHits = new Map();
const CONTACT_WINDOW_MS = 60 * 1000;
const CONTACT_MAX = 5;
function rateLimited(ip) {
  const now = Date.now();
  const entry = contactHits.get(ip) || { count: 0, start: now };
  if (now - entry.start > CONTACT_WINDOW_MS) {
    contactHits.set(ip, { count: 1, start: now });
    return false;
  }
  entry.count += 1;
  contactHits.set(ip, entry);
  return entry.count > CONTACT_MAX;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function firebaseWebConfig() {
  if (!process.env.FIREBASE_API_KEY) return null;
  return {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.FIREBASE_APP_ID,
  };
}

router.get('/', async (req, res, next) => {
  try {
    const [content, reviews] = await Promise.all([getAllSections(), listApprovedReviews()]);

    // New-visitor detection: a long-lived cookie means refreshes (and return
    // visits) are NOT counted as new visitors.
    const cookieHeader = req.headers.cookie || '';
    const isNewVisitor = !/(?:^|;\s*)darsh_v=/.test(cookieHeader);
    if (isNewVisitor) {
      res.cookie('darsh_v', randomUUID(), {
        maxAge: 365 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: 'lax',
        secure: process.env.NODE_ENV === 'production',
      });
    }

    res.render('index', {
      content,
      services,
      servicesMeta,
      reviews,
      formToken: issueFormToken(),
      industries,
      firebaseWebConfig: firebaseWebConfig(),
      firebaseReady: isReady(),
    });

    // Don't count local/dev hits — only real visitors on a live domain.
    const host = (req.get('host') || '').toLowerCase();
    const isLocal = host.startsWith('localhost') || host.startsWith('127.0.0.1') || host.startsWith('[::1]') || host.startsWith('0.0.0.0');
    // Don't count bots, crawlers, link-preview fetchers, scanners, or uptime checks.
    const ua = (req.get('user-agent') || '').toLowerCase();
    const isBot = !ua || /bot|crawl|spider|slurp|facebookexternalhit|facebot|embedly|quora|pinterest|slackbot|whatsapp|telegram|discord|twitter|linkedin|preview|monitor|uptime|headless|lighthouse|pingdom|gtmetrix|ahrefs|semrush|dataprovider|curl|wget|python-requests|node-fetch|axios|go-http-client|render|scan|http-client|phantomjs|puppeteer/i.test(ua);
    // Real browsers send these; most bots/preview-fetchers don't.
    const looksHuman = (req.get('accept') || '').includes('text/html') && Boolean(req.get('accept-language'));
    if (!isLocal && !isBot && looksHuman) trackVisit(isNewVisitor).catch(() => {});
  } catch (err) {
    next(err);
  }
});

router.post('/contact', async (req, res) => {
  try {
    const body = req.body || {};

    // Honeypot — bots fill hidden fields. Pretend success, drop silently.
    if (body.website) return res.json({ ok: true });

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    if (rateLimited(ip)) {
      return res.status(429).json({ ok: false, error: 'Too many requests — please try again in a minute.' });
    }

    const name = (body.name || '').trim();
    const email = (body.email || '').trim();
    const company = (body.company || '').trim();
    const message = (body.message || '').trim();

    const errors = {};
    if (!name) errors.name = 'Please enter your name.';
    if (!email) errors.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(email)) errors.email = 'That email doesn’t look right.';
    if (!message) errors.message = 'Tell us a little about what you’re building.';
    if (Object.keys(errors).length) {
      return res.status(400).json({ ok: false, errors });
    }

    // Form token (see lib/spam.js). No token / forged / submitted instantly:
    // a bot. Answer "ok" so it learns nothing, and store nothing.
    const tokenState = checkFormToken(body._ft);
    if (tokenState === 'expired') {
      return res.status(400).json({ ok: false, error: 'This form has expired — please refresh the page and send your message again.' });
    }
    if (tokenState !== 'ok') {
      console.warn(`[contact] dropped bot submission (${tokenState}) from ${ip}`);
      return res.json({ ok: true });
    }

    const lead = { name, email, company, message, source: 'website', userAgent: req.get('user-agent') || '' };

    // Content heuristics. Suspected spam is kept (status 'spam', visible in
    // /admin/leads in case of a false positive) but sends no email at all —
    // in particular no auto-reply to an address a spammer typed in.
    const reason = spamReason(lead);
    if (reason) {
      console.warn(`[contact] flagged as spam (${reason}) from ${ip}`);
      if (isReady()) {
        try { await createLead({ ...lead, status: 'spam', spamReason: reason }); }
        catch (err) { console.warn('[contact] could not save spam lead:', err.message); }
      }
      return res.json({ ok: true });
    }

    // Persist first so a lead is never lost even if email fails.
    let saved = false;
    if (isReady()) {
      try { await createLead(lead); saved = true; }
      catch (err) { console.warn('[contact] could not save lead:', err.message); }
    }

    // Notify the studio + auto-reply the prospect (best-effort).
    let emailed = false;
    if (mailReady()) {
      try {
        await Promise.all([sendLeadNotification(lead), sendLeadAutoReply(lead)]);
        emailed = true;
      } catch (err) {
        console.warn('[contact] email failed:', err.message);
      }
    }

    if (!saved && !emailed) {
      console.error('[contact] lead NOT captured (no Firebase, no mail):', JSON.stringify(lead));
      return res.status(500).json({ ok: false, error: 'We couldn’t send your message right now. Please email us directly.' });
    }

    return res.json({ ok: true });
  } catch (err) {
    console.error('[contact] unexpected error:', err);
    return res.status(500).json({ ok: false, error: 'Something went wrong. Please try again.' });
  }
});

function contactRecipient() {
  return process.env.CONTACT_EMAIL || process.env.ADMIN_EMAIL || process.env.SMTP_USER;
}

async function sendLeadNotification(lead) {
  const to = contactRecipient();
  if (!to) return;
  const bodyHtml = `
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:22px;margin:0 0 8px;color:#0a1f44;">New project enquiry</h1>
    <p style="color:#6b7280;margin:0 0 24px;">Someone reached out through the Darsh website.</p>
    <table role="presentation" cellspacing="0" cellpadding="0" border="0" width="100%" style="background:#f6f7fb;border-radius:12px;padding:18px;margin-bottom:20px;">
      <tr><td style="padding:6px 8px;width:110px;color:#6b7280;font-size:13px;">Name</td><td style="padding:6px 8px;font-weight:600;">${escapeHtml(lead.name)}</td></tr>
      <tr><td style="padding:6px 8px;color:#6b7280;font-size:13px;">Email</td><td style="padding:6px 8px;font-weight:600;"><a href="mailto:${escapeHtml(lead.email)}" style="color:#0a1f44;">${escapeHtml(lead.email)}</a></td></tr>
      ${lead.company ? `<tr><td style="padding:6px 8px;color:#6b7280;font-size:13px;">Company</td><td style="padding:6px 8px;font-weight:600;">${escapeHtml(lead.company)}</td></tr>` : ''}
    </table>
    <div style="font-size:11px;color:#6b7280;text-transform:uppercase;letter-spacing:1px;font-weight:600;margin-bottom:6px;">Message</div>
    <div style="background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;line-height:1.6;">${escapeHtml(lead.message).replace(/\n/g, '<br/>')}</div>
    <p style="color:#6b7280;margin:20px 0 0;font-size:13px;">Reply directly to this email to respond to ${escapeHtml(lead.name)}.</p>
  `;
  await sendMail({
    to,
    replyTo: lead.email,
    subject: `New enquiry — ${lead.name}${lead.company ? ' (' + lead.company + ')' : ''}`,
    html: emailShell({ title: 'New project enquiry', preheader: `${lead.name} wants to start a project`, bodyHtml }),
  });
}

// The visitor's message is deliberately NOT echoed in the auto-reply: quoting
// submitted text back to a submitted address lets spammers use this form to
// mail their own content to anyone.
async function sendLeadAutoReply(lead) {
  const brand = process.env.BUSINESS_NAME || 'Darsh';
  const bodyHtml = `
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:22px;margin:0 0 8px;color:#0a1f44;">Thanks for reaching out, ${escapeHtml(lead.name.split(' ')[0] || 'there')} 👋</h1>
    <p style="color:#374151;margin:0 0 16px;line-height:1.6;">We’ve got your message and a real person on the ${escapeHtml(brand)} team will get back to you within one business day — usually faster.</p>
    <p style="color:#6b7280;margin:20px 0 0;line-height:1.6;">In the meantime, if anything else comes to mind just reply to this email — it goes straight to us.</p>
    <p style="color:#0a1f44;margin:16px 0 0;font-weight:600;">— The ${escapeHtml(brand)} team</p>
  `;
  await sendMail({
    to: lead.email,
    subject: `We got your message — ${brand}`,
    html: emailShell({ title: `Thanks for reaching out`, preheader: `We’ll reply within one business day.`, bodyHtml }),
  });
}

async function sendReviewNotification(review, adminUrl) {
  const to = contactRecipient();
  if (!to) return;
  const stars = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
  const bodyHtml = `
    <h1 style="font-family:'Space Grotesk',sans-serif;font-size:22px;margin:0 0 8px;color:#0a1f44;">New review</h1>
    <p style="color:#6b7280;margin:0 0 24px;">Left on the Darsh website. It stays hidden until you approve it.</p>
    <div style="font-size:20px;color:#b8860b;letter-spacing:2px;margin-bottom:6px;">${stars}</div>
    <p style="margin:0 0 14px;font-weight:600;">${escapeHtml(review.name)}${review.role ? `, ${escapeHtml(review.role)}` : ''}</p>
    <div style="background:#fff;border:1px solid #e5e7eb;border-radius:10px;padding:16px;line-height:1.6;">${escapeHtml(review.text).replace(/\n/g, '<br/>')}</div>
    <p style="margin:24px 0 0;"><a href="${escapeHtml(adminUrl)}" style="display:inline-block;background:#0a1f44;color:#f7e27e;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:10px;font-size:15px;">Read and approve</a></p>
  `;
  await sendMail({
    to,
    subject: `New review from ${review.name} (${review.rating} out of 5)`,
    html: emailShell({ title: 'New review', preheader: `${review.rating} out of 5 from ${review.name}`, bodyHtml }),
  });
}

router.post('/reviews', async (req, res) => {
  try {
    const body = req.body || {};
    if (body.website) return res.json({ ok: true }); // honeypot

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    if (rateLimited(ip)) {
      return res.status(429).json({ ok: false, error: 'Too many submissions — please try again in a minute.' });
    }

    const name = (body.name || '').trim();
    const role = (body.role || '').trim();
    const text = (body.text || '').trim();
    const rating = Math.round(Number(body.rating) || 0);

    const errors = {};
    if (!name) errors.name = 'Please enter your name.';
    if (!rating || rating < 1 || rating > 5) errors.rating = 'Please pick a star rating.';
    if (!text) errors.text = 'Please write a short review.';
    if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

    if (!isReady()) {
      return res.status(503).json({ ok: false, error: 'Reviews are temporarily unavailable.' });
    }
    const review = { name, role, text, rating };
    await createReview(review);

    // Tell the studio. The review is already saved, so the visitor neither waits for this nor sees it fail.
    if (mailReady()) {
      sendReviewNotification(review, absoluteUrl(siteOrigin(req), '/admin/reviews')).catch((err) => console.warn('[reviews] notification email failed:', err.message));
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error('[reviews] submit error:', err);
    return res.status(500).json({ ok: false, error: 'Something went wrong. Please try again.' });
  }
});

/* ------------------------------------------------------------------------ *
 * Service pages — /services (index) and /services/<slug> (one per service)
 *
 * These exist so the site has more than one indexable page. The homepage cards
 * are a summary; each service now also has a page of its own with a unique
 * title, description, canonical URL and Service structured data, which is the
 * unit search engines actually rank.
 *
 * Both render views/service.ejs — see the comment at the top of that file for
 * why one template serves both the index and the detail pages.
 * ------------------------------------------------------------------------ */

const brand = () => process.env.BUSINESS_NAME || 'Darsh';

router.get('/services', async (req, res, next) => {
  try {
    const content = await getAllSections();
    const path = '/services';
    res.render('service', {
      content,
      services,
      servicesMeta,
      indexMeta: servicesIndexMeta,
      service: null, // index mode
      detail: null,
      related: [],
      examples: [],
      region,
      jsonLd: [buildPageGraph({
        baseUrl: siteOrigin(req),
        brandName: brand(),
        page: { path, type: 'CollectionPage', name: servicesIndexMeta.title, description: servicesIndexMeta.metaDescription },
        trail: [{ name: 'Home', path: '/' }, { name: 'Services', path }],
        mainEntity: buildItemList({
          baseUrl: siteOrigin(req),
          name: `Software services by ${brand()}`,
          items: services.map((s) => ({ name: s.title, path: `/services/${s.slug}` })),
        }),
      })],
      formToken: issueFormToken(),
    });
  } catch (err) {
    next(err);
  }
});

router.get('/services/:slug', async (req, res, next) => {
  try {
    const service = getService(req.params.slug);
    // Unknown slug → hand off to the app-wide 404 in server.js instead of
    // rendering an empty page. Same pattern routes/showcase.js uses for an
    // unknown design, so there is one 404 response for the whole site.
    if (!service) return next();

    const content = await getAllSections();
    const detail = getServiceDetail(service.slug);
    const baseUrl = siteOrigin(req);
    const path = `/services/${service.slug}`;
    const serviceNode = buildService({
      baseUrl,
      path,
      name: service.title,
      description: detail.answer,
      features: service.features,
    });
    // Example projects come from the CMS work cards, so a removed card is not shown.
    const live = resolveProjects(content.work && content.work.cards);
    res.render('service', {
      content,
      services,
      servicesMeta,
      indexMeta: servicesIndexMeta,
      service,
      detail,
      related: detail.related.map(getService).filter(Boolean),
      reading: guides.filter((g) => g.related.includes(service.slug)).slice(0, 2),
      examples: detail.examples
        .map((e) => ({ ...e, project: live.find((p) => p.id === e.id) }))
        .filter((e) => e.project),
      region,
      jsonLd: [buildPageGraph({
        baseUrl,
        brandName: brand(),
        page: { path, name: detail.h1, description: detail.metaDescription },
        trail: [{ name: 'Home', path: '/' }, { name: 'Services', path: '/services' }, { name: service.title, path }],
        mainEntity: { '@id': serviceNode['@id'] },
        faqs: detail.faqs,
        extra: [serviceNode],
      })],
      formToken: issueFormToken(),
    });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------------ *
 * Industry pages — /industries (hub) and /industries/<vertical>
 *
 * A second SEO layer, at a right angle to /services. /services answers "what do
 * you build"; these answer "do you understand my trade", which is a different
 * search made by a different buyer. An HVAC owner searching "HVAC website
 * design" will not click a page titled "Online Booking & Scheduling", however
 * relevant it is.
 *
 * WHY A HUB AND NOT A MATRIX: twelve services x twenty-three showcase verticals
 * is 276 pages of near-identical copy — a doorway network, and a site-wide
 * quality risk rather than a per-page one. One hub per vertical, linking out to
 * the real service pages, is the entire design. See the header comment in
 * lib/industries-data.js for the rest of the reasoning, including why only a
 * handful of verticals are published today.
 *
 * Both routes render views/industry.ejs — one template, two modes, the same
 * arrangement views/service.ejs uses.
 * ------------------------------------------------------------------------ */

/**
 * Structured data for an industry page. `industry` is null for the hub index.
 *
 * Built here rather than in the template because lib/seo.js already exports
 * buildBreadcrumbList() and this file can `import` it, while an EJS view cannot
 * (server.js exposes the module as `app.locals.seo` to work around that, but
 * assembling the payload in one place keeps it reviewable and stops these pages
 * drifting from the homepage's structured data).
 *
 * Nothing here is invented — every URL resolves, every name comes from
 * lib/industries-data.js or lib/showcase/registry.js, and nodes with no real
 * data behind them are omitted rather than filled in. The location and service
 * area come from lib/seo.js, which mirrors the Google Business Profile.
 */
function buildIndustryJsonLd({ req, industry, demos = [], linked = [] }) {
  const baseUrl = siteOrigin(req);
  const brandName = brand();
  const home = { name: 'Home', path: '/' };
  const hub = { name: 'Industries', path: '/industries' };

  if (!industry) {
    return [buildPageGraph({
      baseUrl,
      brandName,
      page: { path: hub.path, type: 'CollectionPage', name: industriesIndexMeta.title, description: industriesIndexMeta.metaDescription },
      trail: [home, hub],
      mainEntity: buildItemList({
        baseUrl,
        name: `Industries ${brandName} builds for`,
        items: industries.map((item) => ({ name: item.name, path: `/industries/${item.slug}` })),
      }),
    })];
  }

  const path = `/industries/${industry.slug}`;
  const service = buildService({
    baseUrl,
    path,
    name: `${industry.name} website design and software`,
    type: industry.serviceType,
    description: industry.metaDescription,
    features: linked.map((s) => s.title),
  });
  const extra = [service];
  if (demos.length) {
    extra.push(buildItemList({
      baseUrl,
      name: `${industry.name} website designs by ${brandName}`,
      items: demos.map((demo) => ({ name: demo.name, path: demo.url })),
    }));
  }
  return [buildPageGraph({
    baseUrl,
    brandName,
    page: { path, name: industry.h1, description: industry.metaDescription },
    trail: [home, hub, { name: industry.name, path }],
    mainEntity: { '@id': service['@id'] },
    faqs: industry.faqs || [],
    extra,
  })];
}

/* Sample websites for a trade: a page search engines can read, in front of a
 * draft that they cannot (/drafts/* is noindex). Content: lib/samples-data.js. */
for (const sample of samples) {
  router.get(sample.path, async (req, res, next) => {
    try {
      const baseUrl = siteOrigin(req);
      res.render('sample', {
        content: await getAllSections(),
        sample,
        jsonLd: [buildPageGraph({
          baseUrl,
          brandName: brand(),
          page: { path: sample.path, name: sample.h1, description: sample.metaDescription },
          trail: [{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }, { name: sample.industry.name, path: sample.industry.path }, { name: sample.crumb, path: sample.path }],
          faqs: sample.faqs,
        })],
        formToken: issueFormToken(),
      });
    } catch (err) {
      next(err);
    }
  });
}

router.get('/industries', async (req, res, next) => {
  try {
    const content = await getAllSections();
    res.render('industry', {
      content,
      indexMeta: industriesIndexMeta,
      industries,
      upcoming: upcomingIndustries,
      industry: null, // index mode
      demos: [],
      linked: [],
      caseStudy: null,
      jsonLd: buildIndustryJsonLd({ req, industry: null }),
      formToken: issueFormToken(),
    });
  } catch (err) {
    next(err);
  }
});

/*
 * Retired vertical: the fast-food page was written around one client who is no
 * longer a client, so it was unpublished (see upcomingIndustries). A permanent
 * redirect hands any search ranking and old links to the industries hub instead
 * of a 404. Registered before the :slug route so it wins.
 */
router.get('/industries/fast-food-restaurants', (req, res) => res.redirect(301, '/industries'));

router.get('/industries/:slug', async (req, res, next) => {
  try {
    const industry = getIndustry(req.params.slug);
    // Unknown vertical → hand off to the app-wide 404 in server.js rather than
    // rendering an empty shell. Same pattern as /services/:slug above.
    if (!industry) return next();

    const content = await getAllSections();
    const demos = getIndustryDemos(industry);
    const linked = getIndustryServices(industry);

    res.render('industry', {
      content,
      indexMeta: industriesIndexMeta,
      industries,
      upcoming: upcomingIndustries,
      industry,
      demos,
      linked,
      // The client's one-line description is read back out of the CMS work
      // cards when one matches, so this page and the homepage cannot describe
      // the same client differently.
      caseStudy: resolveCaseStudy(industry, content.work && content.work.cards),
      jsonLd: buildIndustryJsonLd({ req, industry, demos, linked }),
      formToken: issueFormToken(),
    });
  } catch (err) {
    next(err);
  }
});

/* ------------------------------------------------------------------------ *
 * Company pages: /about, /contact, /work, /work/<case study>, /faq, the area
 * hub at /software-developers and /software-developers/<city>, and the guides
 * at /guides and /guides/<slug>.
 * All render views/company.ejs with copy from lib/company-data.js and
 * lib/guides-data.js.
 * ------------------------------------------------------------------------ */
const COMPANY_ROUTES = [
  ...Object.entries(companyPages),
  ['region', region],
  ...cities.map((city) => ['city', city]),
  ...allProjects.filter((p) => p.caseStudy).map((p) => ['case', { ...p.caseStudy, projectId: p.id }]),
  ['guides', guidesIndex],
  ...guides.map((g) => ['guide', g]),
];

/** Where a company page sits, for its breadcrumb trail. */
function companyTrail(kind, page) {
  const parents = {
    city: [{ name: region.crumb, path: region.path }],
    case: [{ name: companyPages.work.crumb, path: companyPages.work.path }],
    guide: [{ name: guidesIndex.crumb, path: guidesIndex.path }],
  };
  return [{ name: 'Home', path: '/' }, ...(parents[kind] || []), { name: page.crumb, path: page.path }];
}

for (const [kind, page] of COMPANY_ROUTES) {
  router.get(page.path, async (req, res, next) => {
    try {
      const [content, reviews] = await Promise.all([
        getAllSections(),
        kind === 'work' ? listApprovedReviews() : [],
      ]);
      const baseUrl = siteOrigin(req);
      const org = { '@id': `${baseUrl}/#organization` };
      const live = ['work', 'case'].includes(kind) ? resolveProjects(content.work && content.work.cards, reviews) : [];
      const project = live.find((p) => p.id === page.projectId) || null;
      // Its work card was removed in the admin.
      if (kind === 'case' && !project) return res.redirect(302, companyPages.work.path);

      const extra = [];
      let mainEntity;
      if (kind === 'work') {
        mainEntity = {
          '@type': 'ItemList',
          itemListElement: live.map((p, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: { '@type': 'CreativeWork', name: p.name, url: absoluteUrl(baseUrl, p.caseStudy ? p.caseStudy.path : `${page.path}#${p.id}`), creator: org },
          })),
        };
      } else if (kind === 'case') {
        mainEntity = { '@type': 'CreativeWork', name: project.name, description: page.metaDescription, url: project.url, creator: org };
      } else if (kind === 'region') {
        mainEntity = buildItemList({ baseUrl, name: page.h1, items: cities.map((c) => ({ name: c.name, path: c.path })) });
      } else if (kind === 'city') {
        const service = buildService({
          baseUrl,
          path: page.path,
          name: page.h1,
          type: 'Custom software development',
          description: page.metaDescription,
          areas: [{ '@type': 'City', name: `${page.name}, IN` }],
        });
        extra.push(service);
        mainEntity = { '@id': service['@id'] };
      }

      if (kind === 'guides') {
        mainEntity = buildItemList({ baseUrl, name: page.h1, items: guides.map((g) => ({ name: g.h1, path: g.path })) });
      } else if (kind === 'guide') {
        const article = buildArticle({ baseUrl, guide: page });
        extra.push(article);
        mainEntity = { '@id': article['@id'] };
      }

      const trail = companyTrail(kind, page);
      const faqs = kind === 'faq' ? faqGroups.flatMap((g) => g.items) : page.faqs || [];
      res.render('company', {
        content, kind, page, trail, project, region, cities, faqGroups, guides,
        projects: live,
        jsonLd: [buildPageGraph({
          baseUrl,
          brandName: brand(),
          page: { path: page.path, type: page.type, name: page.h1, description: page.metaDescription },
          trail, faqs, mainEntity, extra,
        })],
        featured: (page.services || page.related || []).map(getService).filter(Boolean),
        areas: areaNames(),
        // Only the address meant for the public, never the admin login fallback.
        email: process.env.CONTACT_EMAIL || '',
        formToken: issueFormToken(),
      });
    } catch (err) {
      next(err);
    }
  });
}

/* Standalone "leave a review" page — the link emailed to clients. */
router.get('/review', (req, res) => {
  res.render('review', {
    businessName: process.env.BUSINESS_NAME || 'Darsh',
    faviconUrl: '/images/Logo.png',
  });
});

router.get('/healthz', (req, res) => {
  res.json({ ok: true, firebaseReady: isReady() });
});

/* ------------------------------------------------------------------------ *
 * SEO — /robots.txt and /sitemap.xml
 *
 * Both are served as ROUTES rather than static files in public/ because the
 * production domain isn't fixed yet (BASE_URL is a LAN IP today). A route
 * builds every absolute URL from process.env.BASE_URL at request time, so
 * moving to the real domain needs an env change and nothing else — a static
 * file would need editing and redeploying, and would silently keep pointing
 * at the old host. A route also lets <lastmod> come from real CMS data.
 *
 * NOTE: express.static(public/) is mounted BEFORE these routes in server.js,
 * so do NOT add public/robots.txt or public/sitemap.xml — a static file would
 * shadow these handlers.
 * ------------------------------------------------------------------------ */

/**
 * Absolute site origin, no trailing slash. Falls back to the request's own
 * host so the files are never broken in dev/preview if BASE_URL is unset —
 * we never hardcode a domain. server.js sets 'trust proxy', so req.protocol
 * is correct behind a reverse proxy.
 */
function siteOrigin(req) {
  const raw = process.env.BASE_URL || `${req.protocol}://${req.get('host')}`;
  return raw.trim().replace(/\/+$/, '');
}

/**
 * Newest updatedAt across the Firestore CMS sections that render the homepage.
 * lib/content.js stamps updatedAt on every saveSection(), so this is a genuine
 * "when did this page's content last change" signal. Returns null when Firebase
 * is unavailable (lib/defaults.js carries no timestamps) — in that case we omit
 * <lastmod> entirely rather than invent one.
 */
async function contentLastModified() {
  try {
    const content = await getAllSections();
    let newest = null;
    for (const section of Object.values(content || {})) {
      const stamp = section && section.updatedAt;
      if (!stamp) continue;
      const when = new Date(stamp);
      if (Number.isNaN(when.getTime())) continue;
      if (!newest || when > newest) newest = when;
    }
    return newest;
  } catch (err) {
    console.warn('[sitemap] could not derive lastmod:', err.message);
    return null;
  }
}

/* IndexNow (Bing and others) proves ownership by reading this key. See scripts/indexnow.js. */
const indexNowKey = process.env.INDEXNOW_KEY || '';
if (/^[A-Za-z0-9-]{8,128}$/.test(indexNowKey)) {
  router.get(`/${indexNowKey}.txt`, (req, res) => res.type('text/plain').send(indexNowKey));
}

router.get('/robots.txt', (req, res) => {
  const origin = siteOrigin(req);

  const body = `# robots.txt — ${process.env.BUSINESS_NAME || 'Darsh'}
# Generated by routes/public.js so the Sitemap URL follows BASE_URL.

User-agent: *
Allow: /

# Admin dashboard and every sub-section (clients, contracts, invoices,
# quotes, projects, leads, reviews) — session-gated, never public.
Disallow: /admin

# Client portal — magic-link auth, private invoices and contracts. The sign-in
# page may be fetched so crawlers can read that it is noindex.
Disallow: /portal
Allow: /portal/login$

# Health check — JSON for uptime monitors, nothing to index.
Disallow: /healthz

# Review form handler. POST-only, so a crawler's GET just 404s.
# Note: this does NOT block /review (the public review page) — robots.txt
# matches by prefix, and "/reviews" is not a prefix of "/review".
Disallow: /reviews

# --- Showcase demo sites: kept OUT of the index, but crawlable --------------
# The generated demos at /showcase/designs/<category>/<design> are thin,
# templated pages sharing near-identical markup across many variants, so they
# should not be indexed. That is now enforced where it actually works: each
# demo serves a page-level <meta name="robots" content="noindex, follow">
# (see seoHead() in routes/showcase.js).
#
# There is deliberately NO "Disallow: /showcase/designs/" here, and adding one
# back would break the noindex rather than reinforce it. Disallow blocks
# FETCHING, not INDEXING — a crawler that is not allowed to fetch the page can
# never read the noindex tag, and Google will happily index a blocked URL
# anchor-text-only (the classic "No information is available for this page"
# result). The two directives cancel each other out; the page-level one is the
# one that removes the URL.
#
# The Disallow also had a side effect nobody wanted: it matched by prefix, so
# it was blocking the per-design CSS and JS routes underneath it
# (/showcase/designs/<cat>/<id>/css/style.css and .../js/main.js) too, and
# "follow" is only useful if the crawler can render and walk the page.
#
# The /showcase/ landing gallery is a real Darsh-branded page, is indexable,
# and is in the sitemap.
# ---------------------------------------------------------------------------

# CSS and JS are left crawlable throughout (/css/, /js/, /showcase/assets/,
# /__cat_common/, /__layout_*/, and the per-design theme routes under
# /showcase/designs/) — blocking them stops search engines rendering the pages
# they are allowed to index, and stops them seeing that a demo is a genuine
# page rather than a shell.

Sitemap: ${origin}/sitemap.xml
`;

  res.type('text/plain');
  res.set('Cache-Control', 'public, max-age=3600');
  res.send(body);
});

router.get('/sitemap.xml', async (req, res, next) => {
  try {
    const origin = siteOrigin(req);

    const cms = await contentLastModified();
    const cmsDate = cms ? cms.toISOString().slice(0, 10) : '';
    // A case study is only live while its work card is.
    const { work } = await getAllSections();
    const live = resolveProjects(work && work.cards).map((p) => p.id);
    const hidden = allProjects.filter((p) => p.caseStudy && !live.includes(p.id)).map((p) => p.caseStudy.path);
    const entries = SITE_PAGES.filter((p) => !hidden.includes(p.path)).map(({ path, updated = '' }) => ({
      loc: `${origin}${path}`,
      lastmod: path === '/' && cmsDate > updated ? cmsDate : updated,
    }));
    /*
     * <changefreq> and <priority> are omitted on purpose: Google ignores both
     * outright, and with a handful of URLs a relative priority says nothing a
     * crawler can act on. Leaving them out keeps the file to claims we can
     * actually stand behind. <lastmod>, which Google does use, is emitted only
     * where a real timestamp exists.
     */
    const urls = entries
      .map(({ loc, lastmod }) => {
        const lastmodTag = lastmod
          ? `\n    <lastmod>${lastmod}</lastmod>`
          : '';
        return `  <url>\n    <loc>${escapeHtml(loc)}</loc>${lastmodTag}\n  </url>`;
      })
      .join('\n');

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

    res.type('application/xml');
    res.set('Cache-Control', 'public, max-age=3600');
    res.send(xml);
  } catch (err) {
    next(err);
  }
});

export default router;
