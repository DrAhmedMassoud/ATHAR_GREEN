/* أثر أخضر — نسخة احتياطية واستعادة لبيانات المؤسسات والقراءات (IndexedDB: athar-green-monitoring)
   - التصدير: ملف JSON يحتوي كل المؤسسات والقراءات (بما فيها المؤرشفة).
   - الاستعادة: دمج (إضافة/تحديث بنفس المعرّف)؛ لا تحذف شيئًا موجودًا.
   لا يغيّر بنية قاعدة البيانات ولا يعدّل أي ملف آخر. */
(() => {
  'use strict';
  const DB_NAME = 'athar-green-monitoring';
  const DB_VERSION = 1;
  const APP = 'athar-green';
  const KIND = 'monitoring-backup';
  const FORMAT = 1;
  const MAX_FILE_BYTES = 50 * 1024 * 1024;
  const isEn = () => localStorage.getItem('athar_lang') === 'en';
  const T = (ar, en) => (isEn() ? en : ar);

  function openDb() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error(T('المتصفح لا يدعم التخزين المحلي.', 'This browser does not support IndexedDB.')));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains('institutions')) db.createObjectStore('institutions', { keyPath: 'id' });
        if (!db.objectStoreNames.contains('readings')) {
          const s = db.createObjectStore('readings', { keyPath: 'id' });
          s.createIndex('institutionId', 'institutionId', { unique: false });
          s.createIndex('indicatorId', 'indicatorId', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error(T('تعذر فتح قاعدة البيانات.', 'Could not open the database.')));
      req.onblocked = () => reject(new Error(T('القاعدة مشغولة في تبويب آخر؛ أغلقه وأعد المحاولة.', 'Database is busy in another tab; close it and retry.')));
    });
  }

  const getAll = (db, name) => new Promise((resolve, reject) => {
    const r = db.transaction(name, 'readonly').objectStore(name).getAll();
    r.onsuccess = () => resolve(r.result || []);
    r.onerror = () => reject(r.error);
  });

  function toast(msg, type) {
    const region = document.getElementById('toastRegion');
    if (!region) { alert(msg); return; }
    const n = document.createElement('div');
    n.className = 'toast' + (type === 'error' ? ' toast-error' : '');
    n.textContent = msg;
    region.append(n);
    setTimeout(() => n.remove(), 5000);
  }

  async function exportBackup() {
    const db = await openDb();
    try {
      const [institutions, readings] = await Promise.all([getAll(db, 'institutions'), getAll(db, 'readings')]);
      if (!institutions.length && !readings.length) {
        toast(T('لا توجد بيانات لحفظها بعد.', 'There is no data to back up yet.'), 'error');
        return;
      }
      const payload = { app: APP, kind: KIND, format: FORMAT, exportedAt: new Date().toISOString(), institutions, readings };
      const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'athar-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
      toast(T(`تم حفظ نسخة احتياطية: ${institutions.length} مؤسسة و${readings.length} قراءة. احتفظ بالملف خارج GitHub.`,
        `Backup saved: ${institutions.length} institutions and ${readings.length} readings. Keep the file outside GitHub.`));
    } finally { db.close(); }
  }

  function validate(data) {
    if (!data || typeof data !== 'object' || data.app !== APP || data.kind !== KIND) {
      throw new Error(T('هذا ليس ملف نسخة احتياطية من أثر أخضر.', 'This is not an Athar Green backup file.'));
    }
    if (data.format !== FORMAT) throw new Error(T('إصدار ملف النسخة غير مدعوم.', 'Unsupported backup format version.'));
    if (!Array.isArray(data.institutions) || !Array.isArray(data.readings)) {
      throw new Error(T('بنية الملف غير صحيحة.', 'Invalid file structure.'));
    }
    const bad = [...data.institutions, ...data.readings].some(x => !x || typeof x !== 'object' || typeof x.id !== 'string' || !x.id);
    if (bad) throw new Error(T('الملف يحتوي سجلات بدون معرّف صالح.', 'File contains records without a valid id.'));
    const ids = new Set(data.institutions.map(i => i.id));
    const orphan = data.readings.filter(r => r.institutionId && !ids.has(r.institutionId)).length;
    return { orphan };
  }

  function writeAll(db, data) {
    return new Promise((resolve, reject) => {
      const tx = db.transaction(['institutions', 'readings'], 'readwrite');
      const inst = tx.objectStore('institutions');
      const read = tx.objectStore('readings');
      data.institutions.forEach(i => inst.put(i));
      data.readings.forEach(r => read.put(r));
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error(T('أُلغيت الاستعادة ولم يتغير شيء.', 'Restore aborted; nothing was changed.')));
    });
  }

  async function restoreFromFile(file) {
    if (!file) return;
    if (file.size > MAX_FILE_BYTES) throw new Error(T('الملف كبير جدًا.', 'File is too large.'));
    let data;
    try { data = JSON.parse(await file.text()); }
    catch (e) { throw new Error(T('تعذرت قراءة الملف (JSON غير صالح).', 'Could not read the file (invalid JSON).')); }
    const { orphan } = validate(data);
    const msg = T(
      `سيتم دمج ${data.institutions.length} مؤسسة و${data.readings.length} قراءة في هذا المتصفح.\n` +
      'السجلات بنفس المعرّف ستُحدَّث بما في الملف، ولن يُحذف أي شيء موجود.' +
      (orphan ? `\nتنبيه: ${orphan} قراءة مرتبطة بمؤسسة غير موجودة في الملف.` : '') + '\nمتابعة؟',
      `${data.institutions.length} institutions and ${data.readings.length} readings will be merged into this browser.\n` +
      'Records with the same id are updated from the file; nothing existing is deleted.' +
      (orphan ? `\nNote: ${orphan} readings reference an institution not in the file.` : '') + '\nContinue?');
    if (!window.confirm(msg)) return;
    const db = await openDb();
    try { await writeAll(db, data); } finally { db.close(); }
    toast(T('تمت الاستعادة بنجاح. جارٍ تحديث الصفحة…', 'Restore complete. Reloading…'));
    setTimeout(() => location.reload(), 1200);
  }

  function inject() {
    const host = document.querySelector('.institution-actions');
    if (!host || document.getElementById('atharBackupBtn')) return;
    const mk = (id, ar, en) => {
      const b = document.createElement('button');
      b.type = 'button'; b.id = id; b.className = 'action-button action-light';
      b.dataset.ar = ar; b.dataset.en = en; b.textContent = T(ar, en);
      return b;
    };
    const backup = mk('atharBackupBtn', '⬇ حفظ نسخة احتياطية', '⬇ Save backup');
    const restore = mk('atharRestoreBtn', '⬆ استعادة نسخة', '⬆ Restore backup');
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'application/json,.json'; input.hidden = true; input.id = 'atharRestoreInput';
    const fail = e => toast((e && e.message) || T('حدث خطأ غير متوقع.', 'Unexpected error.'), 'error');
    backup.addEventListener('click', () => exportBackup().catch(fail));
    restore.addEventListener('click', () => input.click());
    input.addEventListener('change', () => {
      const f = input.files && input.files[0];
      input.value = '';
      restoreFromFile(f).catch(fail);
    });
    host.append(backup, restore, input);
    if (!document.getElementById('atharBackupStyle')) {
      const st = document.createElement('style');
      st.id = 'atharBackupStyle';
      st.textContent = '.institution-actions{flex-wrap:wrap}.institution-actions .control-select{min-width:200px}';
      document.head.append(st);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
