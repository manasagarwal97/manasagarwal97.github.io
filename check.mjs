import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join, sep } from 'node:path';
import { writeupContent } from './writeup-content.mjs';

// The site emits double-quoted HTML attributes. Compare paths with the actual
// directory listing so case mismatches fail even on Windows.
const read = file => readFile(join('docs', file), 'utf8');
const origin = 'https://' + (await read('CNAME')).trim();
const files = new Set((await readdir('docs', { recursive: true })).map(file => file.split(sep).join('/')));
const pages = new Map();
const expectedUrls = [];
const targets = new Set();

for (const file of files) {
  if (!file.endsWith('.html')) continue;
  const html = await read(file);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, file + ' has duplicate IDs');
  assert.equal((html.match(/<h1\b/g) ?? []).length, 1, file + ' needs one main heading');
  assert.match(html, /<meta name="description" content="[^"]+">/, file);
  for (const [img] of html.matchAll(/<img\b[^>]*>/g)) assert.match(img, / alt="/, file + ' needs image alt text');
  for (const [, names] of html.matchAll(/ aria-(?:controls|labelledby|describedby)="([^"]+)"/g)) {
    for (const id of names.split(/\s+/)) assert(ids.includes(id), file + ' references missing ID ' + id);
  }
  const url = origin + '/' + file.replace(/index\.html$/, '');
  if (file === '404.html') {
    assert.match(html, /name="robots" content="noindex"/);
  } else {
    assert(html.includes('<link rel="canonical" href="' + url + '">'), file + ' needs a matching canonical URL');
    const data = html.match(/<script type="application\/ld\+json">(.+?)<\/script>/);
    assert(data && JSON.parse(data[1])['@context'] === 'https://schema.org', file + ' needs structured data');
    expectedUrls.push(url);
  }
  pages.set(file, { html, ids, url });
}

for (const [file, { html, url }] of pages) {
  for (const [, href] of html.matchAll(/\s(?:href|src|poster)="([^"]*)"/g)) {
    assert(href && !href.includes('undefined'), file + ' has an invalid address');
    const link = new URL(href.replaceAll('&amp;', '&'), url);
    if (link.origin !== origin) continue;
    const dest = decodeURIComponent(link.pathname.slice(1)) + (link.pathname.endsWith('/') ? 'index.html' : '');
    assert(files.has(dest), file + ' links to missing file ' + dest);
    if (link.hash && pages.has(dest)) {
      assert(pages.get(dest).ids.includes(decodeURIComponent(link.hash.slice(1))), file + ' links to missing anchor ' + href);
    }
    targets.add(dest);
  }
}

const listed = [...(await read('sitemap.xml')).matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
assert.deepEqual(listed.sort(), expectedUrls.sort(), 'Sitemap differs from public pages');
const index = pages.get('write-ups/index.html').html;
for (const slug of Object.keys(writeupContent)) {
  assert(index.includes('href="../write-ups/' + slug + '/"'), 'Write-up missing from index: ' + slug);
}
console.log('Checked ' + pages.size + ' pages including the 404 page, ' + targets.size + ' local destinations and the sitemap.');
