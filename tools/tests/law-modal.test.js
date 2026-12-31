'use strict';
// نافذة بيانات القانون ورابط التنقل الموحّد بين الصفحات.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, optionalDeps } = require('./helpers');
const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install (jsdom)';

function load() {
  const html = fs.readFileSync(path.join(ROOT, 'laws.html'), 'utf8');
  const dom = new deps.JSDOM(html, { url: 'http://localhost/laws.html', runScripts: 'outside-only', pretendToBeVisual: true });
  const w = dom.window;
  w.HTMLDialogElement.prototype.showModal = function () { this.setAttribute('open', ''); };
  w.HTMLDialogElement.prototype.close = function () { this.removeAttribute('open'); };
  w.eval(fs.readFileSync(path.join(ROOT, 'assets/law-modal.js'), 'utf8'));
  return w;
}

test('الضغط على بيانات الإصدار يفتح نافذة بعنوان القانون وتواريخه ولا يفتح <details>', { skip }, () => {
  const w = load();
  const s = w.document.querySelector('.law-meta-details > summary');
  const ev = new w.MouseEvent('click', { bubbles: true, cancelable: true }); s.dispatchEvent(ev);
  assert.equal(ev.defaultPrevented, true);
  assert.equal(s.parentElement.open, false);
  const d = w.document.querySelector('dialog.law-modal');
  assert.ok(d && d.hasAttribute('open'));
  assert.equal(d.querySelector('h2').textContent, w.document.querySelector('.law-card h3').textContent);
  assert.ok(d.querySelectorAll('.law-modal-timeline li').length >= 2);
  assert.ok(d.querySelectorAll('.law-modal-links a').every ? [...d.querySelectorAll('.law-modal-links a')].every(a => a.rel === 'noopener' && a.target === '_blank') : true);
});

test('النافذة تُبنى لكل بطاقات القوانين (121) دون أخطاء', { skip }, () => {
  const w = load();
  const all = [...w.document.querySelectorAll('.law-meta-details')];
  assert.ok(all.length >= 121);
  all.forEach(d => { const p = w.AtharLawModal.parse(d); assert.ok(p.title && p.keys.length + p.rest.length > 0); });
});

test('كل صفحات الموقع تعرض نفس تبويبات الهيدر، بما فيها «الأنشطة» و«مساعد ISO 14001»', () => {
  const sets = {};
  for (const f of fs.readdirSync(ROOT).filter(n => n.endsWith('.html'))) {
    const m = fs.readFileSync(path.join(ROOT, f), 'utf8').match(/<nav[^>]*id="primaryNav"[^>]*>([\s\S]*?)<\/nav>/);
    if (m) sets[f] = [...m[1].matchAll(/href="([^"]+)"/g)].map(x => x[1]).join('|');
  }
  const uniq = new Set(Object.values(sets)); assert.equal(uniq.size, 1, JSON.stringify(sets));
  const links = [...uniq][0]; assert.ok(links.includes('about.html') && links.includes('iso-assistant.html') && !links.includes('activities-aspects.html'));
});
