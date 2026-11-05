// One-time migration. Parse JavaScript/JSX so only Next metadata is changed;
// descriptions in visible content and structured data retain their full text.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const ROOT = path.resolve('src/app');
const changed = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(file); continue; }
    if (!/^(page|layout)\.[jt]sx?$/.test(entry.name)) continue;
    let source = fs.readFileSync(file, 'utf8');
    const ast = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true, ts.ScriptKind.JSX);
    const edits = [];
    const helpers = new Set();
    function metadataObject(object) {
      if (!object || !ts.isObjectLiteralExpression(object)) return;
      for (const prop of object.properties) {
        if (!ts.isPropertyAssignment(prop) && !ts.isShorthandPropertyAssignment(prop)) continue;
        const key = prop.name.text;
        if (key !== 'title' && key !== 'description') continue;
        const expr = ts.isShorthandPropertyAssignment(prop) ? prop.name : prop.initializer;
        if (ts.isObjectLiteralExpression(expr) || ts.isConditionalExpression(expr)) continue;
        const text = expr.getText(ast);
        const helper = key === 'description' ? 'tightenDescription' : 'tightenTitle';
        if (text.includes(helper + '(')) continue;
        const literal = ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr);
        if (literal && expr.text.length <= (key === 'description' ? 155 : 60)) continue;
        // All computed descriptions are strings. Leave computed title calls and
        // identifiers alone: they can be Next's {absolute,template} title type.
        if (key === 'title' && !literal && !ts.isTemplateExpression(expr) && !ts.isBinaryExpression(expr)) continue;
        helpers.add(helper);
        const replacement = `${helper}(${text})`;
        edits.push({ start: expr.getStart(ast), end: expr.end,
                     text: ts.isShorthandPropertyAssignment(prop) ? `${key}: ${replacement}` : replacement });
      }
    }
    function visit(node, inGenerator = false) {
      if (ts.isFunctionDeclaration(node)) inGenerator = node.name?.text === 'generateMetadata';
      if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'metadata') metadataObject(node.initializer);
      if (inGenerator && ts.isReturnStatement(node)) metadataObject(node.expression);
      ts.forEachChild(node, child => visit(child, inGenerator));
    }
    visit(ast);
    if (!edits.length) continue;
    for (const edit of edits.sort((a, b) => b.start - a.start)) source = source.slice(0, edit.start) + edit.text + source.slice(edit.end);
    const existing = /import\s*\{([^}]+)\}\s*from\s*['"]@\/lib\/seo\/serp-ctr['"];?/;
    if (existing.test(source)) {
      source = source.replace(existing, (all, names) => {
        const values = names.split(',').map(x => x.trim()).filter(Boolean);
        for (const helper of helpers) if (!values.includes(helper)) values.push(helper);
        return `import { ${values.join(', ')} } from '@/lib/seo/serp-ctr';`;
      });
    } else {
      const line = `import { ${[...helpers].join(', ')} } from '@/lib/seo/serp-ctr';\n`;
      const directive = /^(\s*['"]use (?:client|server)['"];?\s*)/.exec(source);
      source = directive ? source.slice(0, directive[0].length) + line + source.slice(directive[0].length) : line + source;
    }
    fs.writeFileSync(file, source);
    changed.push(path.relative(process.cwd(), file));
  }
}
walk(ROOT);
console.log(`Updated metadata in ${changed.length} files.`);
fs.mkdirSync('docs/week56', { recursive: true });
fs.writeFileSync('docs/week56/metadata-migration.json', JSON.stringify(changed, null, 2));
