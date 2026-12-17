import { D2 } from '@terrastruct/d2';
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';

const src = 'diagrams';
const out = 'public/diagrams';
await mkdir(out, { recursive: true });
const d2 = new D2();
const variants = [
  ['light', 0],
  ['dark', 200],
];
for (const f of (await readdir(src)).filter((f) => f.endsWith('.d2'))) {
  const code = await readFile(path.join(src, f), 'utf8');
  for (const [name, themeID] of variants) {
    const result = await d2.compile(code, { layout: 'dagre', animateDuration: 900 });
    const svg = await d2.render(result.diagram, { ...result.renderOptions, themeID, pad: 12, target: '*', animateInterval: 3500 });
    await writeFile(path.join(out, f.replace('.d2', `.${name}.svg`)), svg);
  }
  console.log('d2 ->', f);
}
process.exit(0);
