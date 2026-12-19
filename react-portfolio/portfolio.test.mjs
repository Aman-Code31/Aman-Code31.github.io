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
  assert.match(html, /<figure class="signal-example" id="neurotrade-signal-example"/);
  const examples = html.indexOf('id="walkthroughs"');
  assert.ok(examples > html.indexOf('id="neurotrade"'));
  assert.ok(html.indexOf('id="mockstar-coach-example"') > examples);
  assert.ok(html.indexOf('id="neurotrade-signal-example"') > examples);
});

test('the hero and contact actions are usable before hydration', () => {
  assert.match(html, /<h1[^>]*aria-label="Aman Verma\."/);
  assert.match(html, /class="on" aria-hidden="false">AI apps/);
  const start = html.indexOf('<section id="contact"');
  assert.notEqual(start, -1);
  const contact = html.slice(start, html.indexOf('</section>', start));
  for (const label of ['Send an email', 'Connect on LinkedIn', 'View GitHub']) assert.ok(contact.includes(label));
  const mail = contact.match(/href="mailto:([^"]+)"/);
  const address = contact.match(/<p class="contact-address">([^<]+)<\/p>/);
  assert.ok(mail && address);
  assert.equal(address[1], mail[1]);

});

test('full-page cursor layer is decorative and initially inactive', () => {
  assert.match(html, /<div id="page-pointer" class="page-pointer" aria-hidden="true"><\/div>/);
  assert.doesNotMatch(html, /data-pointer=|class="hero-pointer"/);
});

test('coursework and the timeline both appear without JavaScript', () => {
  assert.match(html, /class="more education-layout"/);
  assert.match(html, /<li>Operating Systems<\/li>/);
  assert.match(html, /<ol class="timeline">/);
});

test('project proof and the resume download are available without JavaScript', async () => {
  for (const host of ['mockstar-7414.vercel.app','ai-driven-stock-market-sentiment-pr.vercel.app']) assert.ok(html.includes(host));
  assert.match(html, /MockStar system flow/);
  assert.match(html, /NeuroTrade system flow/);
  assert.doesNotMatch(html, /How I work/);
  assert.match(html, /href="\.\/aman-verma-resume\.pdf" download=""/);
  const pdf = await readFile(new URL('./dist/aman-verma-resume.pdf', import.meta.url));
  assert.equal(pdf.subarray(0,5).toString(), '%PDF-');
});

test('each project has a distinct source link and a sign-in description on its app link', () => {
  for (const [id, name] of [['mockstar', 'MockStar'], ['neurotrade', 'NeuroTrade']]) {
    assert.ok(html.includes('aria-describedby="' + id + '-access"'));
    assert.ok(html.includes('id="' + id + '-access">Sign-in required'));
    assert.ok(html.includes('aria-label="View ' + name + ' source code"'));
  }
  assert.doesNotMatch(html, /<li>(Java|Render|IntelliJ IDEA)<\/li>/);
  assert.match(html, /<li>JavaScript<\/li>/);
});
