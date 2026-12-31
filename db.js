/* أثر أخضر — صفحة المجموعة: وحدة «db» (مقتطعة من group.js دون تغيير في المنطق). */
window.AtharGroup.define('db', function (ctx) {
  'use strict';
  const { state } = ctx;

  function openDatabase() {
    return new Promise((resolve,reject) => {
      if (!('indexedDB' in window)) return reject(new Error('المتصفح لا يدعم التخزين المحلي IndexedDB.'));
      const request = indexedDB.open('athar-green-monitoring',1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains('institutions')) db.createObjectStore('institutions',{keyPath:'id'});
        if (!db.objectStoreNames.contains('readings')) {
          const store = db.createObjectStore('readings',{keyPath:'id'});
          store.createIndex('institutionId','institutionId',{unique:false});
          store.createIndex('indicatorId','indicatorId',{unique:false});
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('تعذر فتح قاعدة البيانات المحلية.'));
    });
  }
  function storeRequest(storeName,mode,action) {
    return new Promise((resolve,reject) => {
      const tx = state.db.transaction(storeName,mode);
      const request = action(tx.objectStore(storeName));
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('فشلت عملية التخزين.'));
      tx.onabort = () => reject(tx.error || new Error('تم إلغاء عملية التخزين.'));
    });
  }
  const getAll = storeName => storeRequest(storeName,'readonly',store => store.getAll());
  const putItem = (storeName,item) => storeRequest(storeName,'readwrite',store => store.put(item));

  return { openDatabase, storeRequest, getAll, putItem };
});
