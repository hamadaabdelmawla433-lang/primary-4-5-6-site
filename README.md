# مراجعة المعاصر — إنجليزي ابتدائي (Primary 4 · 5 · 6)

موقع ثابت (HTML + CSS + JS) من غير أي build ولا سيرفر. ارفع الملفات زي ما هي في روت الريبو.

## الملفات
- `index.html` — صفحة البداية: التلات صفوف، والأرقام بتتقرأ من ملفات البيانات نفسها.
- `p4.html` / `p5.html` / `p6.html` — صفحة كل صف.
- `data-p4.js` / `data-p5.js` / `data-p6.js` — بيانات الأسئلة (`window.BOOK`).
- `app.js` — المحرّك (نفس محرّك موقع الإعدادي) + دعم أنواع: mcq, fill-in, complete_box, reading_mcq, reading_question, correction, rewrite, punctuation/punctuate, paragraph, writing.
- `styles.css` / `kids.css` / `theme.css` — الستايل، وألوان كل صف في `theme.css` (`body.g4`, `body.g5`, `body.g6`).

## تحديث البيانات
بدّل ملف `data-pX.js` بس. الأرقام في صفحة البداية والصفحات بتتحدّث لوحدها من الملف.
