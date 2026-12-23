# Privacy

`joshapproved.com` is a static marketing site. It serves HTML, CSS, fonts, and SVG assets. There is no tracking pixel, no ad network, no third-party analytics, and no cookie banner because there are no cookies to ask about.

## What we collect

Nothing about you. The site runs no JavaScript that talks to a server we control.

We do count one thing: how many times the QR code on a printed flyer is scanned. Each scan adds one row with the flyer's name, the app it advertises, and the time. It does not include your IP address, device, location, or anything else that could identify you, so it counts scans, not people. Cloudflare stores the rows for us and deletes them after three months. The code is in `worker/scans.js`, and the totals are public at `joshapproved.com/scans/`.

## What the app stores see

Links from this site to the App Store and Google Play carry a label naming the page, app, or flyer the link came from. Apple and Google use it to show us totals, such as how many downloads a flyer led to. The label never names a person, and we don't see who downloaded what.

## What our host sees

The site is served by Cloudflare. Like any web host, Cloudflare logs incoming requests at the edge (IP, user-agent, URL) for abuse mitigation and DDoS protection. We do not look at those logs and do not use them for advertising or product analytics. See Cloudflare's privacy policy for their retention defaults.

## What individual apps collect

Each app linked from this site has its own privacy policy in its own repository. Most collect nothing. The badge on the listing tells you what the app talks to, if anything.

## Contact

If you spot a privacy issue with the site, email `info@joshapproved.com`.
