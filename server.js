import './lib/brand.js'; // First: corrects the business name before anything reads it.
import express from 'express';
import session from 'express-session';
import compression from 'compression';
import path from 'node:path';
import { statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import publicRoutes from './routes/public.js';
import adminRoutes from './routes/admin.js';
import clientsRoutes from './routes/clients.js';
import contractsRoutes from './routes/contracts.js';
import invoicesRoutes from './routes/invoices.js';
import quotesRoutes from './routes/quotes.js';
import { admin as draftsAdmin, pages as draftPages } from './routes/drafts.js';
import projectsRoutes from './routes/projects.js';
import leadsRoutes from './routes/leads.js';
import reviewsRoutes from './routes/reviews.js';
import portalRoutes from './routes/portal.js';
import showcaseRoutes from './routes/showcase.js';
import * as seo from './lib/seo.js';
import { services } from './lib/services-data.js';
import { industries } from './lib/industries-data.js';
import { cities } from './lib/company-data.js';
import { canonicalRedirect } from './lib/site-pages.js';
import { getAllSections, defaults as defaultContent } from './lib/content.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT) || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.set('trust proxy', 1);

// EJS templates can't `import`, so the structured-data builder is handed to
// every view as a local. Without this the views fall back to a createRequire()
// workaround, which trips Node's ExperimentalWarning on each render.
app.locals.seo = seo;

// The footer on every public page links to these (views/partials/footer.ejs).
app.locals.navServices = services.filter((s) => seo.SERVICE_PAGE_SLUGS.includes(s.slug));
app.locals.navIndustries = industries;
app.locals.navCities = cities;

// asset('/css/site.css') → '/css/site.css?v=<file time>'. Browsers may keep CSS
// and JS for an hour, so without this a deploy could pair new HTML with old styles.
app.locals.asset = (url) => {
  try {
    return `${url}?v=${Math.floor(statSync(path.join(__dirname, 'public', url)).mtimeMs).toString(36)}`;
  } catch {
    return url;
  }
};

// Cloudinary images at the size they are shown: cld(url, 'h_180'). Other URLs
// are returned unchanged.
app.locals.cld = (url, size) => String(url || '').replace(
  /^(https:\/\/res\.cloudinary\.com\/[^/]+\/image\/upload\/)(?=v\d+\/)/,
  `$1f_auto,q_auto,c_limit,${size}/`
);

// Gzip/Brotli every text response (HTML, CSS, JS, JSON). Must sit ahead of the
// static and route handlers so it can wrap their writes.
app.use(compression());

app.use(express.urlencoded({ extended: true, limit: '2mb' }));
app.use(express.json({ limit: '2mb' }));

app.use(
  session({
    name: 'darsh.sid',
    secret: process.env.SESSION_SECRET || 'dev-only-change-me',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
);

// Private areas: never in search results. robots.txt alone only stops crawling.
app.use(['/admin', '/portal'], (req, res, next) => {
  res.set('X-Robots-Tag', 'noindex, nofollow');
  next();
});

app.use(canonicalRedirect);

// Showcase design library — dynamic design renderer runs BEFORE static so it
// owns /showcase/designs/* (other /showcase/* paths fall through to static).
app.use('/showcase', showcaseRoutes);

// Static cache policy. Asset filenames are unhashed (/css/site.css,
// /images/…), so a long `immutable` cache would strand visitors on stale CSS
// after a deploy. Instead: a short freshness window plus ETag/Last-Modified
// revalidation, so an unchanged file costs a 304 instead of a full download and
// a changed one is picked up on the next conditional request. Media rarely gets
// edited in place and is the bulk of the bytes, so it gets a longer window.
// If asset names ever gain a content hash, these can move to max-age=31536000,
// immutable.
const ONE_HOUR = 60 * 60;
const ONE_DAY = 24 * ONE_HOUR;
const MEDIA_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.avif', '.svg', '.ico',
  '.woff', '.woff2', '.ttf', '.otf', '.mp4', '.webm',
]);

const staticOptions = {
  etag: true,
  lastModified: true,
  setHeaders(res, filePath, stat) {
    // asset() puts the file's own time in ?v=, so an exact match can be kept for a
    // year. During a deploy an older server may be asked for the newer version:
    // the times differ then, and the answer is only kept for the usual hour.
    if (res.req.query.v === Math.floor(stat.mtimeMs).toString(36)) {
      res.setHeader('Cache-Control', `public, max-age=${365 * ONE_DAY}, immutable`);
      return;
    }
    const maxAge = MEDIA_EXTENSIONS.has(path.extname(filePath).toLowerCase()) ? ONE_DAY : ONE_HOUR;
    res.setHeader('Cache-Control', `public, max-age=${maxAge}, must-revalidate`);
  },
};

// Shared CSS mounts for the rendered designs.
const SHOWCASE_THEME = path.join(__dirname, 'public', 'showcase', 'theme');
app.use('/__cat_common', express.static(path.join(SHOWCASE_THEME, '_common'), staticOptions));
for (const layout of ['editorial-magazine', 'brutalist-grid', 'sidebar-fixed', 'fullscreen-scroll']) {
  app.use(`/__layout_${layout}`, express.static(path.join(SHOWCASE_THEME, 'layouts', layout), staticOptions));
}

app.use(express.static(path.join(__dirname, 'public'), staticOptions));

app.use('/admin/clients', clientsRoutes);
app.use('/admin/contracts', contractsRoutes);
app.use('/admin/invoices', invoicesRoutes);
app.use('/admin/quotes', quotesRoutes);
app.use('/admin/drafts', draftsAdmin);
app.use('/drafts', draftPages);
app.use('/admin/projects', projectsRoutes);
app.use('/admin/leads', leadsRoutes);
app.use('/admin/reviews', reviewsRoutes);
app.use('/admin', adminRoutes);
app.use('/portal', portalRoutes);
app.use('/', publicRoutes);

app.use(async (req, res) => {
  if (req.get('accept')?.includes('application/json')) {
    return res.status(404).json({ error: 'Not found' });
  }
  // getAllSections() falls back to the built-in content when Firestore is down.
  res.status(404).render('error', { code: 404, content: await getAllSections() });
});

app.use((err, req, res, next) => {
  console.error('[error]', err);
  if (res.headersSent) return next(err);
  if (req.path.startsWith('/admin') && req.get('accept')?.includes('application/json')) {
    return res.status(500).json({ error: err.message });
  }
  // Stack traces are for developers: visitors on the live site never see one.
  if (process.env.NODE_ENV === 'production') {
    // Built-in content, not the CMS: the database may be what just failed.
    return res.status(500).render('error', { code: 500, content: defaultContent }, (renderErr, html) => {
      if (renderErr) return res.type('text/plain').send('Something went wrong. Please try again in a moment.');
      res.send(html);
    });
  }
  res.status(500).type('text/plain').send(err.stack || err.message);
});

app.listen(port, () => {
  console.log(`[server] http://localhost:${port}/`);
  console.log(`[server] admin: http://localhost:${port}/admin`);
});
