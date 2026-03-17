import {copyFileSync, existsSync, writeFileSync} from 'node:fs';
import {resolve} from 'node:path';

const distDir = resolve(process.cwd(), 'dist');
const indexFile = resolve(distDir, 'index.html');
const notFoundFile = resolve(distDir, '404.html');
const noJekyllFile = resolve(distDir, '.nojekyll');

if (!existsSync(indexFile)) {
  throw new Error(`Cannot prepare GitHub Pages assets because ${indexFile} was not found.`);
}

copyFileSync(indexFile, notFoundFile);
writeFileSync(noJekyllFile, '');