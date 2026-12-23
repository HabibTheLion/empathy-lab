import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root } from './files.mjs';

const tests = fs
  .readdirSync(path.join(root, 'tests'))
  .filter((name) => name.endsWith('.cjs'))
  .sort();
for (const name of tests) {
  console.log(`\n${name}`);
  const result = spawnSync(process.execPath, [path.join(root, 'tests', name)], {
    cwd: root,
    stdio: 'inherit',
  });
  if (result.status !== 0) process.exit(result.status || 1);
}
console.log(`\n${tests.length} test suites passed.`);
