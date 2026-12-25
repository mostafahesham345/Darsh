import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { db, isReady } from './firebase.js';
import { defaults } from './defaults.js';
import { useBrandName } from './brand.js';
import { remember } from './cache.js';

const COLLECTION = 'websiteContent';

/*
 * Homepage copy that never said where Darsh is or what it does. The live CMS
 * still holds these exact sentences, so they are swapped for the current default
 * when read. Anything else typed in the admin is shown as written, and saving the
 * section in the admin stores the new wording for good.
 */
const RETIRED_COPY = {
  meta: {
    title: ['Darsh — Software, embedded & automation studio', 'Darsh — Custom software developers, Indianapolis area'],
    description: ['Darsh is a software studio building web apps, embedded systems, and automation for ambitious teams — from the first prototype to production and beyond.', 'Darsh is a custom software company in Fishers, Indiana. We build websites, mobile apps, business software and automation for companies across the Indianapolis area.'],
  },
  hero: {
    badge: ['Software solutions for all software problems', 'Software dev for businesses', 'Custom software developers'],
    sub: ['Darsh is a software studio building web apps, embedded systems, and automation for businesses that need things to actually work — from the first prototype to production and beyond.', 'Darsh builds websites, mobile apps, business software and automation for companies that need things to actually work, from the first prototype to production and beyond.'],
  },
};

const HEADLINE = ['titleLine1', 'titleLine2', 'titleAccent', 'titleSuffix'];
const OLD_HEADLINES = [
  ['Software, built', 'to', 'last', '.'],
  ['Custom software,', 'embedded systems', '& automation', ''],
];

function current(key, data) {
  const section = useBrandName(data);
  const retired = RETIRED_COPY[key];
  if (!retired || !section.fields) return section;
  const fields = { ...section.fields };
  for (const [field, old] of Object.entries(retired)) {
    if (old.includes(String(fields[field] || '').trim())) fields[field] = defaults[key].fields[field];
  }
  // A headline is four fields, so an old one is only replaced as a whole.
  if (key === 'hero' && OLD_HEADLINES.some((old) => HEADLINE.every((f, i) => String(fields[f] || '').trim() === old[i]))) {
    for (const f of HEADLINE) fields[f] = defaults.hero.fields[f];
  }
  return { ...section, fields };
}

export async function getSection(key) {
  if (!isReady()) return defaults[key] ?? null;
  try {
    const snap = await getDoc(doc(db(), COLLECTION, key));
    if (!snap.exists()) return defaults[key] ?? null;
    return current(key, snap.data());
  } catch (err) {
    console.warn(`[content] read failed for ${key}: ${err.message}. Using default.`);
    return defaults[key] ?? null;
  }
}

const readSections = remember(async () => {
  const snaps = await getDocs(collection(db(), COLLECTION));
  // Offline, Firestore can answer with nothing instead of an error. Do not keep that.
  if (snaps.empty && snaps.metadata.fromCache) throw new Error('database unreachable');
  return snaps.docs.map((d) => [d.id, d.data()]);
});

export async function getAllSections() {
  const out = {};
  if (!isReady()) {
    return { ...defaults };
  }
  try {
    // Kept for a minute and cleared on save, so page views do not wait for it.
    for (const [id, data] of await readSections()) out[id] = current(id, data);
  } catch (err) {
    console.warn(`[content] read failed: ${err.message}. Using defaults.`);
  }
  for (const key of Object.keys(defaults)) {
    if (!out[key]) out[key] = defaults[key];
  }
  return out;
}

export async function saveSection(key, data) {
  if (!isReady()) throw new Error('Firebase not initialized — cannot save.');
  const payload = {
    ...data,
    updatedAt: new Date().toISOString(),
  };
  await setDoc(doc(db(), COLLECTION, key), payload);
  readSections.clear();
  return payload;
}

export function sectionKeys() {
  return Object.keys(defaults);
}

export { defaults };
