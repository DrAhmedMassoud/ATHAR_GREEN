'use strict';
// حماية سياسة أمان المحتوى (CSP): أي صفحة جديدة أو تعديل يكسرها يُكتشف هنا.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT } = require('./helpers');

const PAGES = fs.readdirSync(ROOT).filter(f => f.endsWith('.html'));
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const cspOf = html => (html.match(/http-equiv="Content-Security-Policy"\s+content="([^"]*)"/i) || [])[1] || '';

test('هناك صفحات للفحص', () => assert.ok(PAGES.length >= 9));

for (const f of PAGES) {
  test(`${f}: لديها CSP صارمة للسكربتات`, () => {
    const csp = cspOf(read(f));
    assert.ok(csp, 'لا توجد CSP');
    const script = (csp.match(/script-src([^;]*)/) || [])[1] || '';
    assert.match(script, /'self'/);
    assert.doesNotMatch(script, /unsafe-inline|unsafe-eval|https?:|\*/, 'script-src متساهلة: ' + script);
    assert.match(csp, /object-src 'none'/);
    assert.match(csp, /base-uri 'self'/);
  });

  test(`${f}: بلا سكربتات مضمّنة أو معالجات on* أو روابط javascript:`, () => {
    const html = read(f);
    const inline = [...html.matchAll(/<script(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi)].filter(m => !/type="(application\/ld\+json|application\/json)"/i.test(m[0]));
    assert.equal(inline.length, 0, 'سكربت مضمّن');
    assert.equal((html.match(/\son[a-z]+\s*=\s*["']/gi) || []).length, 0, 'معالج on*');
    assert.equal((html.match(/href\s*=\s*["']\s*javascript:/gi) || []).length, 0, 'javascript: URL');
  });

  test(`${f}: كل السكربتات محلية`, () => {
    const ext = [...read(f).matchAll(/<script[^>]*\ssrc="(https?:[^"]+)"/gi)].map(m => m[1]);
    assert.deepEqual([...ext], []);
  });
}

test('لا eval ولا new Function في ملفات JavaScript للموقع', () => {
  const files = [...fs.readdirSync(ROOT).filter(f => f.endsWith('.js')), ...fs.readdirSync(path.join(ROOT, 'assets')).filter(f => f.endsWith('.js')).map(f => 'assets/' + f)];
  for (const f of files) {
    const code = read(f);
    assert.doesNotMatch(code, /\beval\s*\(/, f);
    assert.doesNotMatch(code, /new\s+Function\s*\(/, f);
  }
});
