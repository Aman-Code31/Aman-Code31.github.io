import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const html = await readFile(new URL('./dist/index.html', import.meta.url), 'utf8');

test('navigation and case-study links point to prerendered content', () => {
  for (const id of ['projects', 'skills', 'education', 'contact', 'mockstar', 'neurotrade']) {
    assert.ok(html.includes('href="#' + id + '"'), id + ' link');
    assert.ok(html.includes('id="' + id + '"'), id + ' section');
  }
  assert.match(html, /<figure[^>]*id="mockstar-coach-example"/);
  assert.match(html, /<figure class="signal-example"/);
});

test('the hero and contact actions are usable before hydration', () => {
  assert.match(html, /<h1[^>]*aria-label="Aman Verma\."/);
  assert.match(html, /class="on" aria-hidden="false">AI apps/);
  const start = html.indexOf('<section id="contact"');
  assert.notEqual(start, -1);
  const contact = html.slice(start, html.indexOf('</section>', start));
  for (const label of ['Send an email', 'Connect on LinkedIn', 'View GitHub']) assert.ok(contact.includes(label));
  assert.match(contact, /href="mailto:[^"]+"/);
  assert.doesNotMatch(contact.replace(/href="[^"]+"/g, ''), /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i);
});

test('full-page cursor layer is decorative and initially inactive', () => {
  assert.match(html, /<div id="page-pointer" class="page-pointer" aria-hidden="true"><\/div>/);
  assert.doesNotMatch(html, /data-pointer=|class="hero-pointer"/);
});
