import { collection, doc, getDoc, getDocs, setDoc } from 'firebase/firestore';
import { db, isReady } from './firebase.js';
import { defaults } from './defaults.js';
import { useBrandName } from './brand.js';

const COLLECTION = 'websiteContent';

/*
 * Homepage copy that never said where Darsh is or what it does. The live CMS
 * still holds these exact sentences, so they are swapped for the current default
 * when read. Anything else typed in the admin is shown as written, and saving the
 * section in the admin stores the new wording for good.
 */
const RETIRED_COPY = {
  meta: {
    title: ['Darsh — Software, embedded & automation studio'],
    description: ['Darsh is a software studio building web apps, embedded systems, and automation for ambitious teams — from the first prototype to production and beyond.'],
  },
  hero: {
    badge: ['Software solutions for all software problems', 'Software dev for businesses'],
    sub: ['Darsh is a software studio building web apps, embedded systems, and automation for businesses that need things to actually work — from the first prototype to production and beyond.'],
  },
};

function current(key, data) {
  const section = useBrandName(data);
  const retired = RETIRED_COPY[key];
  if (!retired || !section.fields) return section;
  const fields = { ...section.fields };
  for (const [field, old] of Object.entries(retired)) {
    if (old.includes(String(fields[field] || '').trim())) fields[field] = defaults[key].fields[field];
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

export async function getAllSections() {
  const out = {};
  if (!isReady()) {
    return { ...defaults };
  }
  try {
    const snaps = await getDocs(collection(db(), COLLECTION));
    snaps.forEach((d) => {
      out[d.id] = current(d.id, d.data());
    });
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
  return payload;
}

export function sectionKeys() {
  return Object.keys(defaults);
}

export { defaults };
