// IndexNow submission — ping Bing/Yandex that specific URLs were added, updated or
// removed, so they recrawl fast. Run this AFTER a successful production deploy,
// with only the URLs that actually changed (never the whole sitemap every build —
// that is what IndexNow explicitly asks you not to do).
//
//   INDEXNOW_KEY=<key> node scripts/indexnow-submit.mjs https://www.trivenicabs.in/agra-to-kasauli ...
//   INDEXNOW_KEY=<key> node scripts/indexnow-submit.mjs --file changed-urls.txt
//
// The key must match what /indexnow-key.txt serves (same INDEXNOW_KEY env var).
// Setup: generate a key once (`openssl rand -hex 16`), set INDEXNOW_KEY in the
// deploy env, then have the deploy wire the changed-URL list into this script.
import fs from 'node:fs';

const HOST = 'www.trivenicabs.in';
const KEY = process.env.INDEXNOW_KEY;
const KEY_LOCATION = `https://${HOST}/indexnow-key.txt`;
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_PER_REQUEST = 10000; // IndexNow's documented per-request cap

function collectUrls() {
  const args = process.argv.slice(2);
  const fileIdx = args.indexOf('--file');
  if (fileIdx !== -1 && args[fileIdx + 1]) {
    return fs.readFileSync(args[fileIdx + 1], 'utf8').split(/\r?\n/).map((s) => s.trim()).filter(Boolean);
  }
  return args.filter((a) => a.startsWith('http'));
}

async function main() {
  if (!KEY) {
    console.error('INDEXNOW_KEY is not set — aborting (IndexNow stays inactive).');
    process.exit(1);
  }
  const urls = [...new Set(collectUrls())].filter((u) => u.includes(HOST));
  if (!urls.length) {
    console.error('No on-host URLs to submit. Pass changed URLs or --file <path>.');
    process.exit(1);
  }
  for (let i = 0; i < urls.length; i += MAX_PER_REQUEST) {
    const batch = urls.slice(i, i + MAX_PER_REQUEST);
    const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: batch };
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'content-type': 'application/json; charset=utf-8' },
      body: JSON.stringify(body),
    });
    const text = await res.text().catch(() => '');
    console.log(`IndexNow submitted ${batch.length} URL(s) -> HTTP ${res.status} ${text}`);
    if (res.status >= 400) process.exit(1);
  }
}

main().catch((e) => { console.error('IndexNow submission failed:', e.message); process.exit(1); });
