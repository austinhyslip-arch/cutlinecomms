# CLAUDE.md

Marketing site for Cutline Communications (cutlinecomms.com), Austin Hyslip's communications consultancy.
Built with Astro as a fully static site. Hosted on Cloudflare Pages, where the domain is also registered.

## Writing rules (apply to every word of copy)

- No em dashes or en dashes, anywhere.
- No "X, Y, and Z" three-part comma lists in sentences. Break them up or use two items.
- Plain, humble, human. No marketing language or buzzwords ("leverage", "synergy", "thought leadership", etc).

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
