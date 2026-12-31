قصة السكرول — الصفحة الرئيسية
==============================
المصدر: tools/story/story.js (+ land.js المولَّد، gen-land.mjs المولِّد)
الناتج: assets/story/story.js (ملف واحد IIFE بلا اتصال خارجي، متوافق مع CSP: script-src 'self')
الصورة البديلة: assets/story/poster.webp (تُعرض قبل التحميل وعند غياب WebGL أو مع «تقليل الحركة»)
المكتبات: three.js (MIT)، GSAP + ScrollTrigger (ترخيص No Charge)، Lenis (MIT) — راجع assets/story/THIRD-PARTY-LICENSES.txt
البيانات: Natural Earth عبر world-atlas (ملكية عامة) لتوليد نقاط اليابسة وحدود مصر وقت البناء فقط.

إعادة البناء (يحتاج إنترنت مرة واحدة):
  mkdir build && cd build && npm init -y
  npm install three gsap lenis world-atlas topojson-client d3-geo esbuild
  mkdir src && cp ../tools/story/story.js src/story.js && cp ../tools/story/gen-land.mjs . && node gen-land.mjs   # يولّد src/land.js
  npx esbuild src/story.js --bundle --minify --format=iife --target=es2019 --legal-comments=none --outfile=../assets/story/story.js
ثم حدّث ?v= في index.html.
السلوك: يتوقف الرسم خارج الشاشة وعند إخفاء التبويب، ويخفّض الجودة تلقائيًا على الأجهزة البطيئة، ومع «تقليل الحركة» أو غياب WebGL
تظهر الصورة الثابتة واللوحات كبطاقات عادية بلا تثبيت أو حركة.
