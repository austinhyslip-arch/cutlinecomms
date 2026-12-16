# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: founders, CEOs and marketing leads at AI companies in healthcare and finance, usually
startups to growth stage, whose product is ahead of how they explain it. They arrive from LinkedIn,
Contra, Clutch, referrals or search, skim to judge whether Austin has done this for companies like
theirs, then book a 30 minute call or email.

Also primary (confirmed by Austin, December 2026): hiring managers looking at Austin for senior
in-house content, communications or product marketing roles. They read the site as a portfolio and
check the work, the numbers and the quotes against his resume.

## Product Purpose

Cutline Communications is Austin Hyslip's one-person consultancy. He writes the messaging for a
company that is hard to explain, then turns it into the website, content, executive writing and
sales materials that carry it. Success is a booked call from a fitting company, or an interview
request from a hiring manager.

## Positioning

A former TV news anchor and reporter who then built communications functions from zero inside
healthcare AI, fintech and banking companies. He has done the job in-house, not only advised on
it, and he writes everything himself. No agency layer and no media pitching.

## Operating Context

- Visitors decide in a few minutes, often on a phone, often after seeing a LinkedIn post or profile.
- Primary action: book a call through the Google Calendar pop-up. Secondary: email
  austin@cutlinecomms.com.
- Pricing is public (see src/data/pricing.js), including a $200 newswire distribution add-on.
- The site also has an Insights blog, free templates, service pages and industry pages.

## Capabilities and Constraints

- Astro static site on Cloudflare Pages. Deploys on push to the working branch.
- Consent-gated analytics (GTM and Clarity) with US opt-out and EU/UK opt-in modes. Don't break
  the cookie banner or `window.cutlineApplyConsent`.
- SEO and AI crawlability are in place (JSON-LD, sitemap, llms.txt, IndexNow). Keep page titles,
  one h1 per page, and URLs stable.
- Austin does not offer media pitching.

## Brand Commitments

- Name: Cutline Communications. Keep the current wordmark (heavy lowercase "cutline" with a red
  line cutting through it, and "COMMUNICATIONS" underneath) exactly as it is.
- Keep the current headshot of Austin.
- Red stays inside the logo. Elsewhere, color is open to change.
- Voice: plain, humble and human. No em dashes, no three-part comma lists, no marketing language
  or buzzwords.
- Design rules already agreed: no italics anywhere, no glow effects, nothing that moves on its own.
- Austin does not want the site to look like a template, to be loud, or to lean on a theme so hard
  that it feels like a costume.

## Evidence on Hand

- Resume facts only (the numbers in src/pages/index.astro stats and src/data/cases.js).
- Two approved testimonials, word for word, in src/data/testimonials.js: John Wilson (Ferrum
  Health) and David Hilderbrand (HeartSciences, Nasdaq: HSCS).
- HeartSciences was a client. Ferrum Health, Feedzai, Arvest Bank, Mercy, Advanced Family Medicine
  and Nexstar were in-house or staff roles. Never call them clients.
- Writing samples in src/data/samples.js, and published Insights posts.
- Not on hand, so never invent: other client names or logos, client counts, more quotes, awards,
  or results beyond the resume.

## Product Principles

- Show the work, don't describe it. A real rewrite or a real number beats any claim.
- Sound like one person, because it is one person.
- Every number has to trace back to the resume or an approved quote.
- Make it easy for a busy visitor to decide in minutes, and easy to book.

## Accessibility & Inclusion

WCAG 2.1 AA: visible focus, AA contrast, semantic HTML, reduced motion respected, no sideways
scroll at 375px.
