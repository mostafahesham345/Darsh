/*
 * Checks every page in the sitemap of a running copy of the site.
 *
 *   npm run check:seo                         (http://localhost:3000)
 *   npm run check:seo -- https://www.d-arsh.com
 *
 * Fails on: a page that does not load, a missing or repeated title, description
 * or main heading, a wrong canonical address, a page marked noindex, structured
 * data that does not parse or points at nothing, questions in the structured
 * data that the page does not show, a broken internal link, or a missing image.
 */
const base = (process.argv[2] || 'http://localhost:3000').replace(/\/+$/, '');
const problems = [];
const seen = { title: new Map(), description: new Map(), h1: new Map() };
const links = new Map();

const decode = (s) => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(n))
  .replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const text = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const first = (html, re) => { const m = html.match(re); return m ? text(m[1]) : ''; };

const sitemap = await fetch(`${base}/sitemap.xml`).then((r) => r.text());
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1]));
if (!locs.length) problems.push('/sitemap.xml: no addresses');
if (!(await fetch(`${base}/robots.txt`).then((r) => r.text())).includes('Sitemap: ')) problems.push('/robots.txt: no Sitemap line');

for (const loc of locs) {
  const path = new URL(loc).pathname;
  const bad = (msg) => problems.push(`${path}: ${msg}`);
  const res = await fetch(base + path, { redirect: 'manual' });
  if (res.status !== 200) { bad(`answered ${res.status}`); continue; }
  const html = await res.text();
  const body = text(html.replace(/<script[\s\S]*?<\/script>/g, ''));

  const found = {
    title: first(html, /<title>([\s\S]*?)<\/title>/),
    description: decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || ''),
    h1: first(html, /<h1[^>]*>([\s\S]*?)<\/h1>/),
  };
  for (const [kind, value] of Object.entries(found)) {
    if (!value) bad(`no ${kind}`);
    else if (seen[kind].has(value)) bad(`same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, path);
  }
  if (found.title.length > 65) bad(`title is ${found.title.length} characters`);
  if (found.description.length > 165) bad(`description is ${found.description.length} characters`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) bad('needs exactly one main heading');
  // /showcase/ is a static file, so its address is always the live one: compare paths.
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';
  if (path === '/showcase/' ? !canonical.endsWith(path) : canonical !== loc) bad('canonical address differs from the sitemap');
  if (/<meta name="robots"[^>]*noindex/.test(html) || /noindex/.test(res.headers.get('x-robots-tag') || '')) bad('is noindex');

  const ids = new Set();
  const refs = [];
  const visit = (node) => {
    if (Array.isArray(node)) return node.forEach(visit);
    if (!node || typeof node !== 'object') return;
    if (node['@id']) (Object.keys(node).length === 1 ? refs.push(node['@id']) : ids.add(node['@id']));
    if (node['@type'] === 'Question' && !body.includes(node.acceptedAnswer.text.replace(/\s+/g, ' ').trim())) bad(`answer not on the page: ${node.name}`);
    Object.values(node).forEach(visit);
  };
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { visit(JSON.parse(json)); } catch (err) { bad(`structured data does not parse: ${err.message}`); }
  }
  // The website itself is described on the home page.
  for (const ref of refs) if (!ids.has(ref) && !ref.endsWith('/#website')) bad(`structured data points at missing ${ref}`);

  for (const [, , url] of html.matchAll(/<(a|img|link|script)\b[^>]*?\s(?:href|src)="([^"]+)"/g)) {
    const target = new URL(decode(url), base + path);
    if (target.origin === base && !links.has(target.pathname)) links.set(target.pathname, path);
  }
}

for (const [path, from] of links) {
  const res = await fetch(base + path, { redirect: 'manual' });
  if (res.status !== 200 && !path.startsWith('/portal')) problems.push(`${from}: links to ${path}, which answered ${res.status}`);
}

console.log(`${locs.length} pages and ${links.size} internal addresses checked at ${base}`);
problems.forEach((p) => console.log(`  ✗ ${p}`));
if (problems.length) process.exit(1);
console.log('No problems found.');
