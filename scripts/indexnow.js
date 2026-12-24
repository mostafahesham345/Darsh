/*
 * Tell Bing and the other IndexNow search engines that pages changed.
 * Google does not take part; use Search Console for Google.
 *
 *   npm run indexnow -- /services/inventory-management /faq
 *
 * List only pages that were added, changed or removed. Needs INDEXNOW_KEY (8 to
 * 128 letters, digits or dashes) set to the same value here and on the server,
 * which then serves it at /<key>.txt.
 */
const key = process.env.INDEXNOW_KEY || '';
const origin = (process.env.SITE_URL || 'https://www.d-arsh.com').replace(/\/+$/, '');
const paths = process.argv.slice(2);

if (!/^[A-Za-z0-9-]{8,128}$/.test(key) || !paths.length || paths.some((p) => !p.startsWith('/'))) {
  console.error('Usage: INDEXNOW_KEY=<key> npm run indexnow -- /changed-page [/another-page]');
  process.exit(1);
}

const keyLocation = `${origin}/${key}.txt`;
const served = await fetch(keyLocation).then((r) => (r.ok ? r.text() : ''));
if (served.trim() !== key) {
  console.error(`The key is not being served at ${keyLocation}. Set INDEXNOW_KEY on the server first.`);
  process.exit(1);
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(origin).host, key, keyLocation, urlList: paths.map((p) => origin + p) }),
});
console.log(`IndexNow answered ${res.status} for ${paths.length} page(s). 200 and 202 mean received, not indexed.`);
process.exit(res.ok ? 0 : 1);
