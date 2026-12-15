// Cloudflare Pages middleware. Redirects www to the bare domain, and tags every HTML page with the visitor's privacy region so the consent script in
// src/layouts/Base.astro knows which mode to use:
//   data-region="opt-in"   EU, EEA, UK and Switzerland. Nothing tracks until the visitor says yes.
//   data-region="opt-out"  Everywhere else, including the US. Analytics runs by default and can be turned off.
// If this function doesn't run (local preview, an outage), the page has no data-region and falls back to opt-in.

const OPT_IN = new Set([
  // EU
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT',
  'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
  // Rest of the EEA, the UK and Switzerland
  'IS', 'LI', 'NO', 'GB', 'CH',
]);

export async function onRequest(context) {
  // One address for the whole site. www.cutlinecomms.com permanently redirects to cutlinecomms.com, which is what
  // the canonical tags, the sitemap and IndexNow use.
  const url = new URL(context.request.url);
  if (url.hostname === 'www.cutlinecomms.com') {
    url.hostname = 'cutlinecomms.com';
    return Response.redirect(url.toString(), 301);
  }

  const response = await context.next();
  const type = response.headers.get('content-type') || '';
  if (!type.includes('text/html')) return response;

  const country = context.request.cf?.country || '';
  // Unknown country ("XX" or missing) gets the stricter mode.
  const region = country && country !== 'XX' && !OPT_IN.has(country) ? 'opt-out' : 'opt-in';

  const tagged = new HTMLRewriter()
    .on('html', {
      element(el) {
        el.setAttribute('data-region', region);
      },
    })
    .transform(response);

  // The page now differs by visitor, so shared caches must not hand one visitor's copy to another.
  const out = new Response(tagged.body, tagged);
  out.headers.set('Cache-Control', 'private, no-cache');
  return out;
}
