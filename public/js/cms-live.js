async function watch() {
  const cfg = window.__FIREBASE_WEB__;
  if (!cfg || !cfg.apiKey) return;

  const [{ initializeApp }, { getFirestore, collection, onSnapshot }] = await Promise.all([
    import('https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js'),
    import('https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js'),
  ]);

  const app = initializeApp(cfg);
  const db = getFirestore(app);

  let initial = true;
  onSnapshot(collection(db, 'websiteContent'), () => {
    if (initial) {
      initial = false;
      return;
    }
    // Never throw away something a visitor is typing.
    const typing = [...document.querySelectorAll('form input, form textarea')]
      .some((el) => el === document.activeElement || (el.type !== 'hidden' && el.type !== 'radio' && el.value));
    if (typing) return;
    console.log('[cms-live] content changed, reloading…');
    location.reload();
  });
}

// After the page has loaded and the browser is idle, so it never slows the page.
const start = () => (window.requestIdleCallback || ((fn) => setTimeout(fn, 2000)))(
  () => watch().catch((err) => console.warn('[cms-live] disabled:', err.message))
);
if (document.readyState === 'complete') start();
else window.addEventListener('load', start, { once: true });
