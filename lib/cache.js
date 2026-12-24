/**
 * Remember the result of an async read for a short time, so a page view does not
 * wait for the database. Visitors arriving together share one read. `clear()`
 * makes the next call read again, and a read that was already running when
 * clear() was called is not kept. Failures are never kept.
 */
export function remember(read, ms = 60_000) {
  let entry = null;
  function get() {
    if (entry && (entry.until === null || Date.now() < entry.until)) return entry.promise;
    const mine = { until: null, promise: null };
    mine.promise = read().then(
      (value) => { mine.until = Date.now() + ms; return value; },
      (err) => { if (entry === mine) entry = null; throw err; }
    );
    entry = mine;
    return mine.promise;
  }
  get.clear = () => { entry = null; };
  return get;
}
