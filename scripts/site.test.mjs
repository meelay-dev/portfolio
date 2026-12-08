import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile, access } from 'node:fs/promises';
import { resolve, dirname, sep } from 'node:path';
const root = resolve(import.meta.dirname, '..');
const pages = ['index.html','case-studies/softbank.html','case-studies/rehabilitation.html','case-studies/marketplace.html','case-studies/smart-food-locker.html'];
for (const page of [...pages, ...pages.map(page => `ja/${page}`)]) {
  test(`valid essentials and relative references: ${page}`, async () => {
    const text = await readFile(resolve(root,page),'utf8');
    assert.match(text, /<!doctype html>/i);
    assert.ok(text.includes(`<html lang="${page.startsWith('ja/') ? 'ja' : 'en'}">`));
    assert.match(text, /<main\b[^>]*\bid="main"[^>]*>/);
    assert.match(text, /<meta name="description"/);
    assert.match(text, /<title>/);
    assert.match(text, /href="#main"/);
    const all = [...text.matchAll(/(?:href|src)="([^"]+)"/g)].map(m=>m[1]);
    for (const link of all) {
      if (/^(https?:|mailto:|#)/.test(link)) continue;
      const dest = link.split(/[?#]/)[0];
      if (!dest) continue;
      const path = resolve(dirname(resolve(root,page)),dest);
      assert.ok(path.startsWith(root+sep), `link escapes root: ${link}`);
      await access(path);
    }
  });
}
test('does not attribute Smart Food Locker database architecture ownership', async () => {
  const page=await readFile(resolve(root,'case-studies/smart-food-locker.html'),'utf8');
  assert.match(page.replace(/\s+/g, ' '),/did not design, modify, or own the database architecture/);
  assert.doesNotMatch(page,/payInfo|card_number|security_number/);
});
test('no unpublished performance metrics', async()=>{
  for (const page of pages) {
    const content=await readFile(resolve(root,page),'utf8');
    assert.doesNotMatch(content,/\b\d+% (?:improvement|reduction|increase|faster)/i);
  }
});

test('engineering stories retain working section links and a next story', async () => {
  for (const page of pages.slice(1)) {
    const html = await readFile(resolve(root, page), 'utf8');
    const targets = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]));
    for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(targets.has(match[1]), page);
    assert.match(html, /aria-label="Next engineering story"/);
    assert.match(html, /Conceptual workflow/);
    assert.match(html, /Engineering verification/);
  }
});

test('language links are reciprocal and both versions retain the same section anchors', async () => {
  for (const page of pages) {
    const versions = await Promise.all([page, `ja/${page}`].map(async file => {
      const html = await readFile(resolve(root, file), 'utf8');
      const link = html.match(/data-language-switch href="([^"]+)" hreflang="(en|ja)"/);
      assert.ok(link, file);
      const expected = file === page ? `ja/${page}` : page;
      assert.equal(resolve(root, dirname(file), link[1]), resolve(root, expected));
      assert.equal(link[2], file === page ? 'ja' : 'en');
      return [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    }));
    assert.deepEqual(versions[0], versions[1], page);
  }
});
