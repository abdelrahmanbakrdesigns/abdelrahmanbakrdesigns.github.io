# بناء الموقع
- المحتوى والكود كله في `assets/site.js` والشكل في `assets/site.css`. القالب في `_build/template.html`.
- متعدلش `index.html` ولا صفحات الفولدرات بإيدك: بتتولد من جديد.
- بعد أي تعديل شغّل `node _build/build.mjs` من جذر الريبو (محتاج playwright)، وبعدين commit وpush.
- الروابط القديمة زي `/#packages` و`/#project-badya` لسه شغالة وبتتحول لصفحتها.
