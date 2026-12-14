// Tells Bing (and other IndexNow search engines) about every page in the live sitemap.
// Run after a deploy with new or changed pages: npm run indexnow
// The key file lives at public/<key>.txt so the search engines can confirm the site is ours.
const host = 'cutlinecomms.com';
const key = 'b692f73b54944d269ca48907bbccc101';

const sitemap = await (await fetch(`https://${host}/sitemap-0.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});

console.log(`Sent ${urlList.length} URLs. IndexNow answered ${res.status} ${res.statusText}`);
if (!res.ok) console.log(await res.text());
