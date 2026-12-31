/* أثر أخضر — البصمة الكربونية المتقدمة: وحدة «db» (مقتطعة دون تغيير في المنطق). */
window.AtharCarbon.define('db', function (ctx) {
  'use strict';
  const { INSTITUTION_DB, CARBON_DB } = ctx;

  function openInstitutionDatabase() {
    return new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const openExisting = () => {
        const request = indexedDB.open(INSTITUTION_DB, 1);
        request.onupgradeneeded = () => {
          // Do not create or upgrade the environmental database from this module.
          try { request.transaction.abort(); } catch { /* no-op */ }
          reject(new Error('قاعدة المؤسسات غير موجودة. افتح خريطة القراءات أولًا حتى تُحمّل ملفات المؤسسات.'));
        };
        request.onsuccess = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains('institutions')) {
            db.close();
            reject(new Error('لم يتم العثور على مخزن المؤسسات في قاعدة القراءات.'));
            return;
          }
          resolve(db);
        };
        request.onerror = () => reject(request.error || new Error('تعذر قراءة ملفات المؤسسات.'));
        request.onblocked = () => reject(new Error('قاعدة المؤسسات مشغولة في تبويب آخر. أغلق تبويبات أثر أخضر القديمة ثم أعد المحاولة.'));
      };
      if (typeof indexedDB.databases === 'function') {
        indexedDB.databases().then(list => {
          if (!list.some(item => item.name === INSTITUTION_DB)) reject(new Error('لا توجد قاعدة مؤسسات بعد. افتح خريطة القراءات وأنشئ المؤسسة أولًا.'));
          else openExisting();
        }).catch(() => openExisting());
      } else {
        openExisting();
      }
    });
  }

  function openCarbonDatabase() {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(CARBON_DB, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('inventories')) {
          const store = db.createObjectStore('inventories', { keyPath: 'id' });
          store.createIndex('institutionId', 'institutionId', { unique: false });
        }
        if (!db.objectStoreNames.contains('activities')) {
          const store = db.createObjectStore('activities', { keyPath: 'id' });
          store.createIndex('inventoryId', 'inventoryId', { unique: false });
          store.createIndex('institutionId', 'institutionId', { unique: false });
          store.createIndex('scope', 'scope', { unique: false });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح مساحة تخزين البصمة الكربونية.'));
      request.onblocked = () => reject(new Error('تحديث قاعدة البصمة الكربونية محجوب بسبب تبويب آخر مفتوح.'));
    });
  }

  function runStore(db, storeName, mode, action) {
    return new Promise((resolve, reject) => {
      let request;
      const tx = db.transaction(storeName, mode);
      try { request = action(tx.objectStore(storeName)); }
      catch (error) { reject(error); return; }
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية التخزين.'));
      tx.onabort = () => reject(tx.error || new Error('تم إلغاء عملية التخزين.'));
    });
  }
  const getAllFrom = (db, store) => runStore(db, store, 'readonly', objectStore => objectStore.getAll());
  const putInto = (db, store, row) => runStore(db, store, 'readwrite', objectStore => objectStore.put(row));
  const deleteFrom = (db, store, id) => runStore(db, store, 'readwrite', objectStore => objectStore.delete(id));


  return { openInstitutionDatabase, openCarbonDatabase, runStore, getAllFrom, putInto, deleteFrom };
});
