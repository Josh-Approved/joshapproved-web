/**
 * Campaign labels on our own store links, so the App Store and Google Play can
 * count how many installs each of our surfaces sends (plan item 0 of
 * josh-approved-docs/strategy/grocery-list-growth-2026-12.md).
 *
 * These are the stores' own aggregate counts: a label names the page or app the
 * tap came from, never the person. Apple reports a campaign once it has 5 or
 * more first-time downloads; Google Play shows UTM-tagged installs in its
 * acquisition reports. Nothing is logged here; the one thing we count ourselves is
 * scans of printed flyers (worker/scans.js).
 *
 * Apple needs two values: `pt` (the account's provider token, the same for every
 * app) and `ct` (the campaign). The provider token is read off App Store Connect
 * (Apps, Analytics, Acquisition, Campaigns, "Generate a campaign link"). It is part
 * of every public campaign link, not a secret.
 */
export const APPLE_PROVIDER_TOKEN = '128837097';

/** A campaign label both stores accept: lowercase letters, digits and hyphens, at most 30 characters. */
export function campaignToken(raw: string | null | undefined, fallback = 'site'): string {
  const t = String(raw ?? '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30);
  return t || fallback;
}

/** An App Store URL with Apple's campaign parameters, or the URL unchanged when the provider token is unset. */
export function appStoreCampaignUrl(url: string, campaign: string): string {
  if (!APPLE_PROVIDER_TOKEN) return url;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}pt=${APPLE_PROVIDER_TOKEN}&ct=${campaignToken(campaign)}&mt=8`;
}

/** A Google Play URL (https or market://) with a UTM install referrer. */
export function playCampaignUrl(url: string, campaign: string, medium = 'site'): string {
  const referrer = `utm_source=joshapproved.com&utm_medium=${campaignToken(medium)}&utm_campaign=${campaignToken(campaign)}`;
  const sep = url.includes('?') ? '&' : '?';
  return `${url}${sep}referrer=${encodeURIComponent(referrer)}`;
}
