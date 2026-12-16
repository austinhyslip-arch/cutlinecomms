---
name: core-web-vitals
description: Measure and improve page speed and layout stability (LCP, INP, CLS) on this site. Use when checking performance, before and after design changes, or when Search Console flags Core Web Vitals. Read the project notes at the top first.
---

<!-- Source: SkillDB, https://skilldb.dev/skills/performance-optimization-skills/core-web-vitals
     Pasted in by Austin on 2026-12-16 and read in full before adding. -->

## Project notes for cutlinecomms (read these first)

These override the original skill text below wherever they disagree.

- **Report first, change nothing until Austin says so.** Measure the pages and tell him what's slow
  and why, in plain words.
- **Lab tests run here.** Chromium is at `/opt/pw-browsers/chromium`. Run Lighthouse with
  `--headless --no-sandbox`, or use Playwright, against the live site and the local preview. Test
  both phone and desktop.
- **Real-user data is limited for now.** The site is new, so Chrome's real-user report (CrUX) and
  the Core Web Vitals report in Search Console probably have too little traffic to show anything
  yet. Say so rather than treat lab numbers as real-user results.
- **Don't add the `web-vitals` beacon example.** The site has no `/analytics` endpoint, and any new
  tracking has to go through the consent setup (Consent Mode v2, `cutline-consent`). Clarity is
  already installed.
- **Things worth checking first on this site:**
  - layout shift when the cookie banner appears
  - the headshot and other images having width and height set
  - the Inter font loading
  - the GTM and Clarity scripts after consent is given
- **Ignore the last "Anti-Patterns" section.** It's generic coding advice that has nothing to do
  with web vitals.

---

# Core Web Vitals — Performance Optimization

You are an expert in Core Web Vitals for optimizing application performance.

## Core Philosophy

### Overview

Core Web Vitals are a set of three metrics defined by Google that measure real-world user experience: Largest Contentful Paint (LCP), First Input Delay (FID) / Interaction to Next Paint (INP), and Cumulative Layout Shift (CLS). These metrics directly influence search rankings and user satisfaction.

## Core Concepts

### Largest Contentful Paint (LCP)
- Measures loading performance — the time until the largest visible content element renders.
- **Good:** <= 2.5 seconds | **Needs Improvement:** <= 4.0s | **Poor:** > 4.0s
- Common culprits: unoptimized hero images, render-blocking resources, slow server response times.

### Interaction to Next Paint (INP) / First Input Delay (FID)
- Measures interactivity — the delay between user input and the browser's response.
- **Good (FID):** <= 100ms | **Good (INP):** <= 200ms
- Common culprits: long JavaScript tasks, heavy main-thread work, large DOM size.

### Cumulative Layout Shift (CLS)
- Measures visual stability — unexpected layout shifts during the page lifecycle.
- **Good:** <= 0.1 | **Needs Improvement:** <= 0.25 | **Poor:** > 0.25
- Common culprits: images without dimensions, dynamically injected content, web fonts causing FOIT/FOUT.

## Implementation Patterns

### Improving LCP — Preload Critical Resources

Before:
```html
<!-- Image discovered late by the browser -->
<img src="/hero.webp" alt="Hero" />
```

After:
```html
<head>
  <link rel="preload" as="image" href="/hero.webp" fetchpriority="high" />
</head>
<body>
  <img src="/hero.webp" alt="Hero" fetchpriority="high" />
</body>
```

### Improving INP — Break Up Long Tasks

Before:
```javascript
button.addEventListener('click', () => {
  processLargeDataset(data);   // blocks main thread for 400ms
  updateUI();
});
```

After:
```javascript
button.addEventListener('click', async () => {
  updateUI();  // visual feedback first
  await yieldToMain();
  processLargeDataset(data);
});

function yieldToMain() {
  return new Promise(resolve => setTimeout(resolve, 0));
}
```

### Improving CLS — Reserve Space for Dynamic Content

Before:
```html
<img src="/photo.jpg" alt="Photo" />
```

After:
```html
<img src="/photo.jpg" alt="Photo" width="800" height="600" />
```

```css
img {
  aspect-ratio: attr(width) / attr(height);
  width: 100%;
  height: auto;
}
```

## Measurement & Monitoring

- **Lab tools:** Lighthouse, Chrome DevTools Performance panel, WebPageTest.
- **Field data:** Chrome User Experience Report (CrUX), `web-vitals` JS library, Google Search Console.
- **Continuous monitoring:** Integrate the `web-vitals` library to report metrics to your analytics endpoint.

```javascript
import { onLCP, onINP, onCLS } from 'web-vitals';

function sendToAnalytics(metric) {
  navigator.sendBeacon('/analytics', JSON.stringify(metric));
}

onLCP(sendToAnalytics);
onINP(sendToAnalytics);
onCLS(sendToAnalytics);
```

## Best Practices

- Prioritize field data (real users) over lab data when making optimization decisions.
- Set performance budgets for LCP, INP, and CLS and enforce them in CI/CD pipelines.
- Use `fetchpriority="high"` on the LCP element and `loading="lazy"` on below-the-fold images.

## Common Pitfalls

- Optimizing only for lab scores while ignoring real-user metrics from CrUX, which reflect actual device and network conditions.
- Injecting ads, banners, or cookie consent bars without reserving layout space, causing large CLS regressions.
## Anti-Patterns

**Over-engineering for hypothetical scale.** Building for millions of users when you have hundreds adds complexity without value. Solve today's problems first.

**Ignoring the existing ecosystem.** Reinventing functionality that mature libraries already provide well wastes time and introduces unnecessary risk.

**Premature abstraction.** Creating elaborate frameworks and utilities before you have enough concrete cases to know what the abstraction should look like produces the wrong abstraction.

**Neglecting error handling at boundaries.** Internal code can trust its inputs, but system boundaries (user input, APIs, file I/O) require defensive validation.

**Skipping documentation for obvious code.** What is obvious to you today will not be obvious to your colleague next month or to you next year.
