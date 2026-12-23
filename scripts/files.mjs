import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Symbolic links are not published: ${file}`);
    return entry.isDirectory() ? walk(file) : [file];
  });
}

export function publishFiles() {
  const config = JSON.parse(fs.readFileSync(path.join(root, 'config/publish.json'), 'utf8'));
  const entries = [...config.files, ...config.directories];
  for (const entry of entries) {
    if (path.isAbsolute(entry) || entry.split(/[\\/]/).includes('..')) {
      throw new Error(`Publishing entry must stay inside the project: ${entry}`);
    }
    const absolute = path.join(root, entry);
    if (fs.lstatSync(absolute).isSymbolicLink()) throw new Error(`Symbolic link: ${entry}`);
  }
  return [
    ...config.files.map((file) => path.join(root, file)),
    ...config.directories.flatMap((directory) => walk(path.join(root, directory))),
  ];
}

// Windows accepts mismatched filename case; GitHub Pages does not.
export function exactFile(relative) {
  let directory = root;
  for (const segment of relative.split('/')) {
    if (!segment || segment === '.') continue;
    if (segment === '..') {
      directory = path.dirname(directory);
      continue;
    }
    if (!fs.existsSync(directory) || !fs.readdirSync(directory).includes(segment)) return false;
    directory = path.join(directory, segment);
  }
  return fs.existsSync(directory) && fs.statSync(directory).isFile();
}
