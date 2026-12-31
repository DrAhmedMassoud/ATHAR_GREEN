'use strict';
// النسخ الاحتياطي والاستعادة (assets/backup-restore.js) على IndexedDB وهمية.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, optionalDeps } = require('./helpers');

const deps = optionalDeps();
const skip = deps ? false : 'يتطلب npm install (jsdom + fake-indexeddb)';
const CODE = fs.readFileSync(path.join(ROOT, 'assets/backup-restore.js'), 'utf8');
const DB = 'athar-green-monitoring';

function openDb(idb) {
  return new Promise((resolve, reject) => {
    const r = idb.open(DB, 1);
    r.onupgradeneeded = () => {
      const d = r.result;
      if (!d.objectStoreNames.contains('institutions')) d.createObjectStore('institutions', { keyPath: 'id' });
      if (!d.objectStoreNames.contains('readings')) {
        const s = d.createObjectStore('readings', { keyPath: 'id' });
        s.createIndex('institutionId', 'institutionId'); s.createIndex('indicatorId', 'indicatorId');
      }
    };
    r.onsuccess = () => resolve(r.result); r.onerror = () => reject(r.error);
  });
}
const tx = (db, mode, fn) => new Promise((res, rej) => {
  const t = db.transaction(['institutions', 'readings'], mode); const out = fn(t);
  t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error);
});
async function countAll(idb) {
  const db = await openDb(idb);
  const t = db.transaction(['institutions', 'readings']);
  const a = t.objectStore('institutions').count(), b = t.objectStore('readings').count();
  await new Promise(r => { t.oncomplete = r; });
  db.close(); return [a.result, b.result];
}
async function seed(idb, institutions, readings) {
  const db = await openDb(idb);
  await new Promise((res, rej) => {
    const t = db.transaction(['institutions', 'readings'], 'readwrite');
    institutions.forEach(i => t.objectStore('institutions').put(i));
    readings.forEach(r => t.objectStore('readings').put(r));
    t.oncomplete = res; t.onerror = () => rej(t.error);
  });
  db.close();
}
async function clearAll(idb) {
  const db = await openDb(idb);
  await new Promise(res => { const t = db.transaction(['institutions', 'readings'], 'readwrite'); t.objectStore('institutions').clear(); t.objectStore('readings').clear(); t.oncomplete = res; });
  db.close();
}

function makeWindow() {
  const { JSDOM } = deps; const { indexedDB, IDBKeyRange } = deps.fakeIDB;
  const dom = new JSDOM('<!doctype html><body><div class="institution-actions"></div><div id="toastRegion"></div></body>', { runScripts: 'outside-only', url: 'http://localhost/readings.html' });
  const w = dom.window; w.indexedDB = indexedDB; w.IDBKeyRange = IDBKeyRange;
  w.__blob = null;
  w.URL.createObjectURL = b => { w.__blob = b; return 'blob:x'; }; w.URL.revokeObjectURL = () => {};
  w.HTMLAnchorElement.prototype.click = function () { w.__downloadName = this.download; };
  w.confirm = () => true;
  w.eval(CODE);
  return w;
}
const wait = ms => new Promise(r => setTimeout(r, ms));
const readBlob = (w, blob) => new Promise(r => { const fr = new w.FileReader(); fr.onload = () => r(fr.result); fr.readAsText(blob); });
const toast = w => w.document.getElementById('toastRegion').textContent;
async function restore(w, text) {
  const inp = w.document.getElementById('atharRestoreInput');
  Object.defineProperty(inp, 'files', { value: [{ size: text.length, text: async () => text }], configurable: true });
  inp.dispatchEvent(new w.Event('change')); await wait(300);
}

const INST = [{ id: 'inst-1', name: 'مؤسسة اختبار' }];
const READ = [
  { id: 'r-1', institutionId: 'inst-1', indicatorId: 1, value: '12', date: '2026-12-01', archivedAt: '2026-12-02' },
  { id: 'r-2', institutionId: 'inst-1', indicatorId: 2, value: '7', date: '2026-12-03' },
];

test('الزرّان يُحقنان في شريط المؤسسة', { skip }, () => {
  const w = makeWindow();
  assert.ok(w.document.getElementById('atharBackupBtn'));
  assert.ok(w.document.getElementById('atharRestoreBtn'));
});

test('التصدير يحفظ المؤسسات والقراءات بما فيها المؤرشفة', { skip }, async () => {
  await clearAll(deps.fakeIDB.indexedDB); await seed(deps.fakeIDB.indexedDB, INST, READ);
  const w = makeWindow(); w.document.getElementById('atharBackupBtn').click(); await wait(300);
  assert.ok(w.__blob, 'لم يُنشأ ملف');
  assert.match(w.__downloadName, /^athar-backup-\d{4}-\d{2}-\d{2}\.json$/);
  const data = JSON.parse(await readBlob(w, w.__blob));
  assert.equal(data.app, 'athar-green'); assert.equal(data.kind, 'monitoring-backup');
  assert.equal(data.institutions.length, 1); assert.equal(data.readings.length, 2);
  assert.ok(data.readings.some(r => r.archivedAt));
});

test('دورة كاملة: تصدير ثم مسح ثم استعادة تعيد كل شيء', { skip }, async () => {
  const idb = deps.fakeIDB.indexedDB;
  await clearAll(idb); await seed(idb, INST, READ);
  const w = makeWindow(); w.document.getElementById('atharBackupBtn').click(); await wait(300);
  const text = await readBlob(w, w.__blob);
  await clearAll(idb); assert.deepEqual([...await countAll(idb)], [0, 0]);
  await restore(w, text);
  assert.deepEqual([...await countAll(idb)], [1, 2]);
});

test('الاستعادة دمج: لا تحذف سجلات موجودة وتحدّث المتطابقة', { skip }, async () => {
  const idb = deps.fakeIDB.indexedDB;
  await clearAll(idb);
  await seed(idb, INST, [{ id: 'r-keep', institutionId: 'inst-1', indicatorId: 9, value: '1' }, { id: 'r-2', institutionId: 'inst-1', indicatorId: 2, value: 'قديم' }]);
  const file = JSON.stringify({ app: 'athar-green', kind: 'monitoring-backup', format: 1, institutions: INST, readings: READ });
  const w = makeWindow(); await restore(w, file);
  const db = await openDb(idb);
  const all = await new Promise(r => { const q = db.transaction('readings').objectStore('readings').getAll(); q.onsuccess = () => r(q.result); });
  db.close();
  assert.equal(all.length, 3, 'r-keep + r-1 + r-2');
  assert.ok(all.find(r => r.id === 'r-keep'));
  assert.equal(all.find(r => r.id === 'r-2').value, '7');
});

test('ملف غير صالح يُرفض دون المساس بالبيانات', { skip }, async () => {
  const idb = deps.fakeIDB.indexedDB;
  await clearAll(idb); await seed(idb, INST, READ);
  const w = makeWindow();
  const bads = [
    ['not json', /JSON/],
    ['{"app":"x"}', /ليس ملف نسخة/],
    [JSON.stringify({ app: 'athar-green', kind: 'monitoring-backup', format: 99, institutions: [], readings: [] }), /غير مدعوم/],
    [JSON.stringify({ app: 'athar-green', kind: 'monitoring-backup', format: 1, institutions: [{ name: 'بلا id' }], readings: [] }), /معرّف/],
    [JSON.stringify({ app: 'athar-green', kind: 'monitoring-backup', format: 1, institutions: 'x', readings: [] }), /بنية/],
  ];
  for (const [text, re] of bads) {
    w.document.getElementById('toastRegion').textContent = '';
    await restore(w, text);
    assert.match(toast(w), re);
    assert.deepEqual([...await countAll(idb)], [1, 2], 'تغيّرت البيانات بعد ملف سيئ');
  }
});

test('إلغاء التأكيد لا يكتب شيئًا', { skip }, async () => {
  const idb = deps.fakeIDB.indexedDB; await clearAll(idb);
  const w = makeWindow(); w.confirm = () => false;
  await restore(w, JSON.stringify({ app: 'athar-green', kind: 'monitoring-backup', format: 1, institutions: INST, readings: READ }));
  assert.deepEqual([...await countAll(idb)], [0, 0]);
});

test('مراجع المؤسسة (institutionRefs) تُحفظ وتُستعاد مع ملف المؤسسة', { skip }, async () => {
  const idb = deps.fakeIDB.indexedDB;
  const inst = [{ id: 'inst-1', name: 'مؤسسة', institutionRefs: { 61: { kind: 'target', direction: 'lower', targetValue: 100, unit: 'kg/day', indicatorId: 61, groupId: 9 } } }];
  await clearAll(idb); await seed(idb, inst, []);
  const w = makeWindow(); w.document.getElementById('atharBackupBtn').click(); await wait(300);
  const text = await readBlob(w, w.__blob);
  assert.equal(JSON.parse(text).institutions[0].institutionRefs['61'].targetValue, 100);
  await clearAll(idb); await restore(w, text);
  const db = await openDb(idb);
  const got = await new Promise(r => { const q = db.transaction('institutions').objectStore('institutions').get('inst-1'); q.onsuccess = () => r(q.result); });
  db.close();
  assert.equal(got.institutionRefs['61'].unit, 'kg/day');
});
