/*
 * Draft websites shown to a business before it buys: /drafts/<slug>.
 *
 * One HTML file each, gzipped and split across Firestore documents (1 MiB limit
 * per document). Every file is signed with SESSION_SECRET. The database is
 * reached with the public web config, so a record alone proves nothing: a page
 * that was not uploaded through the admin fails the check and is never served.
 *
 * Drafts can also ship with the code: drafts/<slug>.html, listed in
 * drafts/index.json. An admin upload at the same address wins over the file.
 * `sample` in the index marks a made-up business and names its trade.
 */
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { gzipSync, gunzipSync } from 'node:zlib';
import { collection, deleteDoc, doc, getDoc, getDocs, increment, setDoc, updateDoc } from 'firebase/firestore';
import { db, isReady } from './firebase.js';

export const MAX_BYTES = 4 * 1024 * 1024;
const PART = 900_000;
const META = 'site_drafts';
const PARTS = 'site_draft_parts';
const production = () => process.env.NODE_ENV === 'production';

/* Drafts that ship with the code, read once at startup. */
const shipped = new Map();
try {
  const dir = new URL('../drafts/', import.meta.url);
  for (const [slug, d] of Object.entries(JSON.parse(readFileSync(new URL('index.json', dir), 'utf8')))) {
    try {
      const html = readFileSync(new URL(`${slug}.html`, dir), 'utf8');
      shipped.set(slug, { slug, business: d.business, sample: d.sample, html, bytes: Buffer.byteLength(html), updatedAt: d.updatedAt });
    } catch (err) { console.warn(`[drafts] ${slug}:`, err.message); }
  }
} catch (err) { console.warn('[drafts] index:', err.message); }

/* Without a database (local work and tests) drafts live in memory. */
const memory = new Map();
const store = {
  async get(c, id) {
    if (!isReady()) return structuredClone(memory.get(`${c}/${id}`)) || null;
    const s = await getDoc(doc(db(), c, id));
    return s.exists() ? s.data() : null;
  },
  async set(c, id, data) { if (!isReady()) memory.set(`${c}/${id}`, structuredClone(data)); else await setDoc(doc(db(), c, id), data); },
  async del(c, id) { if (!isReady()) memory.delete(`${c}/${id}`); else await deleteDoc(doc(db(), c, id)); },
  async list(c) {
    if (!isReady()) return [...memory].filter(([k]) => k.startsWith(`${c}/`)).map(([k, v]) => ({ ...v, slug: k.slice(c.length + 1) }));
    return (await getDocs(collection(db(), c))).docs.map((d) => ({ ...d.data(), slug: d.id }));
  },
};

export function draftsProblem() {
  if (production() && !process.env.SESSION_SECRET) return 'SESSION_SECRET is not set on the server, so drafts cannot be signed safely.';
  if (production() && !isReady()) return 'The database is not connected, so drafts cannot be saved.';
  return null;
}

export const slugify = (s) => String(s || '').normalize('NFKD').replace(/[\u0300-\u036f'’]/g, '').toLowerCase()
  .replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60).replace(/-+$/, '');
export const isSlug = (s) => typeof s === 'string' && /^[a-z0-9](?:[a-z0-9-]{0,58}[a-z0-9])?$/.test(s);

const sign = (slug, m, packed) => createHmac('sha256', `drafts:${process.env.SESSION_SECRET || 'dev-only-change-me'}`)
  .update(JSON.stringify([slug, m.business, m.version, m.parts])).update('\n').update(packed).digest('hex');

/* Things that will not work inside the locked-down draft frame. */
export function lint(html) {
  const out = [];
  if (/<(?:script|img|iframe|source|video|audio)\b[^>]*\ssrc\s*=\s*["']?(?:https?:)?\/\//i.test(html)
    || /<link\b[^>]*\shref\s*=\s*["']?(?:https?:)?\/\//i.test(html)
    || /@import\s+(?:url\()?["']?(?:https?:)?\/\//i.test(html) || /url\(\s*["']?(?:https?:)?\/\//i.test(html)) {
    out.push('It loads pictures, fonts or code from another website. Those are blocked, so parts may look wrong.');
  }
  if (/\b(?:localStorage|sessionStorage|indexedDB)\b|document\.cookie/.test(html)) out.push('It uses browser storage, which is blocked. Some buttons may not work.');
  if (!/<meta\b[^>]*name\s*=\s*["']?viewport/i.test(html)) out.push('It has no phone setting (viewport), so it may look tiny on phones.');
  return out;
}

export async function saveDraft({ slug, business, html, replace }) {
  const old = await store.get(META, slug);
  if ((old || shipped.has(slug)) && !replace) return { error: 'exists' };
  const packed = gzipSync(html, { level: 9 }).toString('base64');
  const parts = Math.ceil(packed.length / PART);
  const meta = {
    business, version: randomBytes(8).toString('hex'), parts, bytes: Buffer.byteLength(html),
    createdAt: old?.createdAt || new Date().toISOString(), updatedAt: new Date().toISOString(),
    opens: Number(old?.opens) || 0, lastOpenedAt: old?.lastOpenedAt || null,
  };
  meta.sig = sign(slug, meta, packed);
  // Parts first: the page switches to the new file only once all of it is saved.
  await Promise.all(Array.from({ length: parts }, (_, i) => store.set(PARTS, `${slug}.${meta.version}.${i}`, { data: packed.slice(i * PART, (i + 1) * PART) })));
  await store.set(META, slug, meta);
  if (old) await dropParts(slug, old);
  return { meta };
}

async function dropParts(slug, m) {
  const n = Math.min(Number(m.parts) || 0, 20);
  await Promise.all(Array.from({ length: n }, (_, i) => store.del(PARTS, `${slug}.${m.version}.${i}`).catch(() => {})));
}

const cache = new Map(); // newest few drafts, by slug + version

/** The uploaded draft if there is a good one, otherwise the one shipped with the code. */
export async function loadDraft(slug) {
  if (!isSlug(slug)) return null;
  const own = shipped.get(slug);
  const found = own && { slug, business: own.business, sample: own.sample, html: own.html };
  if (!found) return loadUploaded(slug);
  try { return (await loadUploaded(slug)) || found; } catch (err) { console.warn('[drafts] load:', err.message); return found; }
}

/** The uploaded draft, only if its signature is right. */
async function loadUploaded(slug) {
  if (draftsProblem()) return null;
  const m = await store.get(META, slug);
  if (!m || typeof m.sig !== 'string' || !(m.parts >= 1 && m.parts <= 8)) return null;
  const key = `${slug}.${m.version}.${m.sig}.${m.business}`;
  let html = cache.get(key);
  if (!html) {
    const list = await Promise.all(Array.from({ length: m.parts }, (_, i) => store.get(PARTS, `${slug}.${m.version}.${i}`)));
    if (list.some((p) => typeof p?.data !== 'string')) return null;
    const packed = list.map((p) => p.data).join('');
    const want = Buffer.from(sign(slug, m, packed)); const got = Buffer.from(m.sig);
    if (want.length !== got.length || !timingSafeEqual(want, got)) { console.warn(`[drafts] bad signature: ${slug}`); return null; }
    html = gunzipSync(Buffer.from(packed, 'base64'), { maxOutputLength: MAX_BYTES + 1024 }).toString('utf8');
    cache.set(key, html);
    if (cache.size > 6) cache.delete(cache.keys().next().value);
  }
  return { slug, business: m.business, html };
}

export async function listDrafts() {
  let saved = []; let failed = null;
  try { saved = (await store.list(META)).filter((d) => isSlug(d.slug)); } catch (err) { failed = err; }
  // A record without a signature only counts opens of a shipped draft.
  const uploaded = saved.filter((d) => d.sig);
  const fromCode = [...shipped.values()].filter((s) => !uploaded.some((d) => d.slug === s.slug)).map(({ html, ...s }) => {
    const n = saved.find((d) => d.slug === s.slug);
    return { ...s, shipped: true, opens: Number(n?.opens) || 0, lastOpenedAt: n?.lastOpenedAt || null };
  });
  const drafts = [...uploaded, ...fromCode].sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)));
  return { drafts, failed };
}

export async function deleteDraft(slug) {
  const m = await store.get(META, slug);
  if (!m) return;
  await store.del(META, slug);
  await dropParts(slug, m);
}

export async function countOpen(slug) {
  const at = new Date().toISOString();
  if (isReady()) {
    const seen = { opens: increment(1), lastOpenedAt: at };
    return shipped.has(slug) ? setDoc(doc(db(), META, slug), seen, { merge: true }) : updateDoc(doc(db(), META, slug), seen);
  }
  if (shipped.has(slug) && !memory.has(`${META}/${slug}`)) memory.set(`${META}/${slug}`, { opens: 0 });
  const m = memory.get(`${META}/${slug}`);
  if (m) Object.assign(m, { opens: m.opens + 1, lastOpenedAt: at });
}
