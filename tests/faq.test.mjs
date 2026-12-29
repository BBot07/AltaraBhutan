import test from 'node:test';
import assert from 'node:assert/strict';
import { extractFaqs } from '../src/lib/faq-extract.ts';

test('reads question and answer pairs from the FAQ section only', () => {
  const html = `<h2>Costs</h2><h3>Not a question</h3><p>x</p>
  <h2>Bhutan GST: frequently asked questions</h2>
  <h3>Is the SDF taxed?</h3><p>No. Read the <a href="/tariff">tariff</a> &amp; more.</p>
  <h3>Visa?</h3><p>One.</p><p>Two.</p>
  <hr><p>Call to action</p>`;
  assert.deepEqual(extractFaqs(html), [
    { question: 'Is the SDF taxed?', answer: 'No. Read the tariff & more.' },
    { question: 'Visa?', answer: 'One. Two.' },
  ]);
});

test('no FAQ section, no entries', () => {
  assert.deepEqual(extractFaqs('<h2>Hello</h2><h3>Q</h3><p>A</p>'), []);
});
