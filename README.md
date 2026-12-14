# cutlinecomms.com

The site for Cutline Communications. Static Astro site, deployed on Cloudflare Pages.

## Run it locally

```
npm install
npm run dev
```

## Deploy on Cloudflare Pages

1. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git.
2. Pick the `cutlinecomms` repo and the `main` branch.
3. Framework preset: Astro. Build command `npm run build`. Output directory `dist`.
4. After the first deploy, open the project > Custom domains > add `cutlinecomms.com` and `www.cutlinecomms.com`.
   Because the domain is already on Cloudflare, the DNS records are created for you.

## Email

The site uses austin@cutlinecomms.com. Set it up for free under the domain's Email > Email Routing in Cloudflare,
and forward it to your personal inbox. To change the address, edit `src/data/site.js`.
