# نشر أثر أخضر على GitHub Pages | GitHub Pages deployment

## قبل البدء | Before you start

- تحتاج إلى حساب GitHub.
- لا تحتاج إلى شراء استضافة منفصلة لهذا النمط من النشر.
- GitHub Pages يقدم الاستضافة الثابتة؛ ولا يحوّل المشروع إلى خادم قاعدة بيانات أو نظام حسابات.
- عند استخدام GitHub Free، يكون GitHub Pages متاحًا للمستودعات العامة. راجع خطتك وإعدادات المستودع إذا اخترت مستودعًا خاصًا.

## الخطوات | Steps

### 1. أنشئ مستودعًا

1. افتح GitHub واضغط **New repository**.
2. اكتب اسمًا مثل `athar-green`.
3. اختر **Public** إذا كنت تريد الاستفادة من GitHub Pages ضمن الخطة المجانية، مع الانتباه إلى أن ملفات الشفرة والمستندات المضافة للمستودع ستكون عامة.
4. لا تضف README تلقائيًا؛ الحزمة تتضمن README بالفعل.
5. أنشئ المستودع.

### 2. ارفع ملفات المشروع في جذر المستودع

**الطريقة الأسهل: GitHub Desktop**

1. نزّل وثبّت GitHub Desktop من الموقع الرسمي إذا لم يكن موجودًا لديك.
2. من GitHub Desktop اختر **File → Clone repository** ثم اختر المستودع الذي أنشأته.
3. فك ضغط `Athar_Green_GitHub_1_9_1.zip` وافتح المجلد الناتج.
4. انسخ **كل محتويات** مجلد المشروع إلى مجلد المستودع المحلي الذي فتحته في GitHub Desktop. وافق على دمج المجلدات عند السؤال.
5. تأكد من نسخ المجلد المخفي `.github` والملف `.nojekyll` أيضًا؛ فعّل عرض الملفات المخفية في Windows إذا لم يظهر `.github`.
6. تأكد أن `index.html` موجود في جذر المستودع مباشرة، وليس داخل مجلد فرعي باسم `Athar_Green_GitHub_1_9_1` أو `Green Impact`.
7. في GitHub Desktop اكتب رسالة مثل `Prepare Athar Green 1.9.1 for Pages` ثم اضغط **Commit to main** وبعدها **Push origin**.

يمكنك بدلًا من ذلك رفع الملفات من واجهة GitHub على دفعات، مع الحرص على تضمين الملفات المخفية.

### 3. فعّل GitHub Pages

1. افتح **Settings** داخل المستودع.
2. من القائمة الجانبية افتح **Pages**.
3. عند **Build and deployment** اجعل **Source = GitHub Actions**.
4. لا تختَر نشرًا من مجلد `docs` أو `/(root)`؛ ملف الـ workflow المرفق هو المسؤول عن التجهيز والنشر.

### 4. تحقق من النشر

1. افتح تبويب **Actions**.
2. افتح سير العمل `Validate and deploy Athar Green to GitHub Pages`.
3. يجب أن يمر فحص الملفات المحلية وJavaScript قبل النشر.
4. بعد نجاح العملية، ستجد عنوان الموقع في **Settings → Pages** وكذلك في بيئة النشر `github-pages`.
5. افتح الرابط واختبر الرئيسية، خريطة القراءات، صفحة مجموعة، التشريعات، المحاضرات، واللغة الإنجليزية.

### 5. تحديث الموقع

ارفع أي تعديل جديد إلى الفرع `main`. سيعيد GitHub تشغيل الفحص ثم ينشر النسخة الجديدة تلقائيًا. ويمكن تشغيل workflow يدويًا من تبويب **Actions**.

## ماذا يفعل ملف النشر؟ | What the workflow does

الملف `.github/workflows/deploy-pages.yml` يقوم بالآتي:

1. يستنسخ المستودع.
2. يشغّل `python3 tools/check_site.py` للتحقق من الملفات وروابط HTML/CSS وصياغة JavaScript.
3. يجهز نسخة ملفات ثابتة دون مجلد `.git` أو ملفات سير العمل.
4. يرفع الناتج إلى GitHub Pages وينشره.

لا توجد مفاتيح API أو كلمات مرور أو متغيرات سرية مطلوبة لهذا النمط.

## حل المشكلات | Troubleshooting

- **لم يظهر الموقع بعد رفع الملفات:** راجع تبويب Actions وتأكد من نجاح workflow.
- **ظهرت صفحة 404:** تأكد من وجود `index.html` في جذر المستودع، وأن Pages مضبوط على GitHub Actions.
- **الصفحة تفتح لكن صورة أو صفحة داخلية لا تعمل:** شغّل `python tools/check_site.py` محليًا، ثم راجع سجل Actions.
- **التعديل لا يظهر فورًا:** افتح الصفحة في نافذة خاصة أو نفّذ تحديثًا قويًا للمتصفح.
- **الموقع عام ولا تريد عرض الملفات:** اجعل المستودع خاصًا، ثم تحقق من أن خطة GitHub لديك تدعم GitHub Pages للمستودعات الخاصة.

## مهم قبل دعوة المؤسسات

GitHub Pages ينشر ملفات واجهة التطبيق فقط. بيانات كل مستخدم تبقى في متصفحه. لا توجد مشاركة تلقائية للقراءات أو تسجيل دخول مؤسسي أو مزامنة بين الأجهزة في الإصدار الحالي. راجع [DATA_AND_MULTI_INSTITUTION_AR_EN.md](DATA_AND_MULTI_INSTITUTION_AR_EN.md).

---

# English quick guide

1. Create a GitHub repository, for example `athar-green`.
2. Upload the **contents** of this package to the repository root. `index.html` must be at the root, not inside another `Green Impact` directory. Keep `.github/` and `.nojekyll`.
3. Use the `main` branch.
4. Open **Settings → Pages** and choose **GitHub Actions** as the publishing source.
5. The included workflow validates the site and deploys it after every push to `main`.
6. Check **Actions** for the deployment result and **Settings → Pages** for the published URL.

The Pages deployment hosts only the static app. It does not add authentication or centralized multi-user data storage.
