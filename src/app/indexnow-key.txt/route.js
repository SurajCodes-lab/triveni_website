// IndexNow key file — served at https://www.trivenicabs.in/indexnow-key.txt
//
// IndexNow (used by Bing and Yandex) verifies ownership by fetching this file and
// checking it contains the key you sign submissions with. Generate a key ONCE
// (8–32 hex chars, e.g. `openssl rand -hex 16`) and set it as INDEXNOW_KEY in the
// deploy environment. The submission script (scripts/indexnow-submit.mjs) points
// keyLocation here, so this fixed filename is fine — the key need not be the
// filename when keyLocation is supplied.
//
// Until INDEXNOW_KEY is set this returns 404, which is harmless (IndexNow simply
// stays inactive). This is a scaffold: the business provides the key and the
// deploy step calls the submission script with the changed URLs.
export const dynamic = 'force-static';

export function GET() {
  const key = process.env.INDEXNOW_KEY || '';
  if (!key) {
    return new Response('IndexNow key not configured (set INDEXNOW_KEY).', { status: 404 });
  }
  return new Response(key, {
    headers: { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'public, max-age=86400' },
  });
}
