/**
 * The flyers we hand out, by the label in their QR code
 * (https://joshapproved.com/apps/<app>/?install=1&from=<label>).
 *
 * Every `flyer-…` label is counted. Only the ones listed here are shown by name
 * on /scans/; anything else is added up as "Other flyers", because anyone can
 * type a label into the address bar and we don't print strangers' text.
 */
export const FLYERS = {
  'flyer-climbing': 'Climbing gym',
  'flyer-wod': 'WOD gym',
};
