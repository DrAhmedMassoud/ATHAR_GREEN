'use strict';
// وحدات صفحتي المجموعة والكربون المتقدمة: كل وحدة موجودة وتُحمَّل قبل الملف الرئيسي وبعد السجل.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT } = require('./helpers');

const CASES = [
  { page: 'group.html', main: 'group.js', ns: 'AtharGroup', dir: 'assets/group' },
  { page: 'carbon-footprint-advanced.html', main: 'carbon-advanced.js', ns: 'AtharCarbon', dir: 'assets/carbon' },
];

for (const c of CASES) {
  test(`${c.page}: الوحدات موجودة ومرتبة قبل ${c.main}`, () => {
    const html = fs.readFileSync(path.join(ROOT, c.page), 'utf8');
    const srcs = [...html.matchAll(/<script[^>]*\ssrc="([^"?]+)/g)].map(m => m[1]);
    const mods = srcs.filter(s => s.startsWith(c.dir + '/'));
    assert.ok(mods.length >= 5, 'وحدات قليلة');
    const files = fs.readdirSync(path.join(ROOT, c.dir)).filter(f => f.endsWith('.js')).map(f => `${c.dir}/${f}`);
    assert.deepEqual([...mods].sort(), files.sort(), 'وحدة في المجلد غير محمّلة أو العكس');
    assert.ok(srcs.indexOf(c.main) > srcs.lastIndexOf(mods[mods.length - 1]), 'الملف الرئيسي يجب أن يُحمَّل بعد كل الوحدات');
    for (const m of mods) assert.ok(fs.existsSync(path.join(ROOT, m)), m);
  });

  test(`${c.dir}: أول وحدة تعرّف السجل وكل وحدة تستخدم define`, () => {
    const files = fs.readdirSync(path.join(ROOT, c.dir)).filter(f => f.endsWith('.js'));
    const first = fs.readFileSync(path.join(ROOT, c.dir, 'core.js'), 'utf8');
    assert.match(first, new RegExp(`window\\.${c.ns}\\s*=\\s*window\\.${c.ns}\\s*\\|\\|`));
    for (const f of files) assert.match(fs.readFileSync(path.join(ROOT, c.dir, f), 'utf8'), new RegExp(`window\\.${c.ns}\\.define\\('`), f);
    assert.match(fs.readFileSync(path.join(ROOT, c.main), 'utf8'), new RegExp(`window\\.${c.ns}\\.boot\\(ctx\\)`));
  });
}
