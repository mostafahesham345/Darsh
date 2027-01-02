/* =============================================================================
   Every public page that search engines should index, in one list.

   /sitemap.xml, the address clean-up below and scripts/indexnow.js all read it.
   Services, industries, cities and case studies come from their own data files,
   so adding one there adds it here too.

   `updated` is the day the page's copy last changed in a way a reader would
   notice. Change it when you rewrite a page; leave it out if you do not know.
   A wrong date is worse than none, so never set it from a deploy or file time.

   Not listed on purpose: /review and /drafts/* (noindex; a sample there is found
   through its page in lib/samples-data.js), /showcase/designs/*
   (noindex demos), /admin, /portal and form handlers.
   ============================================================================= */

import { services } from './services-data.js';
import { industries } from './industries-data.js';
import { pages, projects, cities, region } from './company-data.js';
import { guides, guidesIndex } from './guides-data.js';
import { samples } from './samples-data.js';

const CONTENT_UPDATED = '2026-12-24';
/* Pages rewritten since then. */
const UPDATED = {
  '/industries/coffee-shops': '2027-01-02',
  '/faq': '2026-12-29',
  '/software-developers/noblesville': '2026-12-29',
  '/software-developers/westfield': '2026-12-29',
};
const dated = (path) => ({ path, updated: UPDATED[path] || CONTENT_UPDATED });

export const SITE_PAGES = [
  // The homepage date is the later of this and the newest CMS edit.
  dated('/'),
  dated('/services'),
  ...services.map((s) => dated(`/services/${s.slug}`)),
  dated(region.path),
  ...cities.map((c) => dated(c.path)),
  ...Object.values(pages).map((p) => dated(p.path)),
  ...projects.filter((p) => p.caseStudy).map((p) => dated(p.caseStudy.path)),
  { path: guidesIndex.path, updated: guides.map((g) => g.updated).sort().at(-1) },
  ...guides.map((g) => ({ path: g.path, updated: g.updated })),
  { path: '/industries' },
  ...industries.map((i) => ({ path: `/industries/${i.slug}`, updated: UPDATED[`/industries/${i.slug}`] })),
  ...samples.map((s) => ({ path: s.path, updated: s.updated })),
  { path: '/showcase/' },
];

/* Other addresses people may type or that were suggested before. */
const MOVED = {
  '/locations': region.path,
  ...Object.fromEntries(cities.map((c) => [`/locations/${c.slug}`, c.path])),
  '/locations/hamilton-county': region.path,
  '/showcase/index.html': '/showcase/',
};

const normalize = (path) => path.toLowerCase().replace(/\/+$/, '') || '/';
const CANONICAL = new Map(SITE_PAGES.map(({ path }) => [normalize(path), path]));

/**
 * Express middleware: one address per page. /Services, /services/ and the moved
 * addresses above answer with a permanent redirect to the real page.
 */
export function canonicalRedirect(req, res, next) {
  if (req.method !== 'GET' && req.method !== 'HEAD') return next();
  const key = normalize(req.path);
  const target = MOVED[key] || CANONICAL.get(key);
  if (!target || target === req.path) return next();
  const query = req.originalUrl.indexOf('?');
  res.redirect(301, target + (query === -1 ? '' : req.originalUrl.slice(query)));
}
