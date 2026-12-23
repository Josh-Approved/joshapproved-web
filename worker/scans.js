/**
 * Flyer scan counts.
 *
 * A flyer's QR code opens an app page with ?install=1&from=flyer-<name>. When
 * that page is served we record one row: the flyer's label and the app's slug.
 * Cloudflare adds the time. No IP address, device, location or identifier is
 * stored, so the counts are scans, never people. Labels that don't start with
 * `flyer-` (taps from inside our apps, for example) are not counted.
 *
 * Rows live in Cloudflare's Workers Analytics Engine, which drops them after
 * three months. /scans/ shows the totals.
 */
import { FLYERS } from './flyers.js';

const DAY = 24 * 60 * 60 * 1000;
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|curl|wget|python|headless/i;

/** Same rule as campaignToken() in src/data/campaigns.ts. */
function label(raw) {
  return String(raw ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30);
}

/** The scan this request represents, or null when it isn't one. */
export function flyerScan(request, status) {
  if (request.method !== 'GET' || status !== 200) return null;
  const url = new URL(request.url);
  const app = url.pathname.match(/^\/apps\/([a-z0-9-]+)\/$/)?.[1];
  if (!app || !url.searchParams.has('install')) return null;
  const flyer = label(url.searchParams.get('from'));
  if (!flyer.startsWith('flyer-')) return null;
  const purpose = request.headers.get('Sec-Purpose') || request.headers.get('Purpose') || '';
  if (/prefetch|preview/i.test(purpose)) return null;
  const agent = request.headers.get('User-Agent') || '';
  if (!agent || BOT.test(agent)) return null;
  return { flyer, app };
}

/** Record a scan. Counting must never get in the way of serving the page. */
export function countScan(request, status, env) {
  try {
    const scan = flyerScan(request, status);
    if (!scan) return;
    env.FLYER_SCANS?.writeDataPoint({ indexes: [scan.flyer], blobs: [scan.flyer, scan.app] });
  } catch {
    // Losing a count is fine; losing the page is not.
  }
}

/**
 * Totals per flyer from daily rows: [{ name, week, month, all }]. Scans labelled
 * `flyer-test…` are left out unless asked for (/scans/?test=1), so checking that
 * the counter works never changes the real numbers.
 */
export function summarize(rows, now = Date.now(), showTests = false) {
  const totals = new Map(Object.values(FLYERS).map((name) => [name, { name, week: 0, month: 0, all: 0 }]));
  for (const row of rows) {
    const isTest = String(row.flyer).startsWith('flyer-test');
    if (isTest && !showTests) continue;
    const name = isTest ? 'Test scans' : Object.hasOwn(FLYERS, row.flyer) ? FLYERS[row.flyer] : 'Other flyers';
    if (!totals.has(name)) totals.set(name, { name, week: 0, month: 0, all: 0 });
    const total = totals.get(name);
    const scans = Number(row.scans) || 0;
    const age = now - Date.parse(`${String(row.day).slice(0, 10)}T00:00:00Z`);
    total.all += scans;
    if (age < 30 * DAY) total.month += scans;
    if (age < 7 * DAY) total.week += scans;
  }
  return [...totals.values()];
}

function table(totals) {
  const rows = totals
    .map((t) => `<tr><th scope="row">${t.name}</th><td>${t.week}</td><td>${t.month}</td><td>${t.all}</td></tr>`)
    .join('');
  return `<table><thead><tr><th scope="col">Flyer</th><th scope="col">7 days</th><th scope="col">30 days</th><th scope="col">90 days</th></tr></thead><tbody>${rows}</tbody></table>`;
}

/** Fill the /scans/ page's table in with the current totals. */
export async function renderScans(page, env, showTests = false) {
  let html;
  try {
    const result = await env.ANALYTICS_SQL.query({
      query:
        'SELECT blob1 AS flyer, toDate(timestamp) AS day, COUNT(*) AS scans ' +
        'FROM events.analyticsEngine.flyer_scans WHERE timestamp >= $start ' +
        'GROUP BY flyer, day ORDER BY day DESC LIMIT 5000',
      params: { start: new Date(Date.now() - 90 * DAY).toISOString() },
    });
    html = table(summarize(result.data, Date.now(), showTests));
  } catch (error) {
    console.error('flyer scan query failed', error?.message);
    html = '<p>The counts aren\'t available right now. That happens when no flyer has been scanned in 90 days, or when Cloudflare can\'t answer. Try again in a minute.</p>';
  }
  const filled = new HTMLRewriter()
    .on('#scan-counts', { element: (el) => el.setInnerContent(html, { html: true }) })
    .transform(page);
  const res = new Response(filled.body, filled);
  res.headers.set('Cache-Control', 'no-store');
  res.headers.delete('ETag');
  return res;
}
