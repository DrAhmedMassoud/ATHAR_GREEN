'use strict';
// أدوات مشتركة للاختبارات: تحميل ملفات المتصفح (IIFE) داخل نافذة وهمية بدون أي مكتبات.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..', '..');

function loadBrowserScript(relPath, extraGlobals = {}) {
  const window = { ...extraGlobals };
  window.window = window;
  const sandbox = vm.createContext({
    window, console, Date, Math, Number, String, Array, Object, JSON, Promise, Set, Map, RegExp, Error, Intl,
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    indexedDB: undefined,
    document: { addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], readyState: 'complete' },
    ...extraGlobals,
  });
  const code = fs.readFileSync(path.join(ROOT, relPath), 'utf8');
  vm.runInContext(code, sandbox, { filename: relPath });
  return window;
}

// jsdom و fake-indexeddb اختياريان: إن لم يُثبَّتا تُتخطى اختبارات DOM بدل أن تفشل.
function optionalDeps() {
  try { return { JSDOM: require('jsdom').JSDOM, fakeIDB: require('fake-indexeddb') }; }
  catch (e) { return null; }
}

module.exports = { ROOT, loadBrowserScript, optionalDeps };
