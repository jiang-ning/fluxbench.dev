import { access, cp, mkdir, rm } from 'node:fs/promises'; 
import { join } from 'node:path';

const root = import.meta.dirname;
const source = join(root, 'site');
const output = join(root, 'dist');
const core = join(source, 'delta', 'compare', 'core');
const required = [
  join('css', 'diff-app.css'),
  ...['util', 'model-parser', 'semantic-diff', 'text-diff', 'diagram-view', 'file-meta', 'diff-app']
    .map(name => join('js', `${name}.js`)),
];

try {
  await Promise.all(required.map(asset => access(join(core, asset))));
} catch (error) {
  throw new Error(`FlowDelta web assets are incomplete at ${core}.`, { cause: error });
}

await mkdir(output, { recursive: true });
for (const site of ['catalog', 'delta']) {
  const destination = join(output, site);
  await cp(join(source, site), destination, { recursive: true });
  await cp(join(source, 'shared'), join(destination, 'assets'), { recursive: true });
}
await rm(join(output, 'delta', 'compare', 'core', 'vendor'), { recursive: true, force: true });
console.log(`Built FluxBench catalog and FlowDelta product site in ${output}`);
