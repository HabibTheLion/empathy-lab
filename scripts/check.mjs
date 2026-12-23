import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { root, walk, publishFiles, exactFile } from './files.mjs';

const published = publishFiles();
const allowed = new Set(
  published.map((file) => path.relative(root, file).split(path.sep).join('/')),
);
const problems = [];
let references = 0;

function reference(url, source, css = false) {
  if (!url || /^(?:https?:|data:|blob:|#|mailto:|tel:)/i.test(url) || url.includes('${')) return;
  const clean = url.split(/[?#]/)[0];
  if (!clean || clean.endsWith('/')) return;
  if (clean.startsWith('/')) {
    problems.push(`${source}: root-relative URL will break on project Pages: ${url}`);
    return;
  }
  const relative = path.posix.normalize(
    path.posix.join(css ? path.posix.dirname(source) : '.', clean),
  );
  references++;
  if (!exactFile(relative) || !allowed.has(relative))
    problems.push(`${source}: missing/unpublished resource or case mismatch: ${url}`);
}

for (const file of published) {
  const relative = path.relative(root, file).split(path.sep).join('/');
  if (fs.statSync(file).size > 100 * 1024 * 1024)
    problems.push(`File exceeds 100 MiB: ${relative}`);
  if (!/\.(?:html|css|js)$/.test(file)) continue;
  const text = fs.readFileSync(file, 'utf8');
  if (file.endsWith('.html')) {
    for (const match of text.matchAll(/\b(?:src|href|poster)=["']([^"']+)["']/g))
      reference(match[1], relative);
  } else if (file.endsWith('.css')) {
    for (const match of text.matchAll(/url\(\s*["']?([^\s"')]+)["']?\s*\)/g))
      reference(match[1], relative, true);
  } else {
    for (const match of text.matchAll(/["'`]((?:\.?\/?assets\/|downloads\/)[^"'`<>\s]+)["'`]/g))
      reference(match[1], relative);
  }
}

for (const file of [
  ...walk(path.join(root, 'src')),
  ...walk(path.join(root, 'scripts')),
  path.join(root, 'serve.mjs'),
].filter((file) => /\.(?:js|mjs)$/.test(file))) {
  const result = spawnSync(process.execPath, ['--check', file], { encoding: 'utf8' });
  if (result.status !== 0) problems.push(result.stderr || `Syntax check failed: ${file}`);
}

const total = published.reduce((sum, file) => sum + fs.statSync(file).size, 0);
if (total > 1024 ** 3) problems.push('Published site exceeds 1 GiB.');
if (problems.length) {
  console.error(problems.join('\n'));
  process.exitCode = 1;
} else {
  console.log(
    `Syntax and ${references} local resource references checked; ${published.length} publishable files (${(total / 1024 ** 2).toFixed(1)} MiB).`,
  );
}
