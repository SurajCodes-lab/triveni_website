const fs = require('node:fs');
const dir = 'src/app/(routes)/chardham-yatra/[slug]';
for (const name of ['ChardhamVehicleHubClient', 'ChardhamRouteClient', 'ChardhamDhamClient', 'ChardhamPackageClient']) {
  const file = `${dir}/${name}.js`;
  let source = fs.readFileSync(file, 'utf8');
  if (source.includes('{planningGuide}')) continue;
  const pattern = new RegExp(`function ${name}\\(\\{\\s*data\\s*\\}\\)`);
  if (!pattern.test(source)) throw new Error(`Unexpected signature in ${file}`);
  source = source.replace(pattern, `function ${name}({ data, planningGuide = null })`);
  source = source.replace('</section>', '</section>\n\n      {planningGuide}');
  fs.writeFileSync(file, source);
}
