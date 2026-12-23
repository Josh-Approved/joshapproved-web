import assert from 'node:assert/strict';
import { test } from 'node:test';
import { countScan, flyerScan, summarize } from './scans.js';

const PHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 19_0 like Mac OS X) Mobile Safari';
const get = (path, headers = {}, method = 'GET') =>
  new Request(`https://joshapproved.com${path}`, { method, headers: { 'User-Agent': PHONE, ...headers } });
const FLYER = '/apps/free-workout-timer/?install=1&from=flyer-climbing';

test('a flyer scan is counted with its label and app only', () => {
  const rows = [];
  countScan(get(FLYER), 200, { FLYER_SCANS: { writeDataPoint: (r) => rows.push(r) } });
  assert.deepEqual(rows, [{ indexes: ['flyer-climbing'], blobs: ['flyer-climbing', 'free-workout-timer'] }]);
});

test('everything else is not counted', () => {
  assert.equal(flyerScan(get('/apps/free-workout-timer/'), 200), null);
  assert.equal(flyerScan(get('/apps/free-workout-timer/?install=1'), 200), null);
  assert.equal(flyerScan(get('/apps/free-workout-timer/?install=1&from=app-grocery-list'), 200), null);
  assert.equal(flyerScan(get('/apps/free-workout-timer/?from=flyer-climbing'), 200), null);
  assert.equal(flyerScan(get('/apps/free-workout-timer?install=1&from=flyer-climbing'), 308), null);
  assert.equal(flyerScan(get('/apps/nope/?install=1&from=flyer-climbing'), 404), null);
  assert.equal(flyerScan(get(FLYER, {}, 'HEAD'), 200), null);
  assert.equal(flyerScan(get(FLYER, { 'Sec-Purpose': 'prefetch' }), 200), null);
  assert.equal(flyerScan(get(FLYER, { 'User-Agent': 'Mozilla/5.0 (compatible; Googlebot/2.1)' }), 200), null);
});

test('a counter failure never reaches the page', () => {
  assert.doesNotThrow(() => countScan(get(FLYER), 200, {}));
  assert.doesNotThrow(() =>
    countScan(get(FLYER), 200, { FLYER_SCANS: { writeDataPoint: () => { throw new Error('down'); } } }));
});

test('totals split by window, hide unknown labels, and skip test scans', () => {
  const now = Date.parse('2026-12-23T18:00:00Z');
  const rows = [
    { flyer: 'flyer-climbing', day: '2026-12-23', scans: 2 },
    { flyer: 'flyer-climbing', day: '2026-12-10', scans: '3' },
    { flyer: 'flyer-climbing', day: '2026-10-20T00:00:00Z', scans: 4 },
    { flyer: 'flyer-something-rude', day: '2026-12-22', scans: 1 },
    { flyer: 'flyer-test', day: '2026-12-22', scans: 9 },
  ];
  assert.deepEqual(summarize(rows, now), [
    { name: 'Climbing gym', week: 2, month: 5, all: 9 },
    { name: 'WOD gym', week: 0, month: 0, all: 0 },
    { name: 'Other flyers', week: 1, month: 1, all: 1 },
  ]);
  assert.deepEqual(summarize(rows, now, true).at(-1), { name: 'Test scans', week: 9, month: 9, all: 9 });
});
