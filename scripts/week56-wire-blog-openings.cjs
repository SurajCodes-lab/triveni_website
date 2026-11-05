// One-time structural edit: preserve each layout's existing paragraph classes.
const fs = require('node:fs');
const path = require('node:path');
const dir = 'src/components/blog/layouts';
for (const name of fs.readdirSync(dir).filter(name => name.endsWith('.jsx'))) {
  const file = path.join(dir, name);
  let source = fs.readFileSync(file, 'utf8');
  if (source.includes('BlogOpeningAnswer')) continue;
  const existing = /<p\s+className="([^"]*)"\s*>\s*\{post\.excerpt\}\s*<\/p>/;
  if (existing.test(source)) {
    source = source.replace(existing, (_, classes) => `<BlogOpeningAnswer post={post} className="${classes}" />`);
  } else if (source.includes('</h1>')) {
    source = source.replace('</h1>', '</h1>\n          {post.openingAnswer && !post.quickAnswer && <BlogOpeningAnswer post={post} className="mt-4 max-w-3xl text-base leading-relaxed text-white/90" />}');
  } else continue;
  const line = "import BlogOpeningAnswer from '../BlogOpeningAnswer';\n";
  const directive = /^(\s*['"]use client['"];?\s*)/.exec(source);
  source = directive ? source.slice(0, directive[0].length) + line + source.slice(directive[0].length) : line + source;
  fs.writeFileSync(file, source);
  console.log(name);
}
