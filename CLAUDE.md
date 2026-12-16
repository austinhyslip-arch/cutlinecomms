# CLAUDE.md

Marketing site for Cutline Communications (cutlinecomms.com), Austin Hyslip's communications consultancy.
Built with Astro as a fully static site. Hosted on Cloudflare Pages, where the domain is also registered.

## Writing rules (apply to every word of copy)

- No em dashes or en dashes, anywhere.
- No "X, Y, and Z" three-part comma lists in sentences. Break them up or use two items.
- Plain, humble, human. No marketing language or buzzwords ("leverage", "synergy", "thought leadership", etc).

## Positioning

- Lead with messaging, ICP work, the message house, brand storytelling, custom websites and content.
- Austin does NOT offer media pitching or media relations as a service. Press releases are writing, plus optional newswire distribution at $200 on top of the wire's own fee. Still no pitching. Past PR results stay in case studies as history.
- Prices live in `src/data/pricing.js` and show on `/pricing/`, the services page, the FAQ and `public/llms.txt`. Keep them in sync.
- Public email is austin@cutlinecomms.com (forwarded by Cloudflare Email Routing). Never put a personal address in the code.

## Facts

- Every number and claim comes from Austin's resume. Don't invent clients, numbers, or pricing.
- Past results came from in-house roles. The site says so on the Work page. Keep it that way.

## Structure

- Design tokens live in `src/styles/global.css`. Use the variables, not raw hex values.
- Brand colors come from the logo: ink `#18191e`, paper `#f8f7f3`, red `#e8492d` (passes AA with ink text).
- `src/components/Logo.astro` is the wordmark, rebuilt in code from the logo files. Set `--logo-bg` on its
  parent to match the background so the cut around the red line reads correctly.
- Contact details and nav live in `src/data/site.js`. Service copy lives in `src/data/services.js`.
- Respect `prefers-reduced-motion`. Test at 375px wide with no horizontal scroll.

## Commands

- `npm run dev` for local development
- `npm run build` outputs the static site to `dist/`

## SEO and AI search

- Austin is a communications consultant, not only a PR consultant. Titles and copy say "communications", with PR as one part.
- Every page passes a full `title` and `description` to `Base.astro`. Titles follow "Keyword phrase | Cutline Communications".
- `Base.astro` outputs site-wide JSON-LD (Organization, Person, WebSite, WebPage) plus any `schema` and `breadcrumbs` a page passes.
- `Faq.astro` outputs FAQPage data. Industry pages output Service data. Case pages output Article data.
- The sitemap comes from `@astrojs/sitemap`. `public/robots.txt` points to it. Pass `noindex` for pages that shouldn't be indexed.
- `public/llms.txt` is a plain summary for AI tools. Update it when pages or facts change.
- `public/images/og.jpg` is the 1200x630 social preview image.
- Client quotes live in `src/data/testimonials.js` and render through `src/components/Testimonial.astro`. Only add a
  quote the person approved word for word. Services, industries and cases opt in with a `testimonials` array of ids. The heading says
  "In their words", not "clients", because John Wilson worked with Austin in-house at Ferrum. Keep `public/llms.txt`
  in sync.
- Case studies live in `src/data/cases.js` and render on `/work/` (short) and `/work/[slug]/` (full).
- Industry pages live in `src/data/industries.js` and render at `/industries/[slug]/`.

## Tracking and legal pages

- `functions/_middleware.js` also 301 redirects www.cutlinecomms.com to cutlinecomms.com. The bare domain is the only
  address: canonical tags, the sitemap, robots.txt, llms.txt and IndexNow all use it.
- Tracking has two modes. `functions/_middleware.js` (a Cloudflare Pages Function) sets `data-region` on `<html>`
  from the visitor's country: `opt-in` for the EU, EEA, UK, Switzerland and unknown countries, `opt-out` everywhere
  else. With no attribute (local preview) the page acts as opt-in. In opt-out regions analytics and marketing start on
  (marketing stays off if the browser sends Global Privacy Control). `public/_routes.json` keeps the function off
  static assets.
- `src/layouts/Base.astro` sets Google Consent Mode to denied by default and defines
  `window.cutlineApplyConsent`, which is the only thing that loads the Google tag (GTM-TTTKVXF4, if analytics or
  marketing is allowed) and Microsoft Clarity (zt4hd0hxdc, if analytics is allowed), then sends Clarity `consentv2`.
  Never add a tracking script that loads outside that function.
- `src/components/CookieBanner.astro` is a small notice: OK and Settings in opt-out regions, Accept, Reject and Choose
  in opt-in regions, where Accept and Reject stay equally prominent. Keep it small. The choice lives
  in localStorage `cutline-consent` as `{ v: 1, analytics, marketing, at }`. Any `[data-cookie-settings]` element
  reopens it (the footer has one). Withdrawing consent clears tracking cookies and reloads. If a new tracker or cookie
  is added, list it on `/cookies/` and update its date.
- `/privacy/`, `/accessibility/`, `/terms/` and `/cookies/` share `src/components/LegalPage.astro`. Their "last updated" dates live in
  `src/data/legal.js`. If a tracking script, host or form is added or removed, update the privacy page and its date.
- Design rules from the Impeccable review (Dec 2026): no italics anywhere (accent words are upright, in red), no glowing
  color blobs, nothing that scrolls or moves on its own (the accessibility statement says so). The red band under the
  homepage hero (`ProofBand.astro`) names where Austin did the work; HeartSciences was a client and the rest were
  in-house roles, so never label it "clients". Impeccable lives in `.claude/skills/impeccable/`. Four SkillDB skills sit beside it (astro-view-transitions, core-web-vitals, case-studies, visual-polish); each opens with project notes that override its original text.
- Design refinement (Dec 2026, Austin approved the look): headlines, numbers and buttons use Atkinson Hyperlegible
  Next (`--font-display`), body stays Inter. Every `.section-head` opens with the logo's cut line (a short red stroke
  overhanging a thin rule). One red accent word per page, in its main headline only. No small labels above headings
  (detail pages get a "back" link through PageHero's `back` prop instead). No pointer spotlights or radial glows.
  Product truth for design work lives in PRODUCT.md.
- IndexNow: `public/b692f73b54944d269ca48907bbccc101.txt` is the key file. Keep it. After a deploy that adds or changes
  pages, run `npm run indexnow` to tell Bing about every URL in the live sitemap.

## Service pages

- Each service in `src/data/services.js` has its own page at `/services/[slug]/` (`src/pages/services/[slug].astro`),
  with its own title, description and FAQ in the same file. Prices on those pages come from `pricing.js` through each
  service's `pricingIds`, so never type a price into a service page. Keep page titles at 60 characters or fewer.

## Insights (blog)

- Articles are Markdown files in `src/content/insights/`, checked by `src/content.config.js`. Each one names the
  `service` it supports, so it shows up on that service page, and lists its `sources`. Every statistic must link to a
  real source in that list. `seoTitle` must stay at 60 characters or fewer.
- After publishing a new article, add it to `public/llms.txt` and run `npm run indexnow` once it's live.
- Unapproved articles wait in `drafts/insights/`, outside `src/`, so they can't be published by accident. See
  `drafts/README.md` for how to publish one.

## Free templates

- Template content lives in `src/data/templates.js`. It builds both the pages at `/templates/[slug]/` and the Word files
  in `public/templates/`. After editing it, run `npm run templates` to rebuild the Word files and commit them.
- Templates are free with no email gate. The site has no forms, and the privacy policy says so.
- The sitemap's last-modified dates come from git history (see `astro.config.mjs`), so they only change when a page's
  files change.

## Booking a call

- The Google Calendar booking link lives in `site.booking` in `src/data/site.js`. Any link with `data-book` and
  `href={site.booking.url}` opens the site's own pop-up (`src/components/BookingDialog.astro`, script in
  `src/scripts/motion.js`). Without JavaScript, the same link just opens Google's page.
- The pop-up frame is ours. The calendar inside is Google's page and can't be restyled.
- The privacy page mentions Google Calendar bookings. Keep it in sync if the booking tool changes.
