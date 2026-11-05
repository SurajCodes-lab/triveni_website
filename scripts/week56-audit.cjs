// Dependency-free rendered-output audit, usable locally and on production.
// Reads every page's own JSON-LD selectors; never restates an emitter's list.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve('.next/server/app');
const explicitRedirects = new Set(JSON.parse(fs.readFileSync('.next/routes-manifest.json', 'utf8')).redirects.filter(r => !r.has && !r.source.includes(':')).map(r => r.source));
const decode = text => String(text || '').replace(/&amp;/g, '&').replace(/&quot;/g, '"')
  .replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');
function* files(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* files(file);
    else if (file.endsWith('.html')) yield file;
  }
}
function selectorsIn(value, out) {
  if (!value || typeof value !== 'object') return;
  if (value['@type'] === 'SpeakableSpecification') {
    for (const selector of [value.cssSelector || []].flat()) out.add(selector);
  }
  for (const child of Object.values(value)) selectorsIn(child, out);
}
const pages = [];
const unknownSelectors = new Set();
function descendantMatch(html, selector) {
  const wanted = selector.split(/\s+/).map(part => part.slice(1));
  const stack = [];
  const voids = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);
  for (const match of html.matchAll(/<(\/?)([a-z][\w:-]*)(\s[^>]*?)?\s*(\/?)>/gi)) {
    const tag = match[2].toLowerCase();
    if (match[1]) {
      const index = stack.map(item => item.tag).lastIndexOf(tag);
      if (index >= 0) stack.length = index;
      continue;
    }
    const classes = new Set((/\bclass="([^"]*)"/.exec(match[3] || '')?.[1] || '').split(/\s+/));
    if (classes.has(wanted[wanted.length - 1])) {
      let at = 0;
      for (const ancestor of stack) if (ancestor.classes.has(wanted[at])) at++;
      if (at >= wanted.length - 1) return true;
    }
    if (!match[4] && !voids.has(tag)) stack.push({ tag, classes });
  }
  return false;
}
for (const file of files(root)) {
  let url = '/' + path.relative(root, file).split(path.sep).join('/').slice(0, -5);
  if (url === '/index') url = '/';
  if (url.startsWith('/_') || url === '/404') continue;
  if (explicitRedirects.has(url)) continue;
  const raw = fs.readFileSync(file, 'utf8');
  const selectors = new Set();
  for (const match of raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    selectorsIn(JSON.parse(match[1]), selectors);
  }
  const html = raw.replace(/<script\b[^>]*>.*?<\/script>/gs, '').replace(/<style\b[^>]*>.*?<\/style>/gs, '');
  if (/<meta\b[^>]*http-equiv="refresh"/i.test(html) || /<meta name="robots" content="[^"]*noindex/i.test(html)) continue;
  const classes = new Set([...html.matchAll(/\bclass="([^"]*)"/g)].flatMap(x => x[1].split(/\s+/)));
  const ids = new Set([...html.matchAll(/\bid="([^"]*)"/g)].map(x => x[1]));
  const matchedSelectors = [...selectors].filter(selector => {
    if (/^\.[\w-]+$/.test(selector)) return classes.has(selector.slice(1));
    if (/^#[\w-]+$/.test(selector)) return ids.has(selector.slice(1));
    if (/^\[[\w-]+\]$/.test(selector)) return new RegExp(`\\s${selector.slice(1, -1)}(?:=|[\\s>])`).test(html);
    if (/^[a-z][a-z0-9]*$/.test(selector)) return new RegExp(`<${selector}(?:\\s|>)`).test(html);
    if (/^\.[\w-]+(?:\s+\.[\w-]+)+$/.test(selector)) return descendantMatch(html, selector);
    unknownSelectors.add(selector); return false;
  });
  const title = decode(/<title>(.*?)<\/title>/s.exec(html)?.[1]);
  const description = decode(/<meta name="description" content="([^"]*)"/s.exec(html)?.[1]);
  const answerPresent = ['direct-answer', 'speakable-answer', 'speakable-lead', 'answer-box'].some(c => classes.has(c)) || /\sdata-(?:snippet-type="direct-answer"|speakable(?:=|\s|>))/.test(html);
  const family = url.slice(1).includes('/') ? url.split('/')[1] : 'root';
  // Detach short regex captures from their multi-MB input strings. Otherwise
  // V8's sliced strings retain the entire 2.5 GB build in the result array.
  pages.push(JSON.parse(JSON.stringify({ url, family, title, description, titleLength: title.length, descriptionLength: description.length,
               speakableDeclared: selectors.size > 0, speakableResolves: matchedSelectors.length > 0, answerPresent, matchedSelectors })));
}
function totals(rows) {
  return { pages: rows.length, descriptionsOver155: rows.filter(r => r.descriptionLength > 155).length,
    descriptionsOver165: rows.filter(r => r.descriptionLength > 165).length,
    titlesOver60: rows.filter(r => r.titleLength > 60).length,
    noSpeakableMatch: rows.filter(r => !r.speakableResolves).length,
    noAnswer: rows.filter(r => !r.answerPresent).length };
}
const summary = { ...totals(pages), distanceFareMissing: pages.filter(r => r.family === 'distance' && !/(?:sedan|cab|fare).*?₹/i.test(r.description)).map(r => r.url), unknownSelectors: [...unknownSelectors] };
const families = Object.fromEntries([...new Set(pages.map(r => r.family))].sort().map(f => [f, totals(pages.filter(r => r.family === f))]));
const result = { buildId: fs.readFileSync('.next/BUILD_ID', 'utf8').trim(), summary, families, pages };
const output = process.argv[2] || 'docs/week56/audit.json';
fs.mkdirSync(path.dirname(output), { recursive: true });
fs.writeFileSync(output, JSON.stringify(result, null, 2));
console.log(JSON.stringify(summary, null, 2));
console.log(`Census: ${output}`);
