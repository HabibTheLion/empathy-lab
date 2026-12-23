import fs from 'node:fs';
import path from 'node:path';
import { root, publishFiles } from './files.mjs';

const destination = path.join(root, 'dist');
if (fs.existsSync(destination) && fs.lstatSync(destination).isSymbolicLink()) {
  throw new Error('Refusing to replace a symlink at dist/.');
}
// Only this known generated directory is removed; source files are never deleted.
if (path.dirname(destination) !== root || path.basename(destination) !== 'dist') {
  throw new Error('Invalid build destination.');
}
const files = publishFiles();
fs.rmSync(destination, { recursive: true, force: true });
for (const source of files) {
  const target = path.join(destination, path.relative(root, source));
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
}
fs.writeFileSync(path.join(destination, '.nojekyll'), '');
console.log(
  `Prepared dist/ with ${files.length} website files and .nojekyll. No deployment performed.`,
);
