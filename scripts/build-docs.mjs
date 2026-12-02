import fs from 'node:fs';
import path from 'node:path';

const docsDir = path.resolve(import.meta.dirname, '..', 'docs');
const indexPath = path.join(docsDir, 'index.html');
const aistudioAssets = path.join(docsDir, 'assets', 'aistudio');

if (fs.existsSync(aistudioAssets)) {
  fs.rmSync(aistudioAssets, { recursive: true, force: true });
}

const rawHtml = fs.readFileSync(indexPath, 'utf8');
fs.writeFileSync(path.join(docsDir, '404.html'), rawHtml, 'utf8');
fs.writeFileSync(path.join(docsDir, '.nojekyll'), '', 'utf8');

const cssMatch = rawHtml.match(/<link rel="stylesheet" crossorigin href="\.\/(assets\/[^"]+\.css)">/);
const jsMatch = rawHtml.match(/<script type="module" crossorigin src="\.\/(assets\/[^"]+\.js)"><\/script>/);

if (!cssMatch || !jsMatch) {
  throw new Error('Built CSS or JS asset tags were not found in docs/index.html');
}

const css = fs
  .readFileSync(path.join(docsDir, cssMatch[1]), 'utf8')
  .replace(/<\/style>/gi, '<\\/style>');
const js = fs
  .readFileSync(path.join(docsDir, jsMatch[1]), 'utf8')
  .replace(/<\/script>/gi, '<\\/script>');

const standaloneHtml = rawHtml
  .replace(cssMatch[0], () => `<style>\n${css}\n</style>`)
  .replace(jsMatch[0], () => `<script type="module">\n${js}\n</script>`);

fs.writeFileSync(path.join(docsDir, 'standalone.html'), standaloneHtml, 'utf8');
console.log(`Built docs/ and docs/standalone.html (${Math.round(standaloneHtml.length / 1024)} KB)`);
