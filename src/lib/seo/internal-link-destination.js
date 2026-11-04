import destinations from '@/generated/link-destinations.json';

/** Preserve query/fragment and object-form Next hrefs while removing a known hop. */
export function internalLinkDestination(href) {
  if (href && typeof href === 'object') {
    if (typeof href.pathname !== 'string') return href;
    const pathname = internalLinkDestination(href.pathname);
    return pathname === href.pathname ? href : { ...href, pathname };
  }
  if (typeof href !== 'string' || !href || href.startsWith('#') || href.startsWith('?')) return href;
  let value = href;
  if (/^(?:https?:)?\/\//i.test(value)) {
    try {
      const url = new URL(value, 'https://www.trivenicabs.in');
      if (!['www.trivenicabs.in', 'trivenicabs.in'].includes(url.hostname)) return href;
      value = url.pathname + url.search + url.hash;
    } catch { return href; }
  }
  if (!value.startsWith('/')) return href;
  const at = value.search(/[?#]/);
  const rawPath = at < 0 ? value : value.slice(0, at);
  const suffix = at < 0 ? '' : value.slice(at);
  const pathname = rawPath.replace(/\/$/, '') || '/';
  let decoded = pathname;
  try { decoded = decodeURI(pathname); } catch { /* preserve malformed caller input */ }
  const target = destinations[pathname] || destinations[decoded];
  return target ? target + suffix : href;
}
