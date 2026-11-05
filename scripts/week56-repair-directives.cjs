const fs = require('node:fs');
for (const file of JSON.parse(fs.readFileSync('docs/week56/metadata-migration.json'))) {
  let source = fs.readFileSync(file, 'utf8');
  source = source.replace(/^(import[^\n]+;\n)(\s*['"]use (?:client|server)['"];?\s*)/, (_, line, directive) => directive + line);
  fs.writeFileSync(file, source);
}
