// Checks that run on every pull request (and locally with `npm run check`).
//
// 1. The built pages in dist/ have no inline scripts, <style> blocks or
//    style="" attributes. The Content-Security-Policy in public/_headers
//    blocks all of them, so they would silently break in production.
// 2. The site's own text has no em or en dashes and no Eastern Arabic
//    digits (the house style uses commas, colons or full stops, and 1 2 3).
// 3. Our scripts never write HTML strings into the page (innerHTML and the
//    like). The policy's Trusted Types rule blocks them, so they would break.
// 4. Every link that opens a new tab has rel="noopener", so the other site
//    cannot reach back into ours.
//
// Run `npm run build` first. Exits with 1 and lists every problem it finds.

import { readdir, readFile, stat } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const problems = [];

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

function lineOf(text, index) {
  return text.slice(0, index).split('\n').length;
}

// 1. Built pages.
const dist = join(root, 'dist');
try {
  await stat(dist);
} catch {
  console.error('dist/ is missing: run `npm run build` first.');
  process.exit(1);
}

const pageRules = [
  // A <script> with no src= attribute runs inline. JSON-LD data blocks are not
  // executed, so the policy does not apply to them.
  {
    re: /<script\b(?![^>]*\bsrc=)(?![^>]*type=["']?application\/ld\+json)[^>]*>/gi,
    what: 'inline <script>',
  },
  { re: /<style\b/gi, what: '<style> block' },
  { re: /\sstyle\s*=/gi, what: 'style="" attribute' },
  // 4. A new-tab link without rel="noopener" (in either attribute order).
  {
    re: /<a\b(?=[^>]*\btarget=["']?_blank)(?![^>]*\brel=["'][^"']*\bnoopener)[^>]*>/gi,
    what: 'target="_blank" link without rel="noopener"',
  },
];

for (const file of await walk(dist)) {
  if (extname(file) !== '.html') continue;
  const html = await readFile(file, 'utf8');
  for (const { re, what } of pageRules) {
    for (const m of html.matchAll(re)) {
      problems.push(`${relative(root, file)}:${lineOf(html, m.index)}: ${what}`);
    }
  }
}

// 2. Text the site is written in.
const textExtensions = new Set([
  '.astro', '.md', '.mdx', '.ts', '.mjs', '.js', '.css', '.json', '.txt', '.svg', '.xml', '',
]);
const textRules = [
  { re: /\u2014/g, what: 'em dash' },
  { re: /\u2013/g, what: 'en dash' },
  { re: /[\u0660-\u0669\u06F0-\u06F9]/g, what: 'Eastern Arabic digit (use 1 2 3)' },
];

const textFiles = [
  ...(await walk(join(root, 'src'))),
  ...(await walk(join(root, 'public'))),
  join(root, 'README.md'),
];

for (const file of textFiles) {
  if (!textExtensions.has(extname(file))) continue;
  const text = await readFile(file, 'utf8');
  for (const { re, what } of textRules) {
    for (const m of text.matchAll(re)) {
      problems.push(`${relative(root, file)}:${lineOf(text, m.index)}: ${what}`);
    }
  }
}

// 3. Our scripts.
const htmlSinks = /\.(innerHTML|outerHTML)\s*=|\binsertAdjacentHTML\s*\(|\bdocument\.write(ln)?\s*\(|\bcreateContextualFragment\s*\(/g;
for (const file of await walk(join(root, 'public', 'js'))) {
  if (extname(file) !== '.js') continue;
  const code = await readFile(file, 'utf8');
  for (const m of code.matchAll(htmlSinks)) {
    problems.push(`${relative(root, file)}:${lineOf(code, m.index)}: writes HTML into the page (${m[0].trim()}), use textContent or DOM methods`);
  }
}

if (problems.length) {
  console.error(`${problems.length} problem(s):\n${problems.join('\n')}`);
  process.exit(1);
}
console.log('Site checks passed.');
