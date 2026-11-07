/* Catch the fault that cost a build: a const declared inside a component that
 * is read by an earlier const in the same scope. The parse check cannot see it
 * and the build only finds it on the first page that renders the component.
 *
 * Deliberately narrow: top-level `const x = useMemo(...)` / `= ...` statements
 * inside a function body, compared in declaration order.
 */
const fs = require('fs');
let bad = 0;
for (const file of process.argv.slice(2)) {
  const src = fs.readFileSync(file, 'utf8');
  // Component-scope consts are indented exactly two spaces in this codebase.
  const decls = [...src.matchAll(/^  const (\w+) = ([\s\S]*?)(?=\n  (?:const|let|function|return|\/\/|\/\*)|\n\}|$)/gm)]
    .map(m => ({ name: m[1], body: m[2], at: m.index }));
  const seen = [];
  for (const d of decls) {
    for (const later of decls) {
      if (later.at <= d.at) continue;
      // A bare identifier reference, not a property or a string.
      const re = new RegExp(`(?<![.\w$'"\`])${later.name}(?![\w$])`);
      if (re.test(d.body)) {
        bad++;
        console.log(`  TDZ  ${file}`);
        console.log(`       const ${d.name} reads '${later.name}', declared later in the same scope`);
      }
    }
    seen.push(d.name);
  }
}
console.log(bad ? `${bad} forward reference(s)` : 'no forward references in component scope');
process.exit(bad ? 1 : 0);
