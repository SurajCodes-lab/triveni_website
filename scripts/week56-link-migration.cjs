// Run after a completed build. Generate client-safe final destinations from
// Next's actual exact redirect rules, without importing the full route census
// into client bundles, then centralise Next Link rendering.
const fs = require('node:fs');
const path = require('node:path');
const manifest = JSON.parse(fs.readFileSync('.next/routes-manifest.json', 'utf8'));
const known = new Set(JSON.parse(fs.readFileSync('src/generated/known-routes.json', 'utf8')));
const rules = new Map(manifest.redirects.filter(r => !r.has && !r.source.includes(':') && r.destination.startsWith('/')).map(r => [r.source, r.destination]));
const final = {};
for (const source of rules.keys()) {
  const seen = new Set();
  let target = source;
  while (rules.has(target)) {
    if (seen.has(target)) throw new Error(`Redirect cycle: ${source}`);
    seen.add(target); target = rules.get(target);
  }
  if (!known.has(target) && target !== '/') throw new Error(`Missing redirect destination: ${source} -> ${target}`);
  final[source] = target;
}
fs.writeFileSync('src/generated/link-destinations.json', JSON.stringify(final));
let imports = 0, literalLinks = 0, contentLinks = 0;
function direct(href) {
  if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return href;
  const at = href.search(/[?#]/);
  const pathname = (at >= 0 ? href.slice(0, at) : href).replace(/\/$/, '') || '/';
  return final[pathname] ? final[pathname] + (at >= 0 ? href.slice(at) : '') : href;
}
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!/\.[jt]sx?$/.test(entry.name) || file.endsWith('CanonicalLink.jsx')) continue;
    const original = fs.readFileSync(file, 'utf8');
    let source = original.replace(/(import\s+[A-Za-z_$][\w$]*\s+from\s*)['"]next\/link['"]/g, (_, prefix) => {
      imports++; return `${prefix}'@/components/ui/CanonicalLink'`;
    });
    // Literal anchors and HTML content retain their labels and suffixes.
    source = source.replace(/(href=)(["'])(\/[^"']+)\2/g, (all, prefix, quote, href) => {
      const target = direct(href);
      if (target === href) return all;
      literalLinks++;
      return `${prefix}${quote}${target}${quote}`;
    });
    // HTML-string attributes are often backslash escaped in JavaScript data.
    source = source.replace(/(href=\\")([^"\\]+)(\\")/g, (all, prefix, href, tail) => {
      const target = direct(href);
      if (target === href) return all;
      contentLinks++;
      return prefix + target + tail;
    });
    if (source !== original) fs.writeFileSync(file, source);
  }
}
for (const dir of ['src/app', 'src/components', 'src/utilis']) walk(dir);
console.log(JSON.stringify({ finalDestinations: Object.keys(final).length, imports, literalLinks, contentLinks }));
