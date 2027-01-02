{
/* زائر إعلان YouTube (?src=yt أو gclid/gbraid/wbraid): رقم واحد بس، والمصدر مكتوب في رسالة واتساب */
let YT=false;
try{const q=new URLSearchParams(location.search);if(q.get('src')==='yt'||q.has('gclid')||q.has('gbraid')||q.has('wbraid'))sessionStorage.setItem('abd-src','yt');YT=sessionStorage.getItem('abd-src')==='yt'}catch(e){YT=/[?&](src=yt|gclid=|gbraid=|wbraid=)/.test(location.search)}
/* لينك إعلان YouTube: ?src=yt&rep=neveen أو ?src=yt&rep=rehab، ومن غير rep = نيفين */
const YT_REPS={neveen:'01133978382',rehab:'01111262632'};let REP='neveen';
if(YT)try{const r=new URLSearchParams(location.search).get('rep');if(YT_REPS[r])sessionStorage.setItem('abd-rep',r);const v=sessionStorage.getItem('abd-rep');if(YT_REPS[v])REP=v}catch(e){const m=location.search.match(/[?&]rep=(neveen|rehab)/);if(m)REP=m[1]}
/* قياس Google Ads: لزوار الإعلان بس. كل ضغطة واتساب = تحويل "WhatsApp Click" */
if(YT){const g=document.createElement('script');g.async=true;g.src='https://www.googletagmanager.com/gtag/js?id=AW-18660484911';document.head.appendChild(g);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','AW-18660484911')}
const waHit=()=>{if(YT)gtag('event','conversion',{send_to:'AW-18660484911/pyszCJPWy9odEK_OgcJF',value:1,currency:'EGP'})};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a[href*="wa.me/"]'))waHit()},true);
const PHONES=YT?[YT_REPS[REP]]:['01018897939','01133978382'];const WA='20'+PHONES[0].slice(1),PHONE=PHONES[0];
let AR=true;
try{AR=localStorage.getItem('abd-lang')!=='en'}catch(e){}
const T=(a,e)=>AR?a:e, L=x=>Array.isArray(x)?x[AR?0:1]:x;
const n=x=>Math.round(x).toLocaleString('en-US');
const egp=x=>T(n(x)+' ج.م','EGP '+n(x));
const dig=s=>String(s??'').replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776).replace(/٫/g,'.');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const wa=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(YT?t+'\n(من إعلان YouTube)':t);
const waNum=n=>YT?wa(T('السلام عليكم، عايز أستفسر عن التشطيب','Hello, I would like to ask about finishing')):'https://wa.me/20'+n.slice(1);
const telNum=n=>'tel:+20'+n.slice(1);
const phones=(cls='')=>`<div class="phones ${cls}">${PHONES.map(n=>`<div class="ph-row"><span class="ph-num" dir="ltr">${n}</span><a class="ph-btn" href="${telNum(n)}">${T('اتصال','Call')}</a><a class="ph-btn wa" href="${waNum(n)}" target="_blank" rel="noopener">WhatsApp</a></div>`).join('')}</div>`;
const rq=()=>{const d=new Date();return 'ABD-'+String(d.getFullYear()).slice(2)+String(d.getMonth()+1).padStart(2,'0')+String(d.getDate()).padStart(2,'0')+'-'+Math.floor(1000+Math.random()*9000)};

/* ===== Prices & content managed by the admin (Phase 1 config; moves to the dashboard DB) ===== */
const CFG={
 updated:'2026-12-26',
 levels:{medium:{n:['Medium','Medium'],rate:8000,f:1},premium:{n:['Premium','Premium'],rate:11500,f:1.4},diamond:{n:['Diamond','Diamond'],rate:15500,f:1.9},luxury:{n:['Luxury','Luxury'],rate:20700,f:2.5}},
 state:{brick:{n:['طوب أحمر','Red brick'],m:1},half:{n:['نصف تشطيب','Semi-finished'],m:.72},done:{n:['تشطيب قائم','Already finished'],m:.6},reno:{n:['تجديد (بالهدم)','Renovation (with demolition)'],m:.9}},
 unit:{apt:{n:['شقة','Apartment'],m:1},duplex:{n:['دوبلكس','Duplex'],m:1.05},th:{n:['تاون هاوس','Townhouse'],m:1.08},villa:{n:['فيلا','Villa'],m:1.12}},
 bath:38000,kitchen:140000,designM2:450,furnishM2:5500,sup:[17,20],
 offers:[{on:true,t:['قيمة المعاينة بترجعلك كاملة عند التعاقد، وتصميم 2D مجاني مع كل باقة','The site-visit fee is fully refunded when you contract, and 2D design is free with every package']}],
 d2:150,d3:250,
 budgets:[['من 900 ألف لـ 1.5 مليون','EGP 900K to 1.5M'],['من 1.5 لـ 3 مليون','EGP 1.5M to 3M'],['أكتر من 3 مليون','Over EGP 3M'],['لسه مش محدد','Not decided yet']],
 addr:['المقطم، شارع 9 بجوار الركن الرياضي، المول الجديد رقم 7971','New Mall No. 7971, Street 9, next to Al-Rokn Al-Riyadi, Mokattam, Cairo'],
 hours:['السبت للخميس، من 10 الصبح لـ 8 بالليل','Saturday to Thursday, 10 AM to 8 PM'],
 map:'https://www.google.com/maps/search/?api=1&query=%D8%A7%D9%84%D9%85%D9%82%D8%B7%D9%85%20%D8%B4%D8%A7%D8%B1%D8%B9%209%20%D8%A8%D8%AC%D9%88%D8%A7%D8%B1%20%D8%A7%D9%84%D8%B1%D9%83%D9%86%20%D8%A7%D9%84%D8%B1%D9%8A%D8%A7%D8%B6%D9%8A%20%D8%A7%D9%84%D9%85%D9%88%D9%84%20%D8%A7%D9%84%D8%AC%D8%AF%D9%8A%D8%AF%207971%20%D8%A7%D9%84%D9%82%D8%A7%D9%87%D8%B1%D8%A9'
};
const svcImg=s=>`<div class="fig" style="aspect-ratio:16/10;${s[6]==='contain'?'background:#fff':''}"><img src="${s[5]}" alt="${esc(L(s[1]))}" loading="eager" decoding="async" style="width:100%;height:100%;object-fit:${s[6]||'cover'};display:block"></div>`;

/* ===== Content ===== */
const NAV=[['home','الرئيسية','Home'],['services','خدماتنا','Services',1],['projects','مشروعاتنا','Projects',1],['packages','الباقات والأسعار','Packages',1],['calculator','احسب التكلفة','Calculator',1],['testimonials','آراء العملاء','Testimonials',1],['abroad','المصريين بالخارج','Living abroad',1],['contact','تواصل معنا','Contact',1],['about','من نحن','About us'],['process','مراحل العمل','Our process'],['warranty','الضمانات','Warranty'],['gallery','معرض التصاميم','Design gallery'],['finalfile','الملف النهائي للعميل','Final client file'],['inspiration','مركز الإلهام','Inspiration'],['quiz','اكتشف ذوقك','Style quiz']];
const SVC=[
 ['2d',['التصميم ثنائي الأبعاد 2D','2D design'],['مخططات التوزيع والفرش والأسقف والكهرباء والسباكة جاهزة للتنفيذ.','Layout, furniture, ceiling, electrical and plumbing plans ready for site.'],'bedroom',2,'assets/services/2d-plan.webp','cover'],
 ['3d',['التصميم ثلاثي الأبعاد 3D','3D design'],['رندرات واقعية لكل فراغ قبل ما تبدأ أي أعمال في الموقع.','Photoreal renders of every space before any work starts on site.'],'living',3,'assets/services/3d-render.webp','cover'],
 ['finishing',['التشطيبات الداخلية المتكاملة','Complete interior finishing'],['من التأسيسات حتى آخر طبقة دهان، بفريق تنفيذ تابع للشركة.','From rough-ins to the final coat of paint, by the company’s own site team.'],'kitchen',0,'assets/services/finishing.webp','cover'],
 ['supervision',['الإشراف الهندسي على التنفيذ','Engineering supervision'],['مهندس مسؤول، استلامات مرحلية، ونظام جودة موثق.','A responsible engineer, staged inspections and a documented quality system.'],'bath',1,'assets/projects/company/meeting-table.webp','cover'],
 ['units',['تشطيب الشقق والفيلات والتاون هاوس','Apartments, villas & townhouses'],['خبرة في الوحدات السكنية بكل أنواعها ومساحاتها.','Experience across residential units of every type and size.'],'bedroom',0,'assets/services/units.webp','cover'],
 ['turnkey',['التشطيب والفرش المتكامل','Turnkey finishing & furnishing'],['بالتنسيق مع عبد الرحمن بكر فيرنيتشر: تستلم وحدتك جاهزة للسكن.','With Abdelrahman Bakr Furniture: move into a ready-to-live home.'],'living',2,'assets/projects/shorouk-villa/01.webp','cover'],
 ['kitchens',['المطابخ والأعمال الخشبية','Kitchens & joinery'],['مطابخ ودريسنج ووحدات تلفزيون تصنيع مصنعنا بمقاسات موقعك.','Kitchens, dressing rooms and TV units made in our factory to your site measurements.'],'kitchen',3,'assets/projects/maadi/01.webp','cover']];
// Real entries use bilingual pairs [Arabic, English], optional verified facts,
// and ordered media [{src,alt:[ar,en],width,height}]. The first image is the cover.
// Optional video: {src,poster,width,height,captions:[{src,lang,label}]}.
// Replace a matching example in place to keep its existing route; omit unknown facts.
const VERIFIED_PROJECTS = [
 {
  "id": "badya",
  "area": 210,
  "dur": 6,
  "n": [
   "شقة باديا",
   "Badya Apartment"
  ],
  "loc": [
   "باديا",
   "Badya"
  ],
  "t": "apt",
  "desc": [
   "في شقة باديا، الإضاءة المخفية بتبرز تفاصيل الأسقف والحوائط. في الصور والفيديو هتشوف الشقة بعد التشطيب والفرش، من الريسبشن والسفرة لغرف النوم والمطبخ والحمامات.",
   "In this Badya apartment, concealed lighting brings out the ceiling and wall details. The photos and video show the furnished apartment after finishing, from the living and dining areas to the bedrooms, kitchen and bathrooms."
  ],
  "media": [
   {
    "src": "assets/projects/badya/bedroom.webp",
    "alt": [
     "غرفة النوم الرئيسية بإضاءة مخفية وألوان هادية",
     "Main bedroom with concealed lighting and soft colours"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/badya/dining.webp",
    "alt": [
     "السفرة وإضاءة السقف المثلث",
     "Dining area with triangular ceiling lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/living.webp",
    "alt": [
     "الريسبشن بإضاءة دائرية في السقف",
     "Living area with circular ceiling lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/kitchen.webp",
    "alt": [
     "المطبخ بوحدات خضرا وإضاءة تحت الوحدات",
     "Kitchen with green cabinetry and under-cabinet lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/entrance.webp",
    "alt": [
     "ركن عند المدخل بمراية مقوّسة وإضاءة دافئة",
     "Entrance detail with an arched mirror and warm lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/dressing.webp",
    "alt": [
     "غرفة الملابس بأبواب زجاجية وإضاءة داخلية",
     "Dressing room with glass doors and cabinet lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/twin-bedroom.webp",
    "alt": [
     "غرفة بسريرين وخلفية مضيئة",
     "Twin bedroom with illuminated wall detail"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/vanity.webp",
    "alt": [
     "حوض الحمام ومراية بإضاءة مخفية",
     "Bathroom vanity and mirror with concealed lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/badya/bathroom.webp",
    "alt": [
     "الحمام بتفاصيل داكنة ورفوف مضيئة",
     "Bathroom with dark accents and illuminated shelving"
    ],
    "width": 1013,
    "height": 1800
   }
  ],
  "video": {
   "src": "assets/projects/badya/video.mp4",
   "width": 640,
   "height": 1138,
   "poster": "assets/projects/badya/living.webp"
  },
  "lvl": "luxury",
  "sv": "full"
 },
 {
  "id": "shorouk-villa",
  "area": 500,
  "approx": true,
  "dur": 5,
  "n": [
   "فيلا الشروق",
   "El Shorouk Villa"
  ],
  "loc": [
   "الشروق",
   "El Shorouk"
  ],
  "t": "villa",
  "lvl": "premium",
  "sv": "full",
  "desc": [
   "فيلا اتسلمت متشطبة ومفروشة بالكامل: ريسبشن وسفرة تحت السلم، مطبخ أبيض بوحدات زجاج أسود، 3 غرف نوم، وحمامات بمرايات مضاءة. التشطيب من Designs والأثاث من مصنعنا.",
   "A villa handed over finished and fully furnished: reception, dining under the stairs, a white kitchen with black glass units, 3 bedrooms and bathrooms with lit mirrors. Finishing by Designs, furniture from our own factory."
  ],
  "media": [
   {
    "src": "assets/projects/shorouk-villa/01.webp",
    "alt": [
     "ريسبشن بكنب بيج وإضاءة دائرية",
     "Reception with beige sofas and ring lighting"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/02.webp",
    "alt": [
     "سفرة بيضاوية جنب السلم",
     "Oval dining table by the stairs"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/03.webp",
    "alt": [
     "السفرة والمدخل",
     "Dining area and entrance"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/04.webp",
    "alt": [
     "مطبخ أبيض بوحدات علوية زجاج أسود",
     "White kitchen with black glass upper units"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/05.webp",
    "alt": [
     "غرفة نوم رئيسية بوحدة شاشة",
     "Main bedroom with a TV unit"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/06.webp",
    "alt": [
     "غرفة بسريرين وإضاءة خطية",
     "Twin bedroom with linear lighting"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/07.webp",
    "alt": [
     "غرفة بنات بدولاب أبيض",
     "Girls’ bedroom with a white wardrobe"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/08.webp",
    "alt": [
     "حمام بمراية عضوية مضاءة",
     "Bathroom with a lit organic mirror"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/09.webp",
    "alt": [
     "حوض ومراية بيضاوية مضاءة",
     "Vanity with a lit oval mirror"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-villa/10.webp",
    "alt": [
     "تسريحة بمراية مضاءة",
     "Dressing table with a lit mirror"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/shorouk-villa/video.mp4",
   "poster": "assets/projects/shorouk-villa/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "maadi",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع المعادي",
   "Maadi Project"
  ],
  "loc": [
   "المعادي",
   "Maadi"
  ],
  "lvl": "diamond",
  "sv": "finish",
  "desc": [
   "ريسبشن مفتوح على مطبخ أمريكي بجزيرة، بورسلين بعروق واضحة، تراك ماجنتك، وتجاليد خشب فاتح في الغرف. الحمامات بكبائن سكوريت ووحدات بمقاس المكان.",
   "An open reception with an island kitchen, veined porcelain, magnetic track lighting and light wood cladding in the bedrooms. Bathrooms with tempered-glass showers and made-to-measure units."
  ],
  "media": [
   {
    "src": "assets/projects/maadi/01.webp",
    "alt": [
     "مطبخ أمريكي بجزيرة رخام",
     "Open kitchen with a marble island"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/02.webp",
    "alt": [
     "المطبخ والجزيرة من زاوية تانية",
     "The kitchen and island from another angle"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/03.webp",
    "alt": [
     "ريسبشن بتراك ماجنتك أسود",
     "Reception with black magnetic track"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/04.webp",
    "alt": [
     "الريسبشن والواجهة الزجاج",
     "The reception and glass front"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/05.webp",
    "alt": [
     "غرفة بتجاليد خشب وإضاءة خطية",
     "Room with wood cladding and linear light"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/06.webp",
    "alt": [
     "تجاليد خشب فاتح بخطوط سودا",
     "Light wood cladding with black lines"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/07.webp",
    "alt": [
     "كابينة شاور سكوريت",
     "Tempered-glass shower"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/maadi/08.webp",
    "alt": [
     "وحدة حمام غامقة بمراية",
     "Dark bathroom unit with a mirror"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/maadi/video.mp4",
   "poster": "assets/projects/maadi/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "fayoum",
  "area": 150,
  "dur": 3,
  "n": [
   "مشروع الفيوم",
   "Fayoum Project"
  ],
  "desc": [
   "في مشروع الفيوم، الإضاءة المخفية بتربط بين الريسبشن والسفرة، والخشب بيظهر في غرف النوم والدريسنج. المطبخ والحمامات فيهم درجات أغمق وتفاصيل مختلفة.",
   "In this Fayoum project, concealed lighting connects the living and dining areas, while wood finishes carry through to the bedroom and dressing area. The kitchen and bathrooms use darker accents."
  ],
  "media": [
   {
    "src": "assets/projects/fayoum/living.webp",
    "alt": [
     "الريسبشن بإضاءة مخفية وقعدة باللون الأزرق والبيج",
     "Living area with concealed lighting and blue and beige seating"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/dining.webp",
    "alt": [
     "السفرة وطاولة وكراسي بألوان فاتحة",
     "Dining area with light-toned furniture"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/entry.webp",
    "alt": [
     "مدخل بإضاءة على الحائط وكونسول",
     "Entry with wall lighting and a console"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/bedroom.webp",
    "alt": [
     "غرفة نوم بتفاصيل خشب وإضاءة دافية",
     "Bedroom with wood details and warm lighting"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/dressing.webp",
    "alt": [
     "دريسنج بأبواب زجاجية وإضاءة دافية",
     "Dressing area with glass doors and warm lighting"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/kitchen.webp",
    "alt": [
     "مطبخ بوحدات داكنة وجزيرة في المنتصف",
     "Kitchen with dark cabinets and a central island"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/bathroom.webp",
    "alt": [
     "حمام فاتح بعروق داكنة",
     "Light-toned bathroom with dark veining"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/fayoum/dark-bathroom.webp",
    "alt": [
     "حمام بتشطيبات داكنة وإضاءة خطية",
     "Bathroom with dark finishes and linear lighting"
    ],
    "width": 1350,
    "height": 1800
   }
  ],
  "loc": [
   "الفيوم",
   "Fayoum"
  ],
  "video": {
   "src": "assets/projects/fayoum/video.mp4",
   "width": 960,
   "height": 540,
   "poster": "assets/projects/fayoum/video-poster.webp"
  },
  "sv": "full",
  "ba": 1
 },
 {
  "id": "khamayel",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع الخمايل",
   "El Khamayel Project"
  ],
  "loc": [
   "الخمايل، 6 أكتوبر",
   "El Khamayel, 6th of October"
  ],
  "lvl": "premium",
  "sv": "finish",
  "desc": [
   "أسقف مضاءة بأشكال هندسية، أرضيات بورسلين رخامي، وكورنيشه مضية سفلية ماشية مع الحوائط. الحمامات بدرجات رمادي وبني، والتراس بنفس الإضاءة.",
   "Geometric lit ceilings, marble-look porcelain and low cove lighting along the walls. Bathrooms in grey and brown, with the terrace lit to match."
  ],
  "media": [
   {
    "src": "assets/projects/khamayel/01.webp",
    "alt": [
     "ريسبشن بسقف مضاء بشكل هندسي",
     "Reception with a geometric lit ceiling"
    ],
    "width": 1500,
    "height": 1125
   },
   {
    "src": "assets/projects/khamayel/02.webp",
    "alt": [
     "الريسبشن وإضاءة السقف",
     "The reception and ceiling light"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/03.webp",
    "alt": [
     "الريسبشن من ناحية الشبابيك",
     "The reception towards the windows"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/04.webp",
    "alt": [
     "غرفة بتجليد خشب ورخام",
     "Room with wood and marble cladding"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/05.webp",
    "alt": [
     "غرفة بسقف مضاء",
     "Bedroom with a lit ceiling"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/06.webp",
    "alt": [
     "حمام رمادي بكابينة زجاج",
     "Grey bathroom with a glass shower"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/07.webp",
    "alt": [
     "حمام بني بوحدة خشب",
     "Brown bathroom with a wood unit"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/khamayel/08.webp",
    "alt": [
     "تراس بإضاءة مخفية",
     "Terrace with concealed lighting"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/khamayel/video.mp4",
   "poster": "assets/projects/khamayel/video-poster.webp",
   "width": 1280,
   "height": 720
  }
 },
 {
  "id": "alexandria",
  "area": 190,
  "dur": 5,
  "n": [
   "مشروع الإسكندرية",
   "Alexandria Project"
  ],
  "desc": [
   "الريسبشن في مشروع الإسكندرية فيه قعدة مفتوحة بخطوط منحنية وألوان هادية. الصور والفيديو بيعرضوا تفاصيل الإضاءة، ووحدة التلفزيون، والركن الخشبي.",
   "This Alexandria project has an open living area with curved seating and muted colours. The photos and video show details of the lighting, TV unit and wood cabinetry."
  ],
  "media": [
   {
    "src": "assets/projects/alexandria/living.webp",
    "alt": [
     "الريسبشن وقعدة مفتوحة بخطوط منحنية",
     "Living area with curved seating"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/alexandria/living-wide.webp",
    "alt": [
     "الريسبشن مع وحدات الإضاءة الخطية",
     "Wide view of the living area and its linear lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/seating.webp",
    "alt": [
     "كنبة منحنية وطاولة خشبية",
     "Curved sofa and wooden coffee table"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/lighting.webp",
    "alt": [
     "تفاصيل إضاءة الحائط فوق القعدة",
     "Wall lighting above the seating area"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/tv-wall.webp",
    "alt": [
     "وحدة التلفزيون بحائط وكسوة خشب",
     "TV unit and wood wall finish"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/cabinetry.webp",
    "alt": [
     "وحدة خشبية بأرفف مفتوحة",
     "Wood cabinet with open shelves"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/living-detail.webp",
    "alt": [
     "ركن في الريسبشن مع ستاير داكنة",
     "Living area detail with dark curtains"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/alexandria/bedroom.webp",
    "alt": [
     "غرفة بإضاءة هادية وخلفية منقوشة",
     "Room with soft lighting and a patterned wall"
    ],
    "width": 1013,
    "height": 1800
   }
  ],
  "loc": [
   "الإسكندرية",
   "Alexandria"
  ],
  "video": {
   "src": "assets/projects/alexandria/video.mp4",
   "width": 480,
   "height": 854,
   "poster": "assets/projects/alexandria/living-wide.webp"
  },
  "lvl": "luxury",
  "sv": "full"
 },
 {
  "id": "shorouk-furnished",
  "area": 120,
  "dur": 2.5,
  "n": [
   "شقة الشروق",
   "El Shorouk Apartment"
  ],
  "loc": [
   "الشروق",
   "El Shorouk"
  ],
  "t": "apt",
  "lvl": "diamond",
  "sv": "full",
  "desc": [
   "وحدة مفروشة بالكامل بدرجات رمادي وعنابي: معيشة وسفرة رخام، غرف نوم بستاير عنابي، ومطبخ رمادي، وإضاءة مخفية حوالين المرايات.",
   "A fully furnished home in greys and burgundy: living area, marble dining table, bedrooms with burgundy curtains, a grey kitchen and concealed light around the mirrors."
  ],
  "media": [
   {
    "src": "assets/projects/shorouk-furnished/01.webp",
    "alt": [
     "معيشة بركنة رمادي وبف جلد",
     "Living area with a grey sofa and leather poufs"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/02.webp",
    "alt": [
     "سفرة رخام بكراسي منجدة",
     "Marble dining table with upholstered chairs"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/03.webp",
    "alt": [
     "غرفة نوم رئيسية بسرير رمادي",
     "Main bedroom with a grey bed"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/04.webp",
    "alt": [
     "غرفة بسريرين وستاير عنابي",
     "Twin bedroom with burgundy curtains"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/05.webp",
    "alt": [
     "مطبخ رمادي على شكل U",
     "U-shaped grey kitchen"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/06.webp",
    "alt": [
     "حمام ضيوف بحوض عمود ومراية مضاءة",
     "Guest bathroom with a pedestal basin and lit mirror"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/07.webp",
    "alt": [
     "تسريحة بمراية مضاءة",
     "Dressing console with a lit mirror"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/08.webp",
    "alt": [
     "باب خشب بتجليد كامل",
     "Timber door with full cladding"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/shorouk-furnished/09.webp",
    "alt": [
     "غرفة نوم بإضاءة طبيعية",
     "Bedroom with daylight"
    ],
    "width": 844,
    "height": 1500
   }
  ]
 },
 {
  "id": "zahraa-maadi",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع زهراء المعادي",
   "Zahraa El Maadi Project"
  ],
  "loc": [
   "زهراء المعادي",
   "Zahraa El Maadi"
  ],
  "lvl": "premium",
  "sv": "finish",
  "desc": [
   "حوائط شاشة بتجاليد خشب وإضاءة مخفية، برتيشن زجاج فاميه بيفصل المدخل، وحمامات بوحدات معلقة وإضاءة تحت الحوض.",
   "TV walls in wood cladding with concealed light, a tinted glass partition at the entrance and bathrooms with floating, under-lit units."
  ],
  "media": [
   {
    "src": "assets/projects/zahraa-maadi/01.webp",
    "alt": [
     "حائط شاشة بتجليد خشب وإضاءة مخفية",
     "TV wall in wood with concealed light"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/02.webp",
    "alt": [
     "حائط رمادي بوحدة شاشة مضاءة",
     "Grey wall with a lit TV panel"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/03.webp",
    "alt": [
     "ريسبشن بإضاءة خطية منحنية",
     "Reception with a curved linear light"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/04.webp",
    "alt": [
     "برتيشن زجاج فاميه",
     "Tinted glass partition"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/05.webp",
    "alt": [
     "حمام بوحدة معلقة وإضاءة سفلية",
     "Bathroom with a floating, under-lit unit"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/06.webp",
    "alt": [
     "حمام بمراية بعرض الحوض",
     "Bathroom with a full-width mirror"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/07.webp",
    "alt": [
     "كابينة شاور بإكسسوارات ذهبي",
     "Shower with gold fittings"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/zahraa-maadi/08.webp",
    "alt": [
     "المدخل والريسبشن",
     "Entrance and reception"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/zahraa-maadi/video.mp4",
   "poster": "assets/projects/zahraa-maadi/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "october",
  "area": 120,
  "dur": 2.5,
  "n": [
   "مشروع أكتوبر",
   "October Project"
  ],
  "desc": [
   "الإضاءة الدافية والألوان الهادية واضحة في الريسبشن وغرف النوم. الصور بتعرض المكان بعد التشطيب والفرش، مع تفاصيل الدريسنج والمطبخ والحمام.",
   "Warm lighting and soft colours run through the living area and bedrooms. The gallery shows the furnished interior and details of the dressing area, kitchen and bathroom."
  ],
  "media": [
   {
    "src": "assets/projects/october/living.webp",
    "alt": [
     "الريسبشن بأثاث فاتح ونجفة دافية",
     "Living area with light furniture and a warm chandelier"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/bedroom.webp",
    "alt": [
     "غرفة نوم بإضاءة دائرية وحائط خلفية مضيء",
     "Bedroom with a ring light and illuminated headboard wall"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/wardrobe.webp",
    "alt": [
     "دريسنج بأبواب زجاجية وإضاءة داخلية",
     "Dressing area with lit glass-fronted wardrobes"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/twin-bedroom.webp",
    "alt": [
     "غرفة نوم بسريرين وستاير فاتحة",
     "Twin bedroom with light curtains"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/kitchen-detail.webp",
    "alt": [
     "وحدات المطبخ باللونين الأبيض والأسود",
     "Black and white cabinetry"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/bathroom.webp",
    "alt": [
     "تفاصيل الحمام بألوان فاتحة",
     "Light-toned bathroom details"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/october/dining.webp",
    "alt": [
     "السفرة وإضاءة السقف",
     "Dining area and ceiling light"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/october/kitchen.webp",
    "alt": [
     "مدخل المطبخ وإضاءة خطية في السقف",
     "Kitchen entrance with linear ceiling lights"
    ],
    "width": 1013,
    "height": 1800
   }
  ],
  "loc": [
   "أكتوبر",
   "October"
  ],
  "video": {
   "src": "assets/projects/october/video.mp4",
   "width": 540,
   "height": 960,
   "poster": "assets/projects/october/dining.webp"
  },
  "lvl": "luxury",
  "sv": "full"
 },
 {
  "id": "masrawya",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع المصراوية",
   "El Masrawya Project"
  ],
  "loc": [
   "المصراوية، التجمع الخامس",
   "El Masrawya, New Cairo"
  ],
  "lvl": "diamond",
  "sv": "finish",
  "desc": [
   "ريسبشن واسع بتراك ونجف حلقات، بانوهات بمراية، ووحدات شاشة ومكتبات خشب بإضاءة مدمجة، وطرقة حجر بإضاءة علوية.",
   "A wide reception with track and ring lights, panelling with a mirror, timber TV units with built-in light and a stone corridor lit from above."
  ],
  "media": [
   {
    "src": "assets/projects/masrawya/01.webp",
    "alt": [
     "ريسبشن بنجف حلقات",
     "Reception with ring chandeliers"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/02.webp",
    "alt": [
     "الريسبشن والتراك",
     "The reception and track lighting"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/03.webp",
    "alt": [
     "بانوهات بمراية وإضاءة حائط",
     "Panelling with a mirror and wall lights"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/04.webp",
    "alt": [
     "وحدة شاشة خشب بإضاءة مدمجة",
     "Timber TV unit with built-in light"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/05.webp",
    "alt": [
     "طرقة حجر بإضاءة علوية",
     "Stone corridor lit from above"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/06.webp",
    "alt": [
     "حمام بوحدة خشب مضاءة",
     "Bathroom with a lit wood unit"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/masrawya/07.webp",
    "alt": [
     "غرفة بتجليد فاتح ووحدة خشب",
     "Room with light cladding and a wood unit"
    ],
    "width": 844,
    "height": 1500
   }
  ]
 },
 {
  "id": "andalus",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع الأندلس",
   "El Andalus Project"
  ],
  "loc": [
   "الأندلس",
   "El Andalus"
  ],
  "lvl": "premium",
  "sv": "finish",
  "desc": [
   "برتيشن حديد مشغول بيقسم الريسبشن من غير ما يقفله، إضاءة حلقات، طرقة بأبواب سودا، وحمامات رخام بأحواض علوية.",
   "A decorative metal partition splits the reception without closing it, ring lights, a corridor with black doors and marble bathrooms with counter-top basins."
  ],
  "media": [
   {
    "src": "assets/projects/andalus/01.webp",
    "alt": [
     "برتيشن حديد في الريسبشن",
     "Metal partition in the reception"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/02.webp",
    "alt": [
     "الريسبشن والبرتيشن",
     "The reception and partition"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/03.webp",
    "alt": [
     "ريسبشن بإضاءة حلقات",
     "Reception with ring lights"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/04.webp",
    "alt": [
     "غرفة بأرضية خشبية الشكل",
     "Bedroom with wood-look floor"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/05.webp",
    "alt": [
     "طرقة بأبواب سودا وإضاءة مخفية",
     "Corridor with black doors and concealed light"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/06.webp",
    "alt": [
     "حمام رخام بوحدة خشب",
     "Marble bathroom with a wood unit"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/07.webp",
    "alt": [
     "حوض أسود على وحدة رمادي",
     "Black basin on a grey unit"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/andalus/08.webp",
    "alt": [
     "غرفة نوم",
     "Bedroom"
    ],
    "width": 844,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/andalus/video.mp4",
   "poster": "assets/projects/andalus/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "rock-vera",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع روك فيرا",
   "Rock Vera Project"
  ],
  "loc": [
   "كمبوند روك فيرا، القاهرة الجديدة",
   "Rock Vera, New Cairo"
  ],
  "lvl": "diamond",
  "sv": "finish",
  "desc": [
   "خط هادي بالأبيض والرمادي: بانوهات بسيطة بإضاءة مخفية، أرضيات خشبية الشكل في الغرف، وحمام رمادي بمراية دائرية.",
   "A calm white and grey scheme: simple panelling with concealed light, wood-look floors in the bedrooms and a grey bathroom with a round mirror."
  ],
  "media": [
   {
    "src": "assets/projects/rock-vera/01.webp",
    "alt": [
     "ريسبشن بسقف بيت نور",
     "Reception with a cove-lit ceiling"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/02.webp",
    "alt": [
     "الريسبشن والأرضية الرخامية",
     "The reception and marble-look floor"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/03.webp",
    "alt": [
     "غرفة نوم ببانوهات",
     "Bedroom with panelling"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/04.webp",
    "alt": [
     "بانوهات بإضاءة حائط",
     "Panelling with wall lights"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/05.webp",
    "alt": [
     "حمام رمادي بمراية دائرية",
     "Grey bathroom with a round mirror"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/06.webp",
    "alt": [
     "غرفة بإضاءة خطية",
     "Room with linear lighting"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/rock-vera/07.webp",
    "alt": [
     "طرقة بإضاءة مخفية",
     "Corridor with concealed light"
    ],
    "width": 844,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/rock-vera/video.mp4",
   "poster": "assets/projects/rock-vera/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "banha",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع بنها",
   "Banha Project"
  ],
  "loc": [
   "بنها، القليوبية",
   "Banha, Qalyubia"
  ],
  "lvl": "premium",
  "sv": "finish",
  "desc": [
   "تجاليد خشب مع خطوط إضاءة رأسية، نجف حلقات، وطرقة بكورنيشه مضية على الناحيتين.",
   "Wood cladding with vertical light lines, ring chandeliers and a corridor with lit cornices on both sides."
  ],
  "media": [
   {
    "src": "assets/projects/banha/01.webp",
    "alt": [
     "حائط بتجليد خشب ونجفة حلقات",
     "Wall with wood cladding and a ring chandelier"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/02.webp",
    "alt": [
     "حائط خشب بإضاءة رأسية",
     "Wood wall with vertical lights"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/03.webp",
    "alt": [
     "ريسبشن بسقف مضاء",
     "Reception with a lit ceiling"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/04.webp",
    "alt": [
     "حائط بخطوط إضاءة رأسية",
     "Wall with vertical light lines"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/05.webp",
    "alt": [
     "طرقة بكورنيشه مضية",
     "Corridor with lit cornices"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/06.webp",
    "alt": [
     "حمام بمراية بيضاوية مضاءة",
     "Bathroom with a lit oval mirror"
    ],
    "width": 844,
    "height": 1500
   },
   {
    "src": "assets/projects/banha/07.webp",
    "alt": [
     "غرفة ببانوهات ونجفة حلقات",
     "Room with panelling and a ring chandelier"
    ],
    "width": 844,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/banha/video.mp4",
   "poster": "assets/projects/banha/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "kafr-el-sheikh",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع كفر الشيخ",
   "Kafr El Sheikh Project"
  ],
  "desc": [
   "التشطيبات في مشروع كفر الشيخ بتجمع بين أرضيات فاتحة بتعريق واضح، وكسوة خشب، وإضاءة خطية بتبرز تفاصيل السقف والحوائط. الصور والفيديو بيعرضوا المكان بعد التشطيب.",
   "This Kafr El Sheikh interior uses light veined floors, wood cladding and linear lighting that picks out wall and ceiling details. The photos and video show the finished space."
  ],
  "media": [
   {
    "src": "assets/projects/kafr-el-sheikh/living.webp",
    "alt": [
     "مساحة داخلية بأرضية فاتحة وكسوة خشب",
     "Interior with a light floor and wood cladding"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/kafr-el-sheikh/hall.webp",
    "alt": [
     "ممر بإضاءة سقف دائرية",
     "Hallway with ring-shaped ceiling lights"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/kafr-el-sheikh/wood-detail.webp",
    "alt": [
     "تفصيلة حائط خشبي بإضاءة مخفية",
     "Wood wall detail with concealed lighting"
    ],
    "width": 1013,
    "height": 1800
   },
   {
    "src": "assets/projects/kafr-el-sheikh/room.webp",
    "alt": [
     "غرفة بتفاصيل إضاءة هندسية في السقف",
     "Room with geometric ceiling lighting"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/kafr-el-sheikh/wall-lights.webp",
    "alt": [
     "إضاءة حائط دائرية ودرجات رمادي",
     "Circular wall lighting and grey finishes"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/kafr-el-sheikh/bathroom.webp",
    "alt": [
     "حمام بتفاصيل فاتحة وإضاءة مراية",
     "Light-toned bathroom with mirror lighting"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/kafr-el-sheikh/shower.webp",
    "alt": [
     "تفاصيل الدش وتخزين مضيء جوه الحائط",
     "Shower and illuminated wall niche"
    ],
    "width": 1800,
    "height": 1013
   },
   {
    "src": "assets/projects/kafr-el-sheikh/vanity.webp",
    "alt": [
     "حوض بتفاصيل معدنية دهبية",
     "Vanity with brass-coloured fittings"
    ],
    "width": 1800,
    "height": 1013
   }
  ],
  "loc": [
   "كفر الشيخ",
   "Kafr El Sheikh"
  ],
  "video": {
   "src": "assets/projects/kafr-el-sheikh/video.mp4",
   "width": 540,
   "height": 960,
   "poster": "assets/projects/kafr-el-sheikh/hall.webp"
  },
  "sv": "finish"
 },
 {
  "id": "lotus",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع اللوتس",
   "El Lotus Project"
  ],
  "loc": [
   "اللوتس، التجمع الخامس",
   "El Lotus, New Cairo"
  ],
  "lvl": "medium",
  "sv": "finish",
  "desc": [
   "مثال على باقة Medium: أرضيات خشبية الشكل، نعلات مضاءة، تراك أسود، وحمامات بمرايات مضاءة.",
   "An example of the Medium package: wood-look floors, lit skirting, black track lights and bathrooms with lit mirrors."
  ],
  "media": [
   {
    "src": "assets/projects/lotus/01.webp",
    "alt": [
     "ريسبشن بتراك أسود ونعلة مضاءة",
     "Reception with black track and lit skirting"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/02.webp",
    "alt": [
     "الريسبشن من ناحية الشباك",
     "The reception towards the window"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/03.webp",
    "alt": [
     "طرقة بنعلة مضاءة",
     "Corridor with lit skirting"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/04.webp",
    "alt": [
     "غرفة بنيشات مضاءة",
     "Room with lit niches"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/05.webp",
    "alt": [
     "حمام بكابينة زجاج ونيشات",
     "Bathroom with a glass shower and niches"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/06.webp",
    "alt": [
     "حوض رخام بمراية مضاءة",
     "Marble vanity with a lit mirror"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/lotus/07.webp",
    "alt": [
     "حمام بإضاءة خطية",
     "Bathroom with linear light"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/lotus/video.mp4",
   "poster": "assets/projects/lotus/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "shamaliyat",
  "area": 130,
  "dur": 3,
  "n": [
   "مشروع الشماليات",
   "El Shamaliyat Project"
  ],
  "loc": [
   "الشماليات، التجمع الخامس",
   "El Shamaliyat, New Cairo"
  ],
  "lvl": "medium",
  "sv": "finish",
  "desc": [
   "مثال على باقة Medium: برتيشن خشب وذهبي بيفصل المدخل، وحدة شاشة خشب، وسقف بإضاءة خطية.",
   "An example of the Medium package: wood and gold partitions at the entrance, a timber TV unit and a ceiling with linear lights."
  ],
  "media": [
   {
    "src": "assets/projects/shamaliyat/01.webp",
    "alt": [
     "ريسبشن بوحدة شاشة خشب وإضاءة خطية",
     "Reception with a timber TV unit and linear light"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/02.webp",
    "alt": [
     "برتيشن خشب عند المدخل",
     "Wood partition at the entrance"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/03.webp",
    "alt": [
     "سقف شرائح خشب",
     "Wood-slat ceiling"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/04.webp",
    "alt": [
     "برتيشن ذهبي",
     "Gold partition"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/05.webp",
    "alt": [
     "غرفة بوحدة شاشة خشب",
     "Room with a timber TV unit"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/06.webp",
    "alt": [
     "حمام بكابينة زجاج",
     "Bathroom with a glass shower"
    ],
    "width": 1125,
    "height": 1500
   },
   {
    "src": "assets/projects/shamaliyat/07.webp",
    "alt": [
     "حمام بإضاءة مخفية",
     "Bathroom with concealed light"
    ],
    "width": 1125,
    "height": 1500
   }
  ],
  "video": {
   "src": "assets/projects/shamaliyat/video.mp4",
   "poster": "assets/projects/shamaliyat/video-poster.webp",
   "width": 720,
   "height": 1280
  }
 },
 {
  "id": "company",
  "area": 190,
  "dur": 2.5,
  "n": [
   "مقر الشركة",
   "Company office"
  ],
  "desc": [
   "المقر فيه مساحات شغل مفتوحة وركن استقبال، وغرف اجتماعات بتجمع بين تشطيبات الخشب، والإضاءة الخطية، والألوان الدافية.",
   "The office combines an open workspace and reception with meeting rooms that use wood finishes, linear lighting and warm colours."
  ],
  "media": [
   {
    "src": "assets/projects/company/reception.webp",
    "alt": [
     "منطقة الاستقبال بألوان أصفر وأبيض",
     "Reception with yellow and white seating"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/workspace.webp",
    "alt": [
     "مساحة العمل المفتوحة والإضاءة الخطية",
     "Open workspace with linear lighting"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/brand-wall.webp",
    "alt": [
     "حائط عليه شعار الشركة بجوار منطقة الجلوس",
     "Company logo wall near the seating area"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/lounge.webp",
    "alt": [
     "ركن جلوس بألوان هادية وإضاءة محيطية",
     "Lounge with soft colours and ambient lighting"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/meeting-lounge.webp",
    "alt": [
     "غرفة جلوس واجتماعات بإضاءة سقف معلّقة",
     "Meeting lounge with pendant lighting"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/meeting-table.webp",
    "alt": [
     "طاولة الاجتماعات بجانب حائط داكن",
     "Meeting table next to a dark wall"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/seating-detail.webp",
    "alt": [
     "تفاصيل ركن الجلوس والحوائط الخشبية",
     "Seating and wood wall detail"
    ],
    "width": 1350,
    "height": 1800
   },
   {
    "src": "assets/projects/company/quiet-corner.webp",
    "alt": [
     "ركن جلوس بجانب لوحة ونبات",
     "Small seating area beside artwork and a plant"
    ],
    "width": 1350,
    "height": 1800
   }
  ],
  "t": "office",
  "video": {
   "src": "assets/projects/company/video.mp4",
   "width": 540,
   "height": 960,
   "poster": "assets/projects/company/reception.webp"
  },
  "lvl": "luxury",
  "sv": "full"
 }
];
const PRJ=[...VERIFIED_PROJECTS];
const TY={apt:['شقة','Apartment'],villa:['فيلا','Villa'],th:['تاون هاوس','Townhouse'],duplex:['دوبلكس','Duplex'],office:['مقر شركة','Office']};
const SV={full:['تشطيب وفرش متكامل','Finishing + furnishing'],finish:['تشطيب منفذ','Executed finishing'],design:['تصميم فقط','Design only']};
const STY={modern:['مودرن','Modern'],neo:['نيو كلاسيك','Neo-classic']};
const PK=[
 {id:'medium',n:['Medium','Medium'],rate:8000,withF:13500,d:['تشطيب كامل بخامات موثوقة وضمانات مكتوبة','Full finishing with reliable materials and written warranties'],
  r:[['تأسيس كهرباء وسباكة بمواسير BR وكاسيل الألمانية','Electrical and plumbing rough-ins with BR and Kasil German pipes'],['سيراميك: ريسبشن حتى 250 ج.م/م²، حمامات وغرف حتى 180 ج.م/م² فرز أول','Ceramic: reception up to EGP 250/m², baths and rooms up to EGP 180/m² first grade'],['شبابيك UPVC كريفت لاين بزجاج سنجل فاميه 6 ملي','UPVC Craft Line windows with 6 mm tinted single glass'],['باب مصفحة مستورد + 3 أبواب غرف مستوردة','1 imported armoured door + 3 imported room doors'],['ديكورات: جانب مادة ديكورية 10 متر وكورنيشه مضية','Decor: 10 m of decorative finish and a lit cornice']]},
 {id:'premium',n:['Premium','Premium'],rate:11500,withF:17000,d:['إضافات في الكهرباء والبورسلين وأسقف الجبس','Adds on electrical scope, porcelain and gypsum ceilings'],
  r:[['2 مجموعة شاشة وسوند سيستم ومخرج إنتركم','2 TV groups, a sound system and an intercom outlet'],['بورسلين مستورد للريسبشن حتى 600 ج.م/م²','Imported porcelain for the reception up to EGP 600/m²'],['جبس بورد كناف بفواصل ميتال وشاش','Knauf gypsum boards with metal and mesh joints'],['شبابيك UPVC حتى 10 م² + 4 أبواب غرف كبس HPL','UPVC windows up to 10 m² + 4 HPL room doors'],['2 مرآة جريش 6 ملي بليد واكسسوارات مستوردة','2 crystal mirrors with LED and imported accessories']]},
 {id:'diamond',n:['Diamond','Diamond'],rate:15500,withF:21000,d:['كهرباء أوسع وتشطيبات أعلى ومرايا سكوريت','Wider electrical scope, higher finishes and tempered mirrors'],
  r:[['4 مجموعات شاشة وداتا وHD وكاميرا مراقبة','4 TV groups, data, HD and a CCTV camera'],['بورسلين مستورد حتى 900 ج.م/م²','Imported porcelain up to EGP 900/m²'],['12 متر ماجنتك تراك و3 نجف و3 كشاف طوارئ','12 m magnetic track, 3 chandeliers and 3 emergency lights'],['شبابيك حتى 15 م² + 3 مرايا سكوريت','Windows up to 15 m² + 3 tempered-glass mirrors'],['ديكورات 3 جوانب بإجمالي 27 متر','Decor on 3 sides, 27 m in total']]},
 {id:'luxury',n:['Luxury','Luxury'],rate:20700,withF:26200,d:['أعلى مستوى: أوسع كهرباء وشفاطات وتكييفات','Top level: widest electrical scope, hoods and AC allowance'],
  r:[['5 مجموعات شاشة و36 خط و2 كاميرا مراقبة','5 TV groups, a 36-line panel and 2 CCTV cameras'],['بورسلين مستورد حتى 1200 ج.م/م² وغرف حتى 600 ج.م/م²','Imported porcelain up to EGP 1200/m², rooms up to EGP 600/m²'],['15 متر ماجنتك تراك و2 شفاط BVN','15 m magnetic track and 2 BVN hoods'],['شبابيك حتى 20 م² وديكورات 4 جوانب 36 متر','Windows up to 20 m² and decor on 4 sides, 36 m'],['3 مرايا سكوريت وتابلهات وانتيكات وزل','3 tempered mirrors plus tables, antiques and carpet']]}];
const FURN={rate:5500,n:['باقة الفرش','Furniture package'],d:['مطبخ وانترية وركنة وسفرة وغرف نوم بمواصفات الملف','Kitchen, living set, corner sofa, dining set and bedrooms to the sheet specs'],
 r:[['المطبخ: جسم مونتال وضلف بوليصي ومقابض جون لوك','Kitchen: Montal body, Polish doors, John Locke handles'],['الانتريه والركنة: خشب زان طبيعي وقماش كتان','Living and corner sets: natural beech and linen fabric'],['السفرة: 6 كراسي وتشطيب دهانات استر','Dining: 6 chairs with a satin finish'],['غرفة أطفال والماستر: دواليب HPL وشيش وسرير كبس','Kids room and master: HPL wardrobes, headboards and beds']]};
const ROWS=[
 {n:['الكهرباء','Electrical'],v:[['علب ماجيك وسلك سويدي ولوح فينوس 24 خط وHD وديفيتر — ضمان 25 سنة','Magic boxes, Elsewedy cable, 24-line Fanoos panel, HD and splitter — 25-year warranty'],['+ 2 مجموعة شاشة وسوند سيستم ومخرج إنتركم','+ 2 TV groups, sound system and intercom outlet'],['4 مجموعات شاشة وداتا وسويتش جارد وكاميرا و2 سخان فوري و12 م ماجنتك و3 نجف','4 TV groups, data, switch guard, camera, 2 instant heaters, 12 m magnetic track and 3 chandeliers'],['5 مجموعات شاشة و36 خط و2 كاميرا و2 سخان فوري و15 م ماجنتك و3 نجف','5 TV groups, 36-line panel, 2 cameras, 2 instant heaters, 15 m magnetic track and 3 chandeliers']]},
 {n:['السباكة','Plumbing'],v:[['BR ألماني للتغذية وكاسيل ألماني للصرف و2 وش عزل سيكا 107 — ضمان 25 سنة','BR German supply and Kasil German drainage pipes, 2 coats of Sika 107 — 25-year warranty'],['+ 1 خزان دفن جروفي','+ 1 concealed Grohe-type tank'],['+ 2 خزان دفن جروفي','+ 2 concealed tanks'],['+ 3 خزان دفن جروفي','+ 3 concealed tanks']]},
 {n:['المحارة','Plastering'],v:[['محارة للوحدة بالكامل شاملة المطبخ والحمامات مع تكايس وتربيع','Full-unit plastering including kitchen and baths, with levelling and squaring'],['محارة للوحدة بالكامل شاملة المطبخ والحمامات مع تكايس وتربيع','Full-unit plastering including kitchen and baths, with levelling and squaring'],['محارة للوحدة بالكامل شاملة المطبخ والحمامات مع تكايس وتربيع','Full-unit plastering including kitchen and baths, with levelling and squaring'],['محارة للوحدة بالكامل شاملة المطبخ والحمامات مع تكايس وتربيع','Full-unit plastering including kitchen and baths, with levelling and squaring']]},
 {n:['الأرضيات','Flooring'],v:[['سيراميك ريسبشن حتى 250 ج.م/م² وحمامات وغرف حتى 180 ج.م/م² فرز أول','Ceramic: reception up to EGP 250/m², baths and rooms up to EGP 180/m², first grade'],['بورسلين مستورد للريسبشن حتى 600 ج.م/م² وسيراميك حتى 300 ج.م/م²','Imported porcelain for the reception up to EGP 600/m², ceramic up to EGP 300/m²'],['بورسلين مستورد حتى 900 ج.م/م² وحمامات حتى 450 ج.م/م²','Imported porcelain up to EGP 900/m², baths up to EGP 450/m²'],['بورسلين مستورد حتى 1200 ج.م/م² وغرف حتى 600 ج.م/م²','Imported porcelain up to EGP 1200/m², rooms up to EGP 600/m²']]},
 {n:['التكييفات','Air conditioning'],v:[['مواسير فريون جنوب أفريقي وكابل كنترول سويدي — حتى 5 متر','South African Freon pipes with Elsewedy control cable — up to 5 m'],['حتى 10 متر','Up to 10 m'],['حتى 20 متر','Up to 20 m'],['حتى 30 متر + 2 وحدة حماية هدية','Up to 30 m + 2 protective units as a gift']]},
 {n:['الشفاطات','Kitchen hoods'],v:[['—','—'],['—','—'],['—','—'],['2 شفاط BVN وشفاط بطبخه','2 BVN hoods and one with its ducting']]},
 {n:['أسقف الجبس بورد','Gypsum ceilings'],v:[['كورنيشه مضية للريسبشن والطرق (بدون جبس بورد)','Lit cornice for reception and corridors (no gypsum boards)'],['ألواح كناف وجبس أخضر للحمامات وأحمر للمطابخ وأبيض للوحدة بفواصل ميتال وشاش','Knauf boards: green for baths, red for kitchens, white for the rest, with metal and mesh joints'],['ألواح كناف وجبس أخضر للحمامات وأحمر للمطابخ وأبيض للوحدة بفواصل ميتال وشاش','Knauf boards: green for baths, red for kitchens, white for the rest, with metal and mesh joints'],['ألواح كناف وجبس أخضر للحمامات وأحمر للمطابخ وأبيض للوحدة بفواصل ميتال وشاش','Knauf boards: green for baths, red for kitchens, white for the rest, with metal and mesh joints']]},
 {n:['النقاشة','Painting'],v:[['خامات GLC — تأسيس 4 مراحل وتشطيب 3 مراحل بضمان سنة','GLC materials — 4-stage base and 3-stage finish, one-year warranty'],['خامات GLC — تأسيس 4 مراحل وتشطيب 3 مراحل بضمان سنة','GLC materials — 4-stage base and 3-stage finish, one-year warranty'],['خامات GLC — تأسيس 4 مراحل وتشطيب 3 مراحل بضمان سنة','GLC materials — 4-stage base and 3-stage finish, one-year warranty'],['خامات GLC — تأسيس 4 مراحل وتشطيب 3 مراحل بضمان سنة','GLC materials — 4-stage base and 3-stage finish, one-year warranty']]},
 {n:['الشبابيك','Windows'],v:[['UPVC كريفت لاين وزجاج سنجل فاميه 6 ملي — حتى 5 م²','UPVC Craft Line with 6 mm tinted single glass — up to 5 m²'],['حتى 10 م²','Up to 10 m²'],['حتى 15 م²','Up to 15 m²'],['حتى 20 م²','Up to 20 m²']]},
 {n:['الأبواب','Doors'],v:[['1 باب مصفحة مستورد + 3 أبواب غرف مستوردة درجة أولى','1 imported armoured door + 3 first-grade imported room doors'],['1 باب مصفحة مستورد + 4 أبواب غرف كبس HPL','1 imported armoured door + 4 HPL pressed room doors'],['1 باب رئيسي + 4 أبواب غرف ماسيف HPL بتشطيب ديكو فرن','1 main door + 4 solid HPL room doors with an oven-baked finish'],['1 باب رئيسي + 4 أبواب غرف ماسيف HPL بتشطيب ديكو فرن','1 main door + 4 solid HPL room doors with an oven-baked finish']]},
 {n:['الديكورات','Decor'],v:[['جانب مادة ديكورية 10 متر وكورنيشه مضية','10 m of decorative finish and a lit cornice'],['2 جانب مادة ديكورية أو تجاليد خشبية — 18 متر','2 sides of decorative finish or wood cladding — 18 m'],['3 جوانب — 27 متر','3 sides — 27 m'],['4 جوانب — 36 متر','4 sides — 36 m']]},
 {n:['السكوريت والمرايات','Tempered glass & mirrors'],v:[['—','—'],['2 مرآة جريش 6 ملي 0.70×0.90 بليد واكسسوارات مستوردة','2 crystal mirrors 6 mm 0.70×0.90 with LED and imported accessories'],['3 مرايا 0.90×0.90 بليد واكسسوارات مستوردة','3 mirrors 0.90×0.90 with LED and imported accessories'],['3 مرايا 0.90×0.90 بليد واكسسوارات مستوردة','3 mirrors 0.90×0.90 with LED and imported accessories']]},
 {n:['تابلهات وانتيكات وزل','Tables, antiques & carpet'],v:[['—','—'],['—','—'],['3 تابلهات و9 قطع انتيكات و2 قطع أشجار','3 tables, 9 antique pieces and 2 plants'],['3 تابلهات و9 قطع انتيكات و2 قطع أشجار','3 tables, 9 antique pieces and 2 plants']]},
 {n:['التشوين والنظافة','Site protection & cleaning'],v:[['عمالة نظافة وتغليف الأبواب والشبابيك وتجبيس الأرضيات ونظافة نهائية من شركة','Cleaning crew, door and window wrapping, floor protection and a final clean by a cleaning company'],['عمالة نظافة وتغليف الأبواب والشبابيك وتجبيس الأرضيات ونظافة نهائية من شركة','Cleaning crew, door and window wrapping, floor protection and a final clean by a cleaning company'],['عمالة نظافة وتغليف الأبواب والشبابيك وتجبيس الأرضيات ونظافة نهائية من شركة','Cleaning crew, door and window wrapping, floor protection and a final clean by a cleaning company'],['عمالة نظافة وتغليف الأبواب والشبابيك وتجبيس الأرضيات ونظافة نهائية من شركة','Cleaning crew, door and window wrapping, floor protection and a final clean by a cleaning company']]}];
const INC=[['المقايسة التفصيلية والمخططات التنفيذية','Detailed BOQ and shop drawings'],['تصميم 2D مجاني مع كل المستويات','Free 2D design with every level'],['التأسيسات والتشطيبات حسب مواصفات المستوى','Rough-ins and finishes to the level spec'],['إشراف مهندس واستلامات مرحلية','Engineer supervision and staged inspections'],['شهادات الضمان','Warranty certificates']];
const EXC=[['أجهزة التكييف والأجهزة الكهربائية','Air conditioners and appliances'],['الستائر والأثاث خارج باقة الفرش','Curtains and furniture outside the furniture package'],['المطبخ والأثاث داخل باقة الفرش (5,500 ج.م/م²)','Kitchen and furniture are inside the furniture package (EGP 5,500/m²)'],['أي أعمال خارج المقايسة المعتمدة','Any work outside the approved BOQ']];
const STEPS=[[['البداية','Getting started'],[['التواصل الأولي','First contact'],['تحديد الاحتياجات والميزانية','Needs and budget'],['المعاينة الهندسية ورفع المقاسات','Site visit and measurements']]],
 [['التصميم','Design'],[['التصميمات ثنائية الأبعاد','2D drawings'],['التصميمات ثلاثية الأبعاد','3D design'],['اعتماد التصميمات والخامات','Design and material approval']]],
 [['التعاقد','Contract'],[['المقايسة التفصيلية','Detailed BOQ'],['اعتماد التعاقد وخطة التنفيذ','Contract and works plan']]],
 [['التنفيذ','Execution'],[['تجهيز الموقع','Site preparation'],['أعمال التأسيسات','Rough-in works'],['أعمال التشطيبات','Finishing works'],['مراقبة الجودة والاستلامات المرحلية','QC and staged handovers'],['تصنيع وتوريد الأثاث (لو ضمن التعاقد)','Furniture manufacture and delivery (if contracted)']]],
 [['التسليم','Handover'],[['المراجعة النهائية','Final snagging'],['التسليم النهائي','Final handover'],['إصدار شهادات الضمان','Warranty certificates'],['خدمات ما بعد البيع','After-sales service']]]];
const WHY=[['إدارة هندسية متكاملة','Integrated engineering management','مهندس مسؤول عن مشروعك من أول يوم لآخر يوم.','One engineer accountable from day one to handover.'],['مكتب فني متخصص','Dedicated technical office','مخططات تنفيذية ومقايسات قبل أي أعمال.','Shop drawings and BOQs before any work.'],['تصميم مخصص لكل عميل','Design made for you','لا قوالب جاهزة؛ كل تصميم يبدأ من أسلوب حياتك.','No templates; every design starts from how you live.'],['مقايسات تفصيلية','Detailed BOQs','كل بند بكميته وخامته وسعره.','Every item with its quantity, material and price.'],['متابعة مراحل التنفيذ','Tracked execution','تقارير وصور دورية لكل مرحلة.','Regular reports and photos at each stage.'],['نظام رقابة على الجودة','Quality control','استلامات مرحلية موثقة قبل الانتقال للمرحلة التالية.','Documented inspections before each next stage.'],['تكامل مع مصنع الأثاث','Furniture factory in-house','مطابخ ودريسنج وأثاث بمقاسات موقعك بالضبط.','Kitchens, dressings and furniture to your exact measurements.'],['ضمانات وخدمة ما بعد البيع','Warranty and after-sales','ضمانات مكتوبة، وطلبات الصيانة بتتسجل على واتساب برقم متابعة.','Written warranties, and maintenance requests logged on WhatsApp with a reference number.']];

/* ===== Header / footer ===== */
function chrome(){
 document.documentElement.lang=AR?'ar':'en';document.documentElement.dir=AR?'rtl':'ltr';
 $('#lang').textContent=AR?'EN':'عربي';
 $('#hbk').textContent=$('#fbk').textContent=T('احجز معاينة','Book a site visit');
 $('#fwa').href=wa(T('السلام عليكم، عايز أستفسر عن خدمات عبد الرحمن بكر ديزاينز','Hello, I would like to ask about Abdelrahman Bakr Designs services'));
 const pp=$('#phpop');if(pp)pp.innerHTML=phones();
 if(!window.__phWired){window.__phWired=1;
  document.addEventListener('click',ev=>{const b=ev.target.closest('#phb'),pop=$('#phpop');if(!pop)return;
   if(b){const open=pop.hasAttribute('hidden');pop.toggleAttribute('hidden',!open);b.setAttribute('aria-expanded',String(open));return}
   if(!pop.contains(ev.target)){pop.setAttribute('hidden','');const t=$('#phb');if(t)t.setAttribute('aria-expanded','false')}});
  document.addEventListener('keydown',ev=>{if(ev.key!=='Escape')return;const pop=$('#phpop');if(pop&&!pop.hasAttribute('hidden')){pop.setAttribute('hidden','');const t=$('#phb');if(t)t.setAttribute('aria-expanded','false')}});
 }

 window.__renderNav=function(){
  const nav=$('#nav');if(!nav)return;
  const prim=NAV.filter(x=>x[3]),rest=NAV.filter(x=>!x[3]);
  const DROP=['contact','testimonials','calculator','services','packages','projects','abroad'];
  const drop=new Set();
  const build=()=>{
   const shown=prim.filter(x=>!drop.has(x[0]));
   const extra=prim.filter(x=>drop.has(x[0])).concat(rest).sort((a,b)=>NAV.indexOf(a)-NAV.indexOf(b));
   nav.innerHTML=lk(shown.map(x=>`<a href="#${x[0]}" data-r="${x[0]}">${T(x[1],x[2])}</a>`).join('')+`<div class="more" id="more"><button aria-expanded="false" id="moreb">${T('المزيد ▾','More ▾')}</button><ul>${extra.map(x=>`<li><a href="#${x[0]}" data-r="${x[0]}">${T(x[1],x[2])}</a></li>`).join('')}</ul></div>`);
  };
  build();
  if(getComputedStyle(nav).display==='none')return;
  let i=0;
  while(nav.scrollWidth>nav.clientWidth+1&&i<DROP.length){drop.add(DROP[i++]);build()}
  const h=ROUTE;
  nav.querySelectorAll('[data-r]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.r===h||(h.startsWith('project-')&&a.dataset.r==='projects')));
 };
 window.__renderNav();
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>window.__renderNav&&window.__renderNav());
 $('#drawer').innerHTML=lk(`<a class="b" href="#book">${T('احجز معاينة هندسية','Book a site visit')}</a>`+NAV.map(x=>`<a href="#${x[0]}">${T(x[1],x[2])}</a>`).join(''));
 $('#ft').innerHTML=lk(`<div class="g"><div><a class="logo" href="#home" style="display:flex"><img class="i l" src="assets/brand/logo-mark-light.png" alt="عبد الرحمن بكر ديزاينز"><img class="t l" src="assets/brand/logo-wordmark-light.png" alt=""></a><p style="margin-top:18px">${T('التصميم والتشطيب والفرش المتكامل.','Integrated design, finishing and furnishing.')}</p><p style="margin-bottom:6px">${T('واتساب وتليفون','WhatsApp & phone')}:</p>${phones()}<p style="margin:18px 0 0"><a href="${esc(CFG.map)}" target="_blank" rel="noopener">${L(CFG.addr)}</a>${L(CFG.hours)}</p></div>
 <div><h4>${T('الشركة','Company')}</h4>${NAV.filter(x=>x[3]).map(x=>`<a href="#${x[0]}">${T(x[1],x[2])}</a>`).join('')}</div>
 <div><h4>${T('للعملاء','For clients')}</h4>${NAV.filter(x=>!x[3]&&x[0]!=='home').map(x=>`<a href="#${x[0]}">${T(x[1],x[2])}</a>`).join('')}</div>
 <div><h4>${T('شركات عبد الرحمن بكر','Abdelrahman Bakr companies')}</h4><a href="#home">Abdelrahman Bakr Designs</a><a href="https://abdelrahmanbakrfurniture.github.io/" target="_blank" rel="noopener">Abdelrahman Bakr Furniture</a><span style="display:block;padding:4px 0;color:#8a8b8f">Abdelrahman Bakr Development</span><h4 style="margin-top:20px">${T('تابعنا','Follow us')}</h4><div class="soc"><a href="https://www.facebook.com/people/Abdelrahman-Bakr-Designs/61556215675002/" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-7.6h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.6-1.5h1.4V4.4c-.4 0-1.4-.1-2.5-.1-2.3 0-3.9 1.4-3.9 4v2.1H7.6v3h2.5V21h3.4z"/></svg></a><a href="https://www.instagram.com/a.bakr.designs/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.2" cy="6.9" r="1.2" fill="currentColor"/></svg></a><a href="https://www.tiktok.com/@abdelrahman.bakr2" target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M16.7 3h-2.6v11.4a2.5 2.5 0 1 1-2.1-2.5V9.2A5.2 5.2 0 1 0 16.7 14V8.6a5.4 5.4 0 0 0 3.3 1.1V7.1a3.3 3.3 0 0 1-3.3-3.3z"/></svg></a><a href="https://www.youtube.com/@abdelrahman-bakr" target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="2.4" y="5.4" width="19.2" height="13.2" rx="4" fill="currentColor"/><path d="M10.4 9.4l5.2 2.6-5.2 2.6z" fill="#000"/></svg></a></div></div></div>
 <p style="margin-top:40px;font-size:13px">© 2026 Abdelrahman Bakr Designs</p>`);
}
function $(s){return document.querySelector(s)}
const PH=(t,s,c='')=>`<section class="ph"><div class="w"><div class="crumb"><a href="#home">${T('الرئيسية','Home')}</a>${c} / ${t}</div><h1>${t}</h1>${s?`<p>${s}</p>`:''}</div></section>`;
const HD=(t,s,a='')=>`<div class="hd"><div><h2>${t}</h2>${s?`<p class="lead">${s}</p>`:''}</div>${a}</div>`;

/* ===== Reusable blocks ===== */
const projCard=x=>`<a class="pc" href="#project-${esc(x.id)}">${projectPhoto(x.media[0])}<h3>${esc(L(x.n))}</h3><div class="meta">${projectMeta(x).map(v=>`<span>${esc(v)}</span>`).join('')}</div></a>`;
const projectPhoto=(m,loading='lazy')=>`<div class="fig project-photo${m.height>m.width?' portrait':''}"><img src="${esc(m.src)}" alt="${esc(L(m.alt))}" width="${m.width}" height="${m.height}" loading="${loading}" decoding="async"></div>`;
const areaText=x=>x.area?(x.approx?T('حوالي ','About '):'')+x.area+T(' م²',' m²'):null;
const durText=x=>{if(!x.dur)return null;const n=Math.floor(x.dur),half=x.dur>n;return T((n===2?'شهرين':n===1?'شهر':n+(n>10?' شهر':' شهور'))+(half?' ونص':''),x.dur+(x.dur===1?' month':' months'))};
const projectMeta=x=>[L(x.loc),x.lvl?T('باقة ','')+L(CFG.levels[x.lvl].n)+T('',' package'):null,areaText(x),durText(x),L(TY[x.t]),L(SV[x.sv])].filter(Boolean);
const SVCPAGE={'2d':'/services/2d-design/','3d':'/services/3d-design/'};
const svcGrid=()=>`<div class="svc">${SVC.slice(0,6).map(s=>{const pg=SVCPAGE[s[0]];return `<a href="${pg||'#services'}" ${pg?'':'data-svc="'+s[0]+'"'}>${svcImg(s)}<div class="tx"><h3>${L(s[1])}</h3><p>${L(s[2])}</p></div></a>`}).join('')}</div>`;
const BA=[['b1','a1',['ريسبشن الفيوم','Fayoum reception']],['b3','a3',['قعدة الريسبشن','Reception seating']],['b4','a4',['غرفة النوم','The bedroom']]];
const beforeAfter=(k=BA.length)=>`<div class="ba-g">${BA.slice(0,k).map(b=>`<figure><div class="ba"><div><img src="assets/before-after/${b[0]}.webp" alt="${L(b[2])} ${T('بعد التشطيب وقبل الفرش','finished, before furnishing')}" loading="lazy" width="1125" height="1500"></div><div class="ba-r"><img src="assets/before-after/${b[1]}.webp" alt="${L(b[2])} ${T('بعد الفرش','furnished')}" loading="lazy" width="1125" height="1500"></div><span class="tg l">${T('بعد التشطيب','Finished')}</span><span class="tg r">${T('بعد الفرش','Furnished')}</span><span class="ba-h"></span><input type="range" min="0" max="100" value="50" data-ba aria-label="${T('اسحب للمقارنة','Drag to compare')}"></div><figcaption>${L(b[2])}</figcaption></figure>`).join('')}</div>`;
const offers=()=>CFG.offers.filter(o=>o.on).map(o=>`<div class="offer"><b>${L(o.t)}</b><a class="b" href="#book">${T('احجز معاينة','Book a visit')}</a></div>`).join('');
const pkCards=(withFurn)=>`<div class="pk">${PK.map((p,i)=>`<article><h3><span class="pkn">0${i+1}</span> ${L(p.n)}</h3><p class="mut">${L(p.d)}</p><div class="pr">${egp(p.rate)}</div><span class="mut">${T('للمتر المربع','per m²')}</span><p class="mut" style="margin-top:8px"><b>${T('مع باقة الفرش','With furniture package')}:</b> ${egp(p.withF)}</p><ul>${p.r.map(r=>`<li>${L(r)}</li>`).join('')}</ul><div class="btns"><a class="b o" href="#calculator" data-lvl="${p.id}">${T('احسب تكلفتك بالمستوى ده','Estimate with this level')}</a></div></article>`).join('')}${withFurn?`<article><h3><span class="pkn">05</span> ${L(FURN.n)}</h3><p class="mut">${L(FURN.d)}</p><div class="pr">${egp(FURN.rate)}</div><span class="mut">${T('للمتر المربع — تُضاف لأي مستوى','per m² — added to any level')}</span><p class="mut" style="margin-top:8px"><b>${T('الإجمالي مع كل مستوى','Total with each level')}:</b> ${PK.map(p=>egp(p.withF)).join(' · ')}</p><ul>${FURN.r.map(r=>`<li>${L(r)}</li>`).join('')}</ul><div class="btns"><a class="b o" href="#book">${T('اسأل عن باقة الفرش','Ask about the furniture package')}</a></div></article>`:''}</div>`;

/* ===== Calculator ===== */
let C={unit:'apt',area:150,gov:'cairo',zone:'',state:'brick',rooms:3,baths:2,level:'premium',svc:'finish',sys:'pkg',design:'yes',furnish:'no',kitchen:'no',recv:'',start:''};
try{Object.assign(C,JSON.parse(localStorage.getItem('abd-calc')||'{}'))}catch(e){}
if(!CFG.levels[C.level])C.level='premium';
function calc(){
 const a=Math.max(40,+dig(C.area)||0),lv=CFG.levels[C.level],u=CFG.unit[C.unit].m,s=CFG.state[C.svc==='reno'?'reno':C.state].m;
 const rd=x=>Math.round(x/5000)*5000,pct=['cairo','giza','qalyubia'].includes(C.gov)?CFG.sup[0]:CFG.sup[1];
 if(C.svc==='design')return {a,d2:a*CFG.d2,d3:a*CFG.d3,lo:a*CFG.d2,hi:a*(CFG.d2+CFG.d3),fin:0,kit:0,fur:0,tot:0,pct};
 const full=C.svc==='turnkey'||C.furnish==='yes';
 const fin=a*lv.rate*u*s+Math.max(0,(+dig(C.baths)||0)-1)*CFG.bath*lv.f;
 const des=0, kit=(C.kitchen==='yes'&&!full)?CFG.kitchen*lv.f:0, fur=full?a*CFG.furnishM2:0;
 const tot=fin+des+kit+fur;
 return {a,pct,fin,des,kit,fur,tot,lo:rd(tot*.9),hi:rd(tot*1.12),sup:fin*pct/100};
}
const sel=(id,obj,v,lab)=>`<div class="f"><label for="${id}">${lab}</label><select id="${id}" data-c="${id.slice(2)}">${Object.entries(obj).map(([k,o])=>`<option value="${k}" ${k==v?'selected':''}>${L(o.n||o)}</option>`).join('')}</select></div>`;
const YN={yes:['نعم','Yes'],no:['لا','No']};
function calcForm(full){
 const G={cairo:['القاهرة','Cairo'],giza:['الجيزة','Giza'],qalyubia:['القليوبية','Qalyubia'],alex:['الإسكندرية','Alexandria'],other:['محافظة أخرى','Other']};
 const SVS={finish:['تشطيب','Finishing'],design:['تصميم فقط','Design only'],turnkey:['تشطيب وفرش','Finishing + furnishing'],reno:['تجديد','Renovation']};
 const SYS={pkg:['نظام الباقات','Package system'],sup:['نظام الإشراف','Supervision system']};
 let h=`<div class="fr">${sel('c-svc',SVS,C.svc,T('نوع الخدمة','Service'))}${sel('c-unit',CFG.unit,C.unit,T('نوع الوحدة','Unit type'))}<div class="f"><label for="c-area">${T('المساحة بالمتر المربع','Area in m²')}</label><input id="c-area" data-c="area" inputmode="numeric" maxlength="5" value="${esc(C.area)}"></div>${sel('c-state',CFG.state,C.state,T('حالة الوحدة','Unit condition'))}${sel('c-level',CFG.levels,C.level,T('مستوى التشطيب','Finishing level'))}</div>`;
 if(full)h+=`<div class="fr">${sel('c-gov',G,C.gov,T('المحافظة','Governorate'))}<div class="f"><label for="c-zone">${T('المنطقة أو الكمبوند','Area or compound')}</label><input id="c-zone" data-c="zone" value="${esc(C.zone)}"></div><div class="f"><label for="c-rooms">${T('عدد الغرف','Bedrooms')}</label><input id="c-rooms" data-c="rooms" inputmode="numeric" value="${esc(C.rooms)}"></div><div class="f"><label for="c-baths">${T('عدد الحمامات','Bathrooms')}</label><input id="c-baths" data-c="baths" inputmode="numeric" value="${esc(C.baths)}"></div>${sel('c-sys',SYS,C.sys,T('النظام','System'))}${sel('c-furnish',YN,C.furnish,T('محتاج فرش كامل؟','Need full furnishing?'))}${sel('c-kitchen',YN,C.kitchen,T('محتاج مطبخ؟','Need a kitchen?'))}<div class="f"><label for="c-recv">${T('موعد استلام الوحدة','Unit handover date')}</label><input id="c-recv" data-c="recv" type="month" value="${esc(C.recv)}"></div><div class="f"><label for="c-start">${T('موعد بدء التنفيذ المتوقع','Expected start')}</label><input id="c-start" data-c="start" type="month" value="${esc(C.start)}"></div></div>`;
 return h;
}
function calcRes(full){
 const r=calc(),lv=L(CFG.levels[C.level].n);
 const ds=C.svc==='design',rows=ds?[[T('تصميم 2D','2D design')+' ('+CFG.d2+T(' ج.م/م²',' EGP/m²')+')',r.d2],[T('تصميم 3D','3D design')+' ('+CFG.d3+T(' ج.م/م²',' EGP/m²')+')',r.d3]]:[[T('التشطيبات','Finishing'),r.fin],[T('التصميم 2D','2D design'),T('مجاني','Free')],[T('المطبخ','Kitchen'),r.kit],[T('الفرش','Furnishing'),r.fur]].filter(x=>typeof x[1]==='string'||x[1]>0);
 return `<span>${T('نطاق الميزانية المتوقع','Expected budget range')}</span><div class="big">${n(r.lo)} – ${n(r.hi)}<small style="display:block;font-size:15px;margin-top:6px;color:#B4B5B8">${T('جنيه مصري','Egyptian pounds')}</small></div>
 ${full?`<dl>${rows.map(x=>`<dt>${x[0]}</dt><dd>${typeof x[1]==='string'?x[1]:egp(x[1])}</dd>`).join('')}${C.sys==='sup'&&!ds?`<dt>${T('منها: الإشراف الهندسي','Of which: engineering supervision')} (${r.pct}%)</dt><dd>${egp(r.sup)}</dd><dt>${T('أعمال التشطيب بعد خصم الإشراف','Finishing works after the supervision fee')}</dt><dd>${egp(r.tot-r.sup)}</dd>`:''}</dl>`:''}
 <p style="font-size:14px;color:#B4B5B8">${ds?T(`${r.a} م². أول رقم 2D بس، والتاني 2D مع 3D. قيمة التصميم المبدئية، وبتتأكد بعد المعاينة.`,`${r.a} m². The first figure is 2D only, the second is 2D plus 3D. Confirmed after the site visit.`):T(`${r.a} م² · ${lv} · ${L(CFG.state[C.state].n)}. أسعار تقديرية محدثة في ${CFG.updated}؛ التكلفة النهائية بتتحدد بعد المعاينة والمقايسة واعتماد المواصفات.`,`${r.a} m² · ${lv} · ${L(CFG.state[C.state].n)}. Estimated prices updated ${CFG.updated}; the final cost is set after the site visit, BOQ and approved specs.`)}</p>
 ${full?`<p style="font-size:13px;color:#B4B5B8">${ds?T('2D بيتسلم في 10 أيام، و3D في 15 لـ 20 يوم. لو تعاقدت على التنفيذ بعدها، 50% من قيمة التصميم بترجعلك.','2D takes 10 days and 3D takes 15 to 20 days. If you then contract for execution, 50% of the design fee comes back to you.'):T('مشمول: الأعمال حسب الباقة والإشراف والضمان. غير مشمول: التكييفات والأجهزة والستائر.','Included: package works, supervision, warranty. Excluded: ACs, appliances, curtains.')}</p><a class="b" href="#book" data-from="calc">${T('اطلب معاينة لمقايسة تفصيلية','Request a visit for a detailed BOQ')}</a><a class="b o" target="_blank" rel="noopener" href="${wa(T(`تقدير مبدئي من الموقع (${ds?'تصميم فقط':C.svc==='turnkey'?'تشطيب وفرش':'تشطيب'}): ${L(CFG.unit[C.unit].n)} ${r.a} م²، ${lv}، ${L(CFG.state[C.state].n)} — النطاق ${n(r.lo)} – ${n(r.hi)} ج.م`,`Website estimate: ${L(CFG.unit[C.unit].n)} ${r.a} m², ${lv}, ${L(CFG.state[C.state].n)} — range EGP ${n(r.lo)} – ${n(r.hi)}`))}">${T('ابعت النتيجة على واتساب','Send result on WhatsApp')}</a><button class="b o" data-act="copycalc">${T('انسخ النتيجة','Copy result')}</button>`:`<a class="b" href="#calculator">${T('افتح الحاسبة الكاملة','Open the full calculator')}</a>`}`;
}

/* ===== Pages ===== */
const R={};
R.home=()=>`
<section class="hero"><div class="hero-m" id="heroSlides">
<img class="on" src="assets/projects/badya/bedroom.webp" alt="${T('غرفة نوم رئيسية بإضاءة مخفية — شقة باديا','Main bedroom with concealed lighting — Badya apartment')}" width="1800" height="1013" fetchpriority="high" decoding="async">
<img data-src="assets/hero/badya-sofa-fit.webp" class="fit" alt="${T('ركنة كيرف بيضاء في ريسبشن رخام — شقة باديا','White curved sofa in a marble living room — Badya apartment')}" width="1400" height="1050" loading="lazy" decoding="async">
<img data-src="assets/projects/alexandria/living.webp" alt="${T('ريسبشن مفتوح بخطوط منحنية — مشروع الإسكندرية','Open living area with curved lines — Alexandria project')}" width="1800" height="1013" loading="lazy" decoding="async">
<img data-src="assets/hero/badya-dining.webp" alt="${T('سفرة خشب بكراسي كيرف — شقة باديا','Wood dining table with curved chairs — Badya apartment')}" width="1013" height="570" loading="lazy" decoding="async">
<img data-src="assets/hero/fayoum-dining.webp" alt="${T('سفرة بإضاءة دافئة وتفاصيل ذهبية — مشروع الفيوم','Dining room with warm lighting and gold details — Fayoum project')}" width="1800" height="1013" loading="lazy" decoding="async">
<img data-src="assets/projects/october/twin-bedroom.webp" alt="${T('غرفة نوم توأم بخزائن مدمجة — مشروع أكتوبر','Twin bedroom with built-in wardrobes — October project')}" width="1800" height="1013" loading="lazy" decoding="async">
</div><div class="hero-dots" id="heroDots" aria-label="صور من المشروعات المنفذة"></div><div class="w">
<h1>${T('شطّب وافرش بيتك مع فريق واحد مسؤول عن كل بند','One team finishes and furnishes your home, accountable for every item')}</h1>
<p>${T('تصميم وتشطيب وأثاث من مصنعنا، بإشراف مهندس من المعاينة للتسليم. الباقات من 8,000 ج.م للمتر المربع.','Design, finishing and furniture from our own factory, with an engineer from the first visit to handover. Packages start at EGP 8,000 per m².')}</p>
<div class="btns"><a class="b" href="#book">${T('احجز معاينة هندسية','Book a site visit')}</a><a class="b o" href="#calculator">${T('احسب تكلفة مشروعك','Estimate your cost')}</a></div>
<p class="note" style="color:#d6d7d9">${T('معاينة هندسية، ومقايسة بند بند قبل التعاقد. وقيمة المعاينة بترجعلك كاملة عند التعاقد.','An engineering visit and an itemised BOQ before you sign. The visit fee is fully refunded on contracting.')}</p></div></section>

<section style="padding-top:0"><div class="stats">${[[500,'+',['وحدة اتسلمت','Homes delivered']],[10,'+',['سنين خبرة','Years of experience']],[55120,'',['متر مربع منفذ','m² delivered']],[40,'+',['مهندس ومتخصص','Engineers & specialists']]].map(s=>`<div><b data-count="${s[0]}" data-suf="${s[1]}">${s[1]}${n(s[0])}</b><span>${L(s[2])}</span></div>`).join('')}</div></section>

<section style="padding-top:0"><div class="w">${HD(T('خدماتنا','Our services'),T('كل اللي وحدتك محتاجاه تحت إدارة هندسية واحدة.','Everything your unit needs under one engineering team.'),`<a class="b o" href="#services">${T('كل الخدمات','All services')}</a>`)}${svcGrid()}</div></section>

<section class="alt"><div class="w">${HD(T('أبرز المشروعات','Featured projects'),'',`<a class="b o" href="#projects">${T('كل المشروعات','All projects')}</a>`)}<div class="g3">${PRJ.slice(0,6).map(projCard).join('')}</div></div></section>

<section><div class="w">${HD(T('نفس المكان بعد التشطيب وبعد الفرش','The same rooms, finished then furnished'),T('وحدة الفيوم: التشطيب من Designs والأثاث من مصنعنا. اسحب الخط وقارن.','Our Fayoum project: finishing by Designs, furniture from our own factory. Drag the line to compare.'),`<a class="b o" href="#project-fayoum">${T('المشروع بالكامل','The full project')}</a>`)}${beforeAfter()}</div></section>

<section class="dark"><div class="w g2" style="align-items:center"><div><h2>${T('مسافر ووحدتك في مصر؟','Living abroad with a home in Egypt?')}</h2><p class="lead">${T('بنمشي المشروع كله وأنت في مكانك: اجتماعات أونلاين في توقيت بلدك، اعتماد الخامات بالصور والفيديو، وتقرير مكتوب مع كل مرحلة ودفعة.','We run the whole project while you stay where you are: online meetings in your time zone, materials approved by photo and video, and a written report with every stage and payment.')}</p><div class="btns"><a class="b" href="#book" data-abroad="1">${T('احجز اجتماع أونلاين','Book an online meeting')}</a><a class="b o" href="#abroad">${T('المتابعة بتتم إزاي؟','How it works')}</a></div></div><div class="fig" style="aspect-ratio:16/10"><img src="assets/projects/khamayel/01.webp" alt="${T('ريسبشن مشروع الخمايل بعد التسليم','The El Khamayel reception after handover')}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div></div></section>


<section><div class="w calc"><div><h2>${T('احسب تكلفة مشروعك','Estimate your project')}</h2><p class="lead">${T('5 اختيارات وتعرف نطاق ميزانيتك المبدئي.','Five answers and you get a first budget range.')}</p><div id="calcF">${calcForm(0)}</div></div><div class="res" id="calcR">${calcRes(0)}</div></div></section>

<section class="alt"><div class="w">${HD(T('باقات التشطيب ونظام الإشراف','Finishing packages & supervision'),T('باقة بسعر ومواصفات ثابتة، أو إشراف هندسي بنسبة من قيمة الأعمال.','A fixed-price package, or engineering supervision for a share of the works value.'),`<a class="b o" href="#packages">${T('قارن الباقات','Compare packages')}</a>`)}${pkCards()}</div></section>

<section><div class="w">${HD(T('مراحل العمل','How we work'),'',`<a class="b o" href="#process">${T('المراحل بالتفصيل','Full process')}</a>`)}<ol class="steps" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));column-gap:32px">${STEPS.map(g=>`<li><div><h3>${L(g[0])}</h3><p>${g[1].map(L).join(' · ')}</p></div></li>`).join('')}</ol></div></section>

<section class="dark"><div class="w"><h2>${T('ليه عبد الرحمن بكر ديزاينز؟','Why Abdelrahman Bakr Designs?')}</h2><div class="why" style="margin-top:32px">${WHY.map(w=>`<div><h3>${T(w[0],w[1])}</h3><p>${T(w[2],w[3])}</p></div>`).join('')}</div></div></section>

<section><div class="w">${HD(T('آراء العملاء','Client testimonials'),T('عملاء اتكلموا بنفسهم عن تجربتهم معانا — من التسليم لحد آخر تفصيلة.','Clients speaking for themselves about working with us, from handover to the last detail.'),`<a class="b o" href="#testimonials">${T('كل الآراء','All testimonials')}</a>`)}${testiCards(4)}</div></section>

<section class="alt" id="quick"><div class="w g2"><div><h2>${T('احجز معاينة هندسية','Book a site visit')}</h2><p class="lead">${T('اكتب بياناتك وهتتحول على واتساب بالرسالة جاهزة، وفريق المبيعات يأكد معاك الموعد.','Enter your details, send the ready message on WhatsApp, and our sales team confirms the time.')}</p><p style="margin-bottom:8px">${T('أو كلمنا مباشرة','Or reach us directly')}:</p>${phones()}</div><div id="qf">${quickForm()}</div></div></section>`;

const budOpts=v=>`<option value="">${T('اختار','Choose')}</option>`+CFG.budgets.map(b=>`<option ${L(b)===v?'selected':''}>${L(b)}</option>`).join('');
function quickForm(){return `<form class="wiz" id="qform" novalidate><div class="fr"><div class="f"><label for="q-name">${T('الاسم','Name')}</label><input id="q-name" required autocomplete="name"></div><div class="f"><label for="q-phone">${T('الموبايل / واتساب','Mobile / WhatsApp')}</label><input id="q-phone" type="tel" required autocomplete="tel" dir="ltr" placeholder="+20 1xx xxx xxxx"></div><div class="f"><label for="q-unit">${T('نوع الوحدة','Unit type')}</label><select id="q-unit">${Object.entries(CFG.unit).map(([k,o])=>`<option value="${k}">${L(o.n)}</option>`).join('')}</select></div><div class="f"><label for="q-area">${T('المساحة م²','Area m²')}</label><input id="q-area" inputmode="numeric" maxlength="5"></div><div class="f"><label for="q-budget">${T('الميزانية التقريبية','Approximate budget')}</label><select id="q-budget">${budOpts('')}</select></div></div><p class="err" id="qerr" hidden></p><button class="b" type="submit">${T('اطلب المعاينة','Request the visit')}</button></form>`}

R.about=()=>PH(T('من نحن','About us'),T('شركة مصرية للتصميم الداخلي والتشطيبات والتنفيذ الهندسي، ضمن شركات عبد الرحمن بكر.','An Egyptian interior design, finishing and engineering company, part of the Abdelrahman Bakr companies.'))+`
<section><div class="w g2"><div><h2>${T('حكايتنا','Our story')}</h2><p>${T('شركة رائدة في البناء والتطوير العقاري والتصميم والتشطيب والفرش، نقدّم حلولًا متكاملة للمشروعات السكنية والتجارية في مصر، مع الالتزام بالجودة والابتكار ورضا العملاء.','A leading company in construction, real estate development, design, finishing and furnishing, delivering integrated solutions for residential and commercial projects in Egypt, with a commitment to quality, innovation and client satisfaction.')}</p></div>${`<div class="fig" style="aspect-ratio:16/10"><img src="assets/projects/company/reception.webp" alt="${T('استقبال مقر الشركة في المقطم','Reception at our Mokattam office')}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`}</div></section>
<section class="dark"><div class="w g2"><div><h3>${T('رؤيتنا','Vision')}</h3><p>${T('أن نكون الشركة الرائدة في الشرق الأوسط في البناء والتطوير العقاري والتصميم والتشطيب والفرش، وأن نضع معايير جديدة للتميز في التنفيذ والكفاءة ورضا العملاء.','To lead in construction, development, design, finishing and furnishing across the Middle East, and to set new standards in execution, efficiency and client satisfaction.')}</p></div><div><h3>${T('رسالتنا','Mission')}</h3><p>${T('تحويل رؤية عملائنا إلى مشروعات متكاملة تجمع بين الجودة والحرفية والتصميم المبتكر.','Delivering integrated projects with quality, craftsmanship and innovative solutions.')}</p></div><div><h3>${T('أهدافنا','Goals')}</h3><p>${T('خطة 192 وحدة بحلول 2027، وأن نكون رقم 1 في الشرق الأوسط بحلول 2040.','192 units by 2027, and No. 1 in the Middle East by 2040.')}</p></div><div><h3>${T('قيمنا','Values')}</h3><p>${T('الجودة، رضا العملاء، الابتكار، النزاهة، خدمة ما بعد البيع، الالتزام بالوقت.','Quality, client satisfaction, innovation, integrity, after-sales service, timeliness.')}</p></div></div></section>
<section><div class="w"><h2>${T('الإدارة والفرق','Leadership & teams')}</h2><div class="g3" style="margin-top:28px">${[['عبد الرحمن بكر','Abdelrahman Bakr','الرئيس التنفيذي، التسويق والمبيعات','CEO, Marketing & Sales'],['د. عبد الله بكر','Dr. Abdullah Bakr','المدير العام، الموارد البشرية والحسابات','General Manager, HR & Accounts'],['م. عمر ماجد','Eng. Omar Maged','المكتب الفني والتصميم','Technical office & design'],['م. إبرام','Eng. Ibram','التنفيذ وإدارة المشروعات','Execution & project management'],['محمد فوزي','Mohamed Fawzy','العمليات','Operations'],['م. محمد جمال','Eng. Mohamed Gamal','مدير مصنع الأثاث','Furniture factory manager']].map(p=>`<div class="card"><h3>${T(p[0],p[1])}</h3><p class="mut" style="margin:0">${T(p[2],p[3])}</p></div>`).join('')}</div></div></section>
<section class="alt"><div class="w"><h2>${T('نظام الرقابة والجودة','Quality control system')}</h2><ol class="steps">${[['استلام مرحلي لكل بند','Staged inspection for every item','قبل الانتقال لأي مرحلة، المهندس بيستلم البند بقائمة فحص مكتوبة.','Before any next stage, the engineer signs off the item against a written checklist.'],['تقارير مصورة','Photo reports','صور وفيديو لكل مرحلة توصل للعميل.','Photos and video of each stage sent to the client.'],['اعتماد الخامات','Material approval','لا يدخل الموقع إلا خامة معتمدة من العميل والمكتب الفني.','Only materials approved by the client and the technical office reach site.'],['مراجعة نهائية قبل التسليم','Final snagging','قائمة ملاحظات نهائية تتقفل قبل التسليم.','A final snag list is closed before handover.']].map(s=>`<li><div><h3>${T(s[0],s[1])}</h3><p>${T(s[2],s[3])}</p></div></li>`).join('')}</ol></div></section>
<section class="dark"><div class="w"><h2>${T('شركات عبد الرحمن بكر','The Abdelrahman Bakr companies')}</h2><div class="why" style="margin-top:28px">${[['Abdelrahman Bakr Designs','التصميم الداخلي والتشطيبات والإشراف الهندسي.','Interior design, finishing and engineering supervision.','#home'],['Abdelrahman Bakr Furniture','مصنع للمطابخ والدريسنج والأثاث المفصل.','A factory for kitchens, dressing rooms and custom furniture.','https://abdelrahmanbakrfurniture.github.io/'],['Abdelrahman Bakr Development','التطوير العقاري وتنفيذ المباني السكنية.','Real-estate development and residential buildings.','']].map(c=>`<div><h3>${c[3]?`<a href="${c[3]}"${c[3].indexOf('http')===0?' target="_blank" rel="noopener"':''} style="color:inherit;text-decoration:none">${c[0]}</a>`:c[0]}</h3><p>${T(c[1],c[2])}</p></div>`).join('')}</div></div></section>`;

R.services=()=>PH(T('خدماتنا','Our services'),T('اختار الخدمة اللي محتاجها، أو خلينا نديرلك المشروع كله.','Pick the service you need, or let us run the whole project.'))+`<section><div class="w">${SVC.map((s,i)=>`<div class="g2" id="svc-${s[0]}" style="align-items:center;padding:32px 0;border-bottom:1px solid var(--line)">${svcImg(s)}<div><h2 style="font-size:30px">${L(s[1])}</h2><p class="lead">${L(s[2])}</p><div class="btns"><a class="b" href="#book" data-svcbook="${s[0]}">${T('اطلب الخدمة','Request this service')}</a><a class="b o" href="${s[0]==='kitchens'?'https://abdelrahmanbakrfurniture.github.io/collections/kitchens/':'#projects'}">${T('مشروعات مشابهة','Related projects')}</a>${SVCPAGE[s[0]]?`<a class="b o" href="${SVCPAGE[s[0]]}">${T('تفاصيل الخدمة','Service details')}</a>`:''}</div></div></div>`).join('')}</div></section>`;

let F={lvl:'all',t:'all',sv:'all'};
R.projects=()=>PH(T('مشروعاتنا','Our projects'),T('17 مشروع منفذ على الطبيعة، بالمساحة ومدة التنفيذ ومستوى الباقة. صفّي حسب المستوى أو نوع الوحدة أو الخدمة.','17 executed projects with their area and package level. Filter by level, unit type or service.'))+`<section><div class="w"><div id="filt">${filters()}</div><div class="g3" id="plist">${plist()}</div></div></section>`;
function filters(){const g=(key,obj)=>`<div class="chips">${[['all',['الكل','All']],...Object.entries(obj)].map(([k,v])=>`<button class="chip" data-f="${key}" data-v="${k}" aria-pressed="${F[key]===k}">${L(v)}</button>`).join('')}</div>`;return g('lvl',Object.fromEntries(Object.entries(CFG.levels).map(([k,o])=>[k,o.n])))+g('t',{apt:TY.apt,villa:TY.villa,office:TY.office})+g('sv',{full:SV.full,finish:SV.finish})}
function plist(){const l=PRJ.filter(x=>(F.t==='all'||x.t===F.t)&&(F.lvl==='all'||x.lvl===F.lvl)&&(F.sv==='all'||x.sv===F.sv));return l.length?l.map(projCard).join(''):`<p>${T('مفيش مشروعات بالفلتر ده. جرّب تشيل فلتر.','No projects match. Try removing a filter.')}</p>`}

function projectVideo(v){
 const title=T('فيديو المشروع','Project video');
 return `<section class="alt" aria-labelledby="project-video-title"><div class="w">${HD(`<span id="project-video-title">${title}</span>`,'')}<div class="project-video${v.height>v.width?' portrait':''}"><video controls playsinline preload="none" aria-label="${title}" src="${esc(v.src)}" width="${v.width}" height="${v.height}"${v.poster?` poster="${esc(v.poster)}"`:''}>${(v.captions||[]).map(c=>`<track kind="captions" src="${esc(c.src)}" srclang="${esc(c.lang)}" label="${esc(c.label)}">`).join('')}</video></div></div></section>`;
}
function verifiedProjectPage(x){
 const facts=[[T('المنطقة','Location'),L(x.loc)],[T('المساحة','Area'),areaText(x)],[T('نوع الوحدة','Unit'),L(TY[x.t])],[T('مستوى الباقة','Package level'),x.lvl?L(CFG.levels[x.lvl].n)+T(' من ',' from ')+egp(CFG.levels[x.lvl].rate)+T(' للمتر',' per m²'):null],[T('الخدمة','Service'),L(SV[x.sv])],[T('مدة التنفيذ','Duration'),durText(x)]].filter(([,value])=>value);
 return PH(esc(L(x.n)),esc(L(x.loc)),` / <a href="#projects">${T('مشروعاتنا','Projects')}</a>`)+`<section><div class="w"><div class="project-cover">${projectPhoto(x.media[0],'eager')}</div>
 ${facts.length?`<div class="facts">${facts.map(([label,value])=>`<div><span>${label}</span><b>${esc(value)}</b></div>`).join('')}</div>`:''}
 <div class="g2" style="margin-top:40px"><div><h2>${T('تفاصيل المشروع','Project details')}</h2><p>${esc(L(x.desc))}</p></div><div class="card"><h3>${T('عايز تصميم أو تشطيب مشابه للمشروع ده؟','Want a design or finish like this one?')}</h3><p class="mut">${T('هنسجل المشروع ده في طلبك عشان فريق التصميم يبدأ منه.','We will attach this project to your request so the design team starts from it.')}</p><a class="b" href="#book" data-like="${esc(x.id)}">${T('عايز تصميم أو تشطيب مشابه للمشروع ده','I want something like this project')}</a></div></div></div></section>${x.ba?`<section><div class="w">${HD(T('نفس المكان بعد التشطيب وبعد الفرش','The same rooms, finished then furnished'),T('اسحب الخط يمين وشمال.','Drag the line left and right.'))}${beforeAfter()}</div></section>`:''}${x.video?projectVideo(x.video):''}${x.media.length>1?`<section><div class="w">${HD(T('صور المشروع','Project photos'),'')}<div class="project-gallery">${x.media.slice(1).map(m=>projectPhoto(m)).join('')}</div></div></section>`:''}<section class="alt"><div class="w">${HD(T('مشروعات تانية','More projects'),'',`<a class="b o" href="#projects">${T('كل المشروعات','All projects')}</a>`)}<div class="g3">${PRJ.filter(p=>p.id!==x.id).sort((a,b)=>(b.lvl===x.lvl)-(a.lvl===x.lvl)).slice(0,3).map(projCard).join('')}</div></div></section>`;
}
function projectPage(id){
 const x=PRJ.find(p=>p.id===id);if(!x)return R.projects();
 return verifiedProjectPage(x);

}


const GL=[
 {f:'apartment-october',t:['شقة في أكتوبر','Apartment in October City'],s:['ريسبشن','Living area'],w:1800,hh:1500},
 {f:'apartment-new-cairo',t:['شقة في التجمع الخامس','Apartment in New Cairo'],s:['غرفة ملابس','Dressing room'],w:1800,hh:1500},
 {f:'villa-masrawiya',t:['فيلا المصراوية','Villa in Masrawiya'],s:['غرفة نوم رئيسية','Main bedroom'],w:1800,hh:1350},
 {f:'apartment-maadi',t:['شقة في المعادي','Apartment in Maadi'],s:['مطبخ','Kitchen'],w:1800,hh:2245},
 {f:'villa-sheikh-zayed',t:['فيلا في الشيخ زايد','Villa in Sheikh Zayed'],s:['سفرة','Dining room'],w:1500,hh:1500},
 {f:'unit-badya',t:['وحدة في بادية','Unit in Badya'],s:['مطبخ','Kitchen'],w:1800,hh:1691},
 {f:'duplex-new-capital',t:['دوبلكس في العاصمة الإدارية','Duplex in the New Capital'],s:['تراس سفرة','Outdoor dining'],w:1800,hh:1350}
];
const FFP=75;
let ffI=0;
function ffShow(n){const im=$('#ffImg');if(!im)return;ffI=(n%FFP+FFP)%FFP;const k=String(ffI+1).padStart(2,'0');im.src='assets/finalfile/p'+k+'.webp';im.alt=T('صفحة','Page')+' '+(ffI+1);const c=$('#ffC');if(c)c.textContent=(ffI+1)+' / '+FFP;const b=$('#ffBar');if(b)b.style.width=((ffI+1)/FFP*100)+'%';ffPre()}
function ffPre(){[1,2].forEach(d=>{const k=String(((ffI+d)%FFP)+1).padStart(2,'0');const i=new Image();i.src='assets/finalfile/p'+k+'.webp'})}
function ffStep(d){ffShow(ffI+d)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-ff]');if(!b)return;ffStep(b.dataset.ff==='next'?1:-1)});
addEventListener('keydown',e=>{if(ROUTE!=='finalfile')return;if(e.key==='ArrowLeft'){ffStep(1)}else if(e.key==='ArrowRight'){ffStep(-1)}});
let ffX=null;
addEventListener('touchstart',e=>{const s=e.target.closest('.ff-stage');if(!s||!e.touches[0])return;ffX=e.touches[0].clientX},{passive:true});
addEventListener('touchend',e=>{if(ffX===null)return;const t=e.changedTouches[0];if(!t)return;const dx=t.clientX-ffX;ffX=null;if(Math.abs(dx)<40)return;ffStep(dx<0?1:-1)},{passive:true});
const TESTI=[{"v": "assets/testimonials/alex.mp4", "p": "assets/testimonials/t1.webp", "c": ["الإسكندرية", "Alexandria"]}, {"v": "assets/testimonials/mansoura.mp4", "p": "assets/testimonials/t2.webp", "c": ["المنصورة", "Mansoura"]}, {"v": "assets/testimonials/maadi.mp4", "p": "assets/testimonials/t3.webp", "c": ["المعادي", "Maadi"]}, {"v": "assets/testimonials/fayoum.mp4", "p": "assets/testimonials/t4.webp", "c": ["الفيوم", "Fayoum"]}, {"v": "assets/testimonials/badya.mp4", "p": "assets/testimonials/t5.webp", "c": ["باديا، أكتوبر", "Badya, October"]}, {"v": "assets/testimonials/kafr.mp4", "p": "assets/testimonials/t6.webp", "c": ["كفر الشيخ", "Kafr El Sheikh"]}];
const testiCards=(k=99)=>`<div class="tst">${TESTI.slice(0,k).map((t,i)=>`<button type="button" class="tcard" data-tv="${i}" aria-label="${T('شاهد رأي عميل من','Watch the testimonial from')} ${T(t.c[0],t.c[1])}"><img src="${t.p}" alt="${T('رأي عميل من','Testimonial from')} ${T(t.c[0],t.c[1])}" width="720" height="1280" loading="lazy" decoding="async"><span class="tplay"><i>▶</i></span><span class="tcap">${T(t.c[0],t.c[1])}</span></button>`).join('')}</div>`;
function tOpen(i){const t=TESTI[i];if(!t)return;const d=document.createElement('div');d.className='dgl-lb';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label',T('فيديو رأي عميل من ','Client testimonial from ')+L(t.c));
 d.innerHTML=`<button type="button" class="dgl-x" aria-label="${T('إغلاق','Close')}">✕</button><video class="dgl-img" src="${t.v}" poster="${t.p}" controls autoplay playsinline></video>`;
 const back=document.activeElement,close=()=>{d.remove();removeEventListener('keydown',key);removeEventListener('popstate',close);document.body.style.overflow='';back?.focus?.()},key=e=>{if(e.key==='Escape')close()};
 d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.dgl-x'))close()});addEventListener('keydown',key);addEventListener('popstate',close);document.body.style.overflow='hidden';document.body.append(d);d.querySelector('.dgl-x').focus()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-tv]');if(c){tOpen(+c.dataset.tv)}});
let gI=0;
function gOpen(i){const lb=$('#dglLb');if(!lb)return;gI=i;gShow();lb.hidden=false;lb.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function gShow(){const g=GL[gI],im=$('#dglImg');if(!g||!im)return;im.src='assets/gallery/'+g.f+'.webp';im.alt=L(g.t);$('#dglCap').textContent=L(g.t)+' — '+L(g.s)}
function gStep(d){if(!GL.length)return;gI=(gI+d+GL.length)%GL.length;gShow()}
function gClose(){const lb=$('#dglLb');if(!lb)return;lb.hidden=true;lb.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.addEventListener('click',e=>{const g=e.target.closest('[data-g]');if(g){gOpen(+g.dataset.g);return}const b=e.target.closest('[data-lb]');if(b){const a=b.dataset.lb;if(a==='close'){gClose()}else{gStep(a==='next'?1:-1)}}});
addEventListener('keydown',e=>{const lb=$('#dglLb');if(!lb||lb.hidden)return;if(e.key==='Escape'){gClose()}else if(e.key==='ArrowLeft'){gStep(1)}else if(e.key==='ArrowRight'){gStep(-1)}});
R.finalfile=()=>PH(T('الملف النهائي للعميل','Final client file'),T('ده شكل الملف اللي بيستلمه العميل في آخر المشروع: كل مرحلة، وكل خامة، وكل اعتماد — صفحة بصفحة. اتفرج عليه هنا من غير تحميل.','This is the file a client receives at the end of a project: every stage, every material, every sign-off — page by page. Browse it here, nothing to download.'))+`<section><div class="w"><div class="ff"><div class="ff-top"><span class="ff-count" id="ffC" dir="ltr">1 / ${FFP}</span><div class="ff-btns"><button type="button" data-ff="prev" aria-label="${T('السابق','Previous')}">‹</button><button type="button" data-ff="next" aria-label="${T('التالي','Next')}">›</button></div></div><div class="ff-stage"><img id="ffImg" src="assets/finalfile/p01.webp" alt="${T('صفحة','Page')} 1" width="1080" height="1352" draggable="false"><button type="button" class="ff-nav ff-p" data-ff="prev" aria-label="${T('السابق','Previous')}">‹</button><button type="button" class="ff-nav ff-n" data-ff="next" aria-label="${T('التالي','Next')}">›</button></div><div class="ff-prog"><span id="ffBar"></span></div></div><p class="note">${T('الملف كامل بصفحاته، للعرض على الشاشة. مفيش نسخة للتحميل.','The complete file, for on-screen viewing. No download version.')}</p><div class="btns" style="margin-top:24px"><a class="b" href="#book">${T('احجز معاينة هندسية','Book a site visit')}</a><a class="b o" href="#packages">${T('شوف الباقات','See packages')}</a></div></div></section>`;
R.gallery=()=>PH(T('معرض التصاميم','Design gallery'),T('تصاميم كاملة سلّمناها لعملائنا. اضغط على أي صورة تشوفها كبيرة، وتقلّب بينها بالسهمين.','Complete designs delivered to our clients. Tap any image to see it large and move between them with the arrows.'))+`<section><div class="w"><div class="dgl" id="dgl">${GL.map((g,i)=>`<figure class="dgl-i"><button type="button" class="dgl-b" data-g="${i}" aria-label="${esc(L(g.t))}"><img src="assets/gallery/${g.f}.webp" alt="${esc(L(g.t))}" width="${g.w}" height="${g.hh}" loading="lazy" decoding="async"></button><figcaption>${esc(L(g.t))}<span>${esc(L(g.s))}</span></figcaption></figure>`).join('')}</div><p class="note">${T('الصور بجودة عالية للعرض على الشاشة. اضغط على الصورة لعرضها بالحجم الكامل.','High-quality images for screen viewing. Tap an image to open it full size.')}</p></div></section>`+`<div class="dgl-lb" id="dglLb" hidden aria-hidden="true" role="dialog" aria-modal="true" aria-label="${T('عرض الصورة','Image viewer')}"><button type="button" class="dgl-x" data-lb="close" aria-label="${T('إغلاق','Close')}">✕</button><button type="button" class="dgl-p" data-lb="prev" aria-label="${T('السابق','Previous')}">‹</button><button type="button" class="dgl-n" data-lb="next" aria-label="${T('التالي','Next')}">›</button><img class="dgl-img" id="dglImg" alt=""><div class="dgl-cap" id="dglCap"></div></div>`;
R.packages=()=>PH(T('الباقات والأسعار','Packages & prices'),T('خمس باقات بأسعار رسمية للمتر المربع: أربع مستويات تشطيب، وباقة فرش تُضاف لأي مستوى.','Five packages at official per-m² prices: four finishing levels, plus a furniture package you can add to any level.'))+`<section><div class="w">
<div class="sysbtns"><a class="b" href="#supervision">${T('نظام الإشراف','Supervision system')}</a><button type="button" class="b" data-pkgtop>${T('نظام الباقات','Package system')}</button></div>
${offers()}
<p class="pkgfree">${T('التصميم 2D مجاني مع كل باقة من الباقات الخمس، من غير أي مقابل.','Free 2D design with every one of the five packages, at no extra cost.')}</p>
<div id="pkg-list">${pkCards(1)}</div>
<p class="note" style="margin-top:24px">${T('الأسعار للمتر المربع، وتُعتمد نهائياً بعد المعاينة والمقايسة. تصميم 2D مجاني مع كل المستويات.','Prices are per m² and are confirmed after the site visit and BOQ. 2D design is free with every level.')}</p>
</div></section>
<section class="alt"><div class="w"><h2>${T('مقارنة المستويات','Compare the levels')}</h2><div class="scroll"><table style="min-width:900px"><thead><tr><th>${T('البند','Item')}</th>${PK.map(p=>`<th>${L(p.n)}</th>`).join('')}</tr></thead><tbody><tr><td>${T('السعر / م²','Price / m²')}</td>${PK.map(p=>`<td><b>${egp(p.rate)}</b></td>`).join('')}</tr><tr><td>${T('مع باقة الفرش','With furniture package')}</td>${PK.map(p=>`<td><b>${egp(p.withF)}</b></td>`).join('')}</tr>${ROWS.map(r=>`<tr><td>${L(r.n)}</td>${r.v.map(c=>`<td>${L(c)}</td>`).join('')}</tr>`).join('')}<tr><td>${T('الضمان','Warranty')}</td>${PK.map(()=>`<td>${T('سنة على التشطيب + 25 سنة على المواسير وأسلاك السويدي المشمولة','1 year on finishing + 25 years on covered pipes and Elsewedy cables')}</td>`).join('')}</tr><tr><td>${T('التخصيص','Customisation')}</td>${PK.map(()=>`<td>${T('متاح بتعديل البنود','Available by changing items')}</td>`).join('')}</tr></tbody></table></div>
<div class="g2" style="margin-top:40px"><div><h3>${T('مشمول في كل المستويات','Included in every level')}</h3><ul>${INC.map(i=>`<li>${L(i)}</li>`).join('')}</ul></div><div><h3>${T('غير مشمول','Not included')}</h3><ul>${EXC.map(i=>`<li>${L(i)}</li>`).join('')}</ul></div></div></div></section>
<section class="dark" id="supervision"><div class="w g2"><div><h2>${T('نظام الإشراف الهندسي','Engineering supervision system')}</h2><p class="lead">${T('مناسب لو عايز تختار وتشتري خاماتك بنفسك، والشركة تدير الفنيين والجودة والجدول الزمني.','Best if you want to choose and buy your own materials while we manage trades, quality and schedule.')}</p></div><div><div class="stats" style="border-color:#333"><div style="border-color:#333"><b>${CFG.sup[0]}–${CFG.sup[1]}%</b><span>${T('من قيمة الأعمال: 17% في القاهرة، و20% في المحافظات','of works value: 17% in Cairo, 20% in other governorates')}</span></div></div><a class="b" href="#book">${T('اسأل عن نظام الإشراف','Ask about supervision')}</a></div></div></section>`;

R.testimonials=()=>PH(T('آراء العملاء','Client testimonials'),T('فيديوهات قصيرة لعملاء بيحكوا عن تجربتهم معانا. دوس على أي فيديو يشتغل هنا على طول.','Short videos of clients talking about their experience with us. Tap any video to play it right here.'))+`<section><div class="w">${testiCards()}<div class="btns" style="margin-top:32px"><a class="b" href="#book">${T('احجز معاينة هندسية','Book a site visit')}</a><a class="b o" href="#projects">${T('شوف المشروعات','See the projects')}</a></div></div></section>`;
R.calculator=()=>PH(T('احسب تكلفة مشروعك','Cost calculator'),T('تصور مبدئي لميزانيتك مبني على الأسعار المعتمدة من الإدارة.','A first budget picture based on management-approved prices.'))+`<section><div class="w calc"><div id="calcF">${calcForm(1)}</div><div class="res" id="calcR">${calcRes(1)}</div></div><div class="w"><p class="note">${T('الأسعار في الحاسبة تقديرية وبتتحدد نهائياً بعد المعاينة.','Calculator prices are estimates and are finalised after the site visit.')}</p></div></section>`;

R.process=()=>PH(T('مراحل العمل','Our process'),T('17 خطوة من أول مكالمة لحد خدمة ما بعد البيع.','17 steps from the first call to after-sales service.'))+`<section><div class="w" style="max-width:860px"><ol class="steps">${STEPS.map(g=>`<li style="display:block;border:0;padding:0"><p class="phase">${L(g[0])}</p><ol class="steps" style="counter-reset:none">${g[1].map(s=>`<li><div><h3>${L(s)}</h3></div></li>`).join('')}</ol></li>`).join('')}</ol></div></section>`;

R.warranty=()=>PH(T('الضمانات','Warranty'),T('ضمانات مكتوبة، بشروط واضحة لكل بند.','Written warranties with clear terms for each item.'))+`<section><div class="w"><div class="pk">${[['سنة','1 year','على أعمال التشطيب المشمولة','On covered finishing works','وفقاً لشروط شهادة الضمان؛ لا يشمل سوء الاستخدام أو التعديل بواسطة الغير.','Per the warranty certificate; excludes misuse or third-party alterations.'],['25 سنة','25 years','على مواسير ووصلات التغذية والصرف المشمولة','On covered supply and drainage pipes and fittings','للمواسير والوصلات المركبة بمعرفة الشركة فقط، ولا يشمل الخلاطات والأطقم.','Only pipes and fittings installed by the company; excludes mixers and sanitary ware.'],['25 سنة','25 years','على أسلاك كهرباء السويدي المشمولة','On covered Elsewedy electrical cables','للأسلاك فقط؛ لا يشمل المفاتيح والإضاءة والأجهزة.','Cables only; excludes switches, lighting and appliances.']].map(w=>`<article><div class="pr">${T(w[0],w[1])}</div><h3>${T(w[2],w[3])}</h3><p class="mut">${T(w[4],w[5])}</p></article>`).join('')}</div><p class="note">${T('ضمان الـ25 سنة خاص بالمواسير وأسلاك السويدي المشمولة فقط، ولا يمتد لباقي أعمال التشطيب.','The 25-year warranty covers only the listed pipes and Elsewedy cables, not other finishing works.')}</p></div></section>
<section class="alt"><div class="w g2"><div><h2>${T('اطلب صيانة','Request maintenance')}</h2><p class="lead">${T('سجّل البلاغ وخد رقم متابعة.','Log the issue and get a tracking number.')}</p></div><div id="mtf"><form class="wiz" id="mform" novalidate><div class="fr"><div class="f"><label for="m-name">${T('الاسم','Name')}</label><input id="m-name" required></div><div class="f"><label for="m-phone">${T('الموبايل','Mobile')}</label><input id="m-phone" type="tel" dir="ltr" required></div></div><div class="f"><label for="m-proj">${T('المشروع / العنوان','Project / address')}</label><input id="m-proj"></div><div class="f"><label for="m-desc">${T('وصف المشكلة','Describe the issue')}</label><textarea id="m-desc" required></textarea></div><p class="note">${T('صور أو فيديو المشكلة: ابعتهم في نفس محادثة واتساب بعد الإرسال.','Photos or video: attach them in the same WhatsApp chat after sending.')}</p><p class="err" id="merr" hidden></p><button class="b">${T('سجّل البلاغ','Log the request')}</button></form></div></div></section>`;

R.abroad=()=>PH(T('العملاء المقيمين بالخارج','Clients living abroad'),T('شطّب وافرش وحدتك في مصر وأنت في مكانك.','Finish and furnish your home in Egypt from wherever you live.'))+`<section><div class="w g2"><div><ol class="steps">${[['اجتماعات أونلاين','Online meetings','في توقيت يناسب بلدك.','At a time that suits your country.'],['تواصل مباشر مع الفريق الهندسي','Direct line to the engineers','مهندس مسؤول بيرد عليك.','A responsible engineer answers you.'],['تصميمات ومقايسات أونلاين','Designs and BOQs online','تستلمها وتراجعها من موبايلك.','Received and reviewed from your phone.'],['اعتماد الخامات عن بُعد','Remote material approval','صور وفيديو للعينات قبل الاعتماد.','Photos and video of samples before approval.'],['متابعة بالصور والفيديو','Progress by photo and video','تحديثات دورية لكل مرحلة.','Regular updates at every stage.'],['تقارير تنفيذ','Execution reports','تقرير مكتوب بنسبة الإنجاز.','Written reports with progress %.'],['متابعة الدفعات','Payment tracking','كل دفعة مرتبطة بمرحلة.','Each payment tied to a stage.'],['مواعيد تسليم تعاقدية','Contracted handover dates','مكتوبة في العقد.','Written into the contract.']].map(s=>`<li><div><h3>${T(s[0],s[1])}</h3><p>${T(s[2],s[3])}</p></div></li>`).join('')}</ol></div><div>${`<div class="fig" style="aspect-ratio:16/10"><img src="assets/projects/maadi/01.webp" alt="${T('مطبخ مشروع المعادي','The Maadi project kitchen')}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>`}<div class="card" style="margin-top:24px"><h3>${T('احجز اجتماع أونلاين','Book an online meeting')}</h3><p class="mut">${T('ابعتلنا بلدك والوقت المناسب ليك.','Send us your country and preferred time.')}</p><a class="b" href="#book" data-abroad="1">${T('احجز اجتماع','Book a meeting')}</a></div></div></div></section>`;

/* Quiz */
const QS=[
 {k:'style',q:['أنهي ستايل بيشدك أكتر؟','Which style pulls you in?'],o:[['modern','Modern',{w:'#ecebe7',f:'#a08a72',a:'#1e1e1e',s:'#c9c2b7'}],['contemporary','Contemporary',{w:'#e6e1da',f:'#8b7a69',a:'#4a4540',s:'#b5a48e'}],['minimal','Minimalism',{w:'#f4f2ee',f:'#d6cfc4',a:'#9a948c',s:'#e4ded4'}],['luxury','Luxury',{w:'#2b2824',f:'#5b4636',a:'#c8a96a',s:'#3e3934'}],['neo','Neo Classic',{w:'#efe8dc',f:'#c8b49a',a:'#8b7355',s:'#ddd0bc'}],['classic','Classic',{w:'#e9dcc6',f:'#7a5a3c',a:'#5a3e2b',s:'#cbb594'}],['japandi','Japandi',{w:'#e8e2d6',f:'#b89c78',a:'#3d3a35',s:'#cdbfa8'}],['scandi','Scandinavian',{w:'#f5f5f2',f:'#d9c7a8',a:'#6f7a7e',s:'#e2e2dc'}]]},
 {k:'colors',q:['ألوانك المفضلة؟','Favourite palette?'],o:[['warm',['دافية: بيج وبني','Warm: beige & brown']],['neutral',['محايدة: أبيض ورمادي','Neutral: white & grey']],['dark',['غامقة: أسود وفحمي','Dark: black & charcoal']],['soft',['هادية: أخضر وأزرق فاتح','Soft: sage & pale blue']]]},
 {k:'wood',q:['نوع الخشب؟','Wood tone?'],o:[['oak',['أرو فاتح','Light oak']],['walnut',['جوز غامق','Dark walnut']],['white',['خشب مدهون','Painted wood']],['mix',['مزيج','A mix']]]},
 {k:'floor',q:['الأرضيات؟','Flooring?'],o:[['porcelain',['بورسلين كبير','Large porcelain']],['marble',['رخام','Marble']],['parquet',['باركيه','Parquet']],['micro',['ميكروسيمنت','Microcement']]]},
 {k:'light',q:['الإضاءة؟','Lighting?'],o:[['hidden',['مخفية ودافية','Hidden & warm']],['track',['تراكات مغناطيسية','Magnetic tracks']],['statement',['نجفة مميزة','Statement chandelier']],['natural',['إضاءة طبيعية أكتر','More daylight']]]},
 {k:'kitchen',q:['شكل المطبخ؟','Kitchen layout?'],o:[['open',['مفتوح بجزيرة','Open with island']],['l',['حرف L','L-shaped']],['u',['حرف U','U-shaped']],['closed',['مقفول','Closed']]]},
 {k:'lux',q:['درجة الفخامة؟','Level of luxury?'],o:[['simple',['بسيط وعملي','Simple & practical']],['balanced',['متوازن','Balanced']],['high',['فخم جداً','Very luxurious']]]},
 {k:'budget',q:['الميزانية المتوقعة؟','Expected budget?'],o:CFG.budgets.map((b,i)=>['b'+i,b])}];
let Q={i:0,a:{}};
R.quiz=()=>PH(T('اكتشف ذوقك','Discover your style'),T('8 أسئلة سريعة، وفي الآخر لوحة إلهام مبدئية تبعتها لفريق التصميم.','Eight quick questions, then a starter mood board you can send to our designers.'))+`<section><div class="w" style="max-width:960px" id="quizb">${quizBody()}</div></section>`;
function quizBody(){
 if(Q.i>=QS.length){const st=QS[0].o.find(o=>o[0]===Q.a.style)||QS[0].o[0],pal=st[2];
  const txt=QS.map(q=>{const o=q.o.find(o=>o[0]===Q.a[q.k]);return o?L(q.q)+' '+(Array.isArray(o[1])?L(o[1]):o[1]):''}).filter(Boolean).join('\n');
  return `<div class="wiz"><h2>${T('ذوقك','Your style')}: ${st[1]}</h2><div class="mood"><div style="background:${pal.w};grid-row:span 2"></div><div style="background:${pal.a}"></div><div style="background:${pal.f}"></div><div style="background:${pal.s}"></div></div><p class="mut" style="white-space:pre-line">${esc(txt)}</p><p class="note">${T('دي أداة لتحديد تفضيلاتك، مش بديل عن التصميم الهندسي الفعلي.','This captures your preferences; it does not replace actual design work.')}</p><div class="btns"><a class="b" target="_blank" rel="noopener" href="${wa(T('نتيجة اختبار الذوق من الموقع:\n','Style quiz result from the website:\n')+st[1]+'\n'+txt)}">${T('ابعت اختياراتك لفريق التصميم','Send your choices to the design team')}</a><button class="b o" data-act="qreset">${T('ابدأ من جديد','Start again')}</button></div></div>`;}
 const q=QS[Q.i];
 return `<div class="wiz"><div class="bar">${QS.map((_,j)=>`<i class="${j<=Q.i?'on':''}"></i>`).join('')}</div><h2 style="font-size:28px">${L(q.q)}</h2><div class="opt ${q.k==='style'?'sty':''}">${q.o.map(o=>`<button data-q="${o[0]}" aria-pressed="${Q.a[q.k]===o[0]}">${q.k==='style'?`<div class="sw">${['w','s','f','a'].map(c=>`<i style="background:${o[2][c]}"></i>`).join('')}</div><span>${o[1]}</span>`:L(o[1])}</button>`).join('')}</div><div class="btns" style="margin-top:24px">${Q.i?`<button class="b o" data-act="qback">${T('رجوع','Back')}</button>`:''}</div></div>`;
}

/* Inspiration */
const INS=[["reception", "ريسبشن", "Reception", [["shorouk-villa", "assets/projects/shorouk-villa/01.webp"], ["khamayel", "assets/projects/khamayel/01.webp"], ["masrawya", "assets/projects/masrawya/01.webp"], ["badya", "assets/projects/badya/living.webp"], ["alexandria", "assets/projects/alexandria/living.webp"]]], ["kitchens", "مطابخ", "Kitchens", [["maadi", "assets/projects/maadi/01.webp"], ["shorouk-villa", "assets/projects/shorouk-villa/04.webp"], ["shorouk-furnished", "assets/projects/shorouk-furnished/05.webp"], ["october", "assets/projects/october/kitchen.webp"]]], ["master", "غرف نوم", "Bedrooms", [["badya", "assets/projects/badya/bedroom.webp"], ["shorouk-furnished", "assets/projects/shorouk-furnished/03.webp"], ["khamayel", "assets/projects/khamayel/04.webp"], ["october", "assets/projects/october/bedroom.webp"]]], ["kids", "غرف أطفال", "Kids’ rooms", [["shorouk-villa", "assets/projects/shorouk-villa/06.webp"], ["shorouk-villa", "assets/projects/shorouk-villa/07.webp"], ["badya", "assets/projects/badya/twin-bedroom.webp"]]], ["baths", "حمامات", "Bathrooms", [["zahraa-maadi", "assets/projects/zahraa-maadi/05.webp"], ["khamayel", "assets/projects/khamayel/06.webp"], ["maadi", "assets/projects/maadi/07.webp"], ["rock-vera", "assets/projects/rock-vera/05.webp"]]], ["dining", "سفرة", "Dining", [["shorouk-villa", "assets/projects/shorouk-villa/02.webp"], ["shorouk-furnished", "assets/projects/shorouk-furnished/02.webp"], ["fayoum", "assets/projects/fayoum/dining.webp"]]], ["dressing", "دريسنج", "Dressing rooms", [["badya", "assets/projects/badya/dressing.webp"], ["fayoum", "assets/projects/fayoum/dressing.webp"], ["october", "assets/projects/october/wardrobe.webp"]]], ["tv", "وحدات شاشة", "TV units", [["zahraa-maadi", "assets/projects/zahraa-maadi/01.webp"], ["masrawya", "assets/projects/masrawya/04.webp"], ["alexandria", "assets/projects/alexandria/tv-wall.webp"]]], ["ceilings", "أسقف وإضاءة", "Ceilings & lighting", [["khamayel", "assets/projects/khamayel/02.webp"], ["banha", "assets/projects/banha/03.webp"], ["zahraa-maadi", "assets/projects/zahraa-maadi/03.webp"], ["andalus", "assets/projects/andalus/03.webp"]]], ["partitions", "برتيشن وتجاليد", "Partitions & cladding", [["andalus", "assets/projects/andalus/01.webp"], ["shamaliyat", "assets/projects/shamaliyat/02.webp"], ["maadi", "assets/projects/maadi/06.webp"], ["banha", "assets/projects/banha/01.webp"]]]];
let IC='all',FAV=[];try{FAV=JSON.parse(localStorage.getItem('abd-fav')||'[]')}catch(e){}
R.inspiration=()=>PH(T('مركز الإلهام','Inspiration'),T('صور حقيقية من مشروعاتنا. احفظ اللي عجبك وابعته لفريق التصميم.','Real photos from our projects. Save what you like and send it to our designers.'))+`<section><div class="w"><div class="chips" id="ichips">${ichips()}</div><div class="ins" id="igrid">${igrid()}</div><div class="btns" style="margin-top:32px" id="ishare">${ishare()}</div></div></section>`;
const ichips=()=>[['all','الكل','All'],...INS].map(c=>`<button class="chip" data-ic="${c[0]}" aria-pressed="${IC===c[0]}">${T(c[1],c[2])}</button>`).join('');
const igrid=()=>INS.filter(c=>IC==='all'||c[0]===IC).flatMap(c=>c[3].map((q,j)=>({id:c[0]+'-'+(j+1),c,j,q,p:PRJ.find(p=>p.id===q[0])}))).map(x=>`<figure><a href="#project-${x.q[0]}"><img src="${x.q[1]}" alt="${T(x.c[1],x.c[2])}، ${L(x.p.n)}" loading="lazy"></a><figcaption><span>${T(x.c[1],x.c[2])} · ${L(x.p.n)}</span><button class="fav" data-fav="${x.id}" aria-pressed="${FAV.includes(x.id)}" aria-label="${T('حفظ','Save')}">♡</button></figcaption></figure>`).join('');
const ishare=()=>FAV.length?`<a class="b" target="_blank" rel="noopener" href="${wa(T('الأفكار اللي عجبتني من مركز الإلهام: ','Ideas I saved from Inspiration: ')+FAV.join(', '))}">${T(`ابعت المفضلة (${FAV.length}) لفريق التصميم`,`Send ${FAV.length} saved ideas to the design team`)}</a>`:`<p class="mut">${T('اضغط ♡ على أي فكرة عشان تحفظها.','Tap ♡ on any idea to save it.')}</p>`;



R.contact=()=>PH(T('تواصل معنا','Contact us'),T('واتساب أو تليفون، أو زورنا في المقر بالمقطم.','WhatsApp, phone, or visit us in Mokattam.'))+`<section><div class="w g2"><div><h2>${T('كلمنا','Talk to us')}</h2><p class="lead">${T('واتساب وتليفون','WhatsApp & phone')}:</p>${phones()}<h3 style="margin-top:28px">${T('المقر','Office')}</h3><p>${L(CFG.addr)}<br>${L(CFG.hours)}</p><div class="btns"><a class="b o" href="${esc(CFG.map)}" target="_blank" rel="noopener">${T('افتح الموقع على الخريطة','Open in Google Maps')}</a><a class="b" href="#book">${T('احجز معاينة هندسية','Book a site visit')}</a></div></div><div id="qf">${quickForm()}</div></div></section>`;

/* Booking wizard */
let B={s:0,name:'',cc:'+20',phone:'',email:'',unit:'apt',area:'',zone:'',state:'brick',svc:'finish',budget:'',recv:'',date:'',notes:'',like:''};
const BS=[T('بياناتك','Your details'),T('الوحدة','The unit'),T('المعاينة','The visit'),T('المراجعة','Review')];
R.book=()=>PH(T('احجز معاينة هندسية','Book a site visit'),T('4 خطوات، وفي الآخر الطلب بيتبعت على واتساب وفريق المبيعات يأكد معاك الموعد.','Four steps, then the request goes out on WhatsApp and our sales team confirms the time.'))+`<section><div class="w" style="max-width:860px" id="bookb">${bookBody()}</div></section>`;
function bookBody(){
 const s=B.s,SVS={finish:['تشطيب','Finishing'],design:['تصميم','Design'],turnkey:['تشطيب وفرش','Finishing + furnishing'],reno:['تجديد','Renovation'],sup:['إشراف هندسي','Supervision']};
 const lk=B.like&&PRJ.find(p=>p.id===B.like);
 let h=`<form class="wiz" id="bform" novalidate><div class="bar">${BS.map((_,j)=>`<i class="${j<=s?'on':''}"></i>`).join('')}</div><h2 style="font-size:26px">${BS[s]}</h2>${lk?`<p class="offer">${T('المشروع اللي عجبك','Project you liked')}: <b>${esc(L(lk.n))}</b></p>`:''}`;
 if(s===0)h+=`<div class="f"><label for="b-name">${T('الاسم','Name')}</label><input id="b-name" data-b="name" value="${esc(B.name)}" autocomplete="name"></div><div class="fr" style="grid-template-columns:110px 1fr"><div class="f"><label for="b-cc">${T('الكود','Code')}</label><select id="b-cc" data-b="cc" dir="ltr">${['+20','+966','+971','+965','+974','+973','+968','+1','+44','+49'].map(c=>`<option ${c===B.cc?'selected':''}>${c}</option>`).join('')}</select></div><div class="f"><label for="b-phone">${T('الموبايل / واتساب','Mobile / WhatsApp')}</label><input id="b-phone" data-b="phone" type="tel" dir="ltr" value="${esc(B.phone)}" autocomplete="tel-national"></div></div><div class="f"><label for="b-email">${T('البريد الإلكتروني (اختياري)','Email (optional)')}</label><input id="b-email" data-b="email" type="email" dir="ltr" value="${esc(B.email)}"></div>`;
 if(s===1)h+=`<div class="fr"><div class="f"><label for="b-unit">${T('نوع الوحدة','Unit type')}</label><select id="b-unit" data-b="unit">${Object.entries(CFG.unit).map(([k,o])=>`<option value="${k}" ${k===B.unit?'selected':''}>${L(o.n)}</option>`).join('')}</select></div><div class="f"><label for="b-area">${T('المساحة م²','Area m²')}</label><input id="b-area" data-b="area" inputmode="numeric" maxlength="5" value="${esc(B.area)}"></div><div class="f"><label for="b-zone">${T('المنطقة والكمبوند','Area & compound')}</label><input id="b-zone" data-b="zone" value="${esc(B.zone)}"></div><div class="f"><label for="b-state">${T('حالة الوحدة','Condition')}</label><select id="b-state" data-b="state">${Object.entries(CFG.state).map(([k,o])=>`<option value="${k}" ${k===B.state?'selected':''}>${L(o.n)}</option>`).join('')}</select></div><div class="f"><label for="b-svc">${T('الخدمة المطلوبة','Service')}</label><select id="b-svc" data-b="svc">${Object.entries(SVS).map(([k,o])=>`<option value="${k}" ${k===B.svc?'selected':''}>${L(o)}</option>`).join('')}</select></div><div class="f"><label for="b-budget">${T('الميزانية التقريبية','Approximate budget')}</label><select id="b-budget" data-b="budget">${budOpts(B.budget)}</select></div><div class="f"><label for="b-recv">${T('موعد استلام الوحدة','Unit handover date')}</label><input id="b-recv" data-b="recv" type="month" value="${esc(B.recv)}"></div></div>`;
 if(s===2)h+=`<div class="f"><label for="b-date">${T('الموعد المفضل للمعاينة','Preferred visit date')}</label><input id="b-date" data-b="date" type="date" value="${esc(B.date)}"></div><p class="note">${T('الـLayout أو صور وفيديو الوحدة: ابعتهم في نفس محادثة واتساب بعد الإرسال.','Layout, photos or video of the unit: attach them in the same WhatsApp chat after sending.')}</p><div class="f"><label for="b-notes">${T('ملاحظات','Notes')}</label><textarea id="b-notes" data-b="notes">${esc(B.notes)}</textarea></div>`;
 if(s===3)h+=`<table><tbody>${[[T('الاسم','Name'),B.name],[T('الموبايل','Mobile'),B.cc+' '+B.phone],[T('الوحدة','Unit'),L(CFG.unit[B.unit].n)+(B.area?' — '+B.area+' m²':'')],[T('المنطقة','Location'),B.zone||'—'],[T('الحالة','Condition'),L(CFG.state[B.state].n)],[T('الخدمة','Service'),L(SVS[B.svc])],[T('الميزانية','Budget'),B.budget||'—'],[T('موعد المعاينة المفضل','Preferred visit'),B.date||'—']].map(r=>`<tr><td>${r[0]}</td><td><b>${esc(r[1])}</b></td></tr>`).join('')}</tbody></table><div class="offer" style="margin-top:20px;display:block"><b>${T('رسوم المعاينة','Site-visit fee')}</b><p style="margin:6px 0 0">${T('فريق المبيعات بيبلغك بيها حسب منطقتك، وبترجعلك كاملة عند التعاقد. الموعد بيتثبت بعد ما نأكده معاك.','Our sales team tells you the fee for your area, and it is fully refunded when you contract. The visit is final once we confirm it.')}</p></div>`;
 h+=`<p class="err" id="berr" hidden></p><div class="btns" style="margin-top:8px">${s?`<button type="button" class="b o" data-act="bback">${T('رجوع','Back')}</button>`:''}<button class="b">${s<3?T('التالي','Next'):T('ابعت الطلب على واتساب','Send it on WhatsApp')}</button></div></form>`;
 return h;
}
function done(id,msg,extra=''){waHit();window.open(wa(msg),'_blank','noopener');return `<div class="ok"><span>${T('رقم طلبك','Your request number')}</span><div class="rq">${id}</div><p><b>${T('فاضل خطوة واحدة: دوس إرسال في واتساب.','One step left: press send in WhatsApp.')}</b></p><p>${T('الرسالة مكتوبة وجاهزة. أول ما توصلنا، فريق المبيعات هيرد عليك لتأكيد التفاصيل والموعد. لو واتساب مفتحش، دوس الزرار.','The message is ready. Once it reaches us, our sales team replies to confirm the details and time. If WhatsApp did not open, use the button.')}</p><div class="btns"><a class="b" target="_blank" rel="noopener" href="${wa(msg)}">${T('افتح واتساب وابعت الطلب','Open WhatsApp and send')}</a>${extra}</div></div>`}

/* ===== Router: كل صفحة ليها عنوان ثابت (/projects/maadi/)، والروابط القديمة (#packages) لسه شغالة ===== */
let ROUTE='home';
const ANCHOR={quick:'/#quick',supervision:'/packages/#supervision',portal:'/contact/'};
const pathOf=r=>!r||r==='home'?'/':ANCHOR[r]||(r.startsWith('project-')?'/projects/'+r.slice(8)+'/':'/'+r+'/');
const routeOf=p=>{p=p.replace(/index\.html$/,'').replace(/^\/|\/$/g,'');if(!p)return 'home';if(p.startsWith('projects/')){const id=p.slice(9);return PRJ.some(x=>x.id===id)?'project-'+id:null}return R[p]?p:null};
const lk=html=>html.replace(/href="#([^"]*)"/g,(_,r)=>`href="${pathOf(r)}"`);
const META={
 home:['تصميم داخلي وتشطيبات متكاملة في القاهرة','Interior Design & Turnkey Finishing in Cairo','تصميم وتشطيب وفرش متكامل: تصميم 2D و3D، تنفيذ بإشراف هندسي، وأثاث من مصنعنا. باقات من 8,000 ج.م للمتر، ومقايسة بند بند قبل التعاقد.'],
 services:['خدمات التصميم والتشطيب والإشراف الهندسي','Our services','تصميم 2D و3D، تشطيب شقق وفيلات، إشراف هندسي، وتشطيب وفرش متكامل بأثاث من مصنعنا.'],
 projects:['سابقة أعمال التشطيب بالصور والفيديو','Our projects','17 مشروع تشطيب وفرش منفذ في القاهرة والمحافظات، بالصور والفيديو والمنطقة ومستوى الباقة.'],
 packages:['أسعار باقات التشطيب للمتر المربع','Finishing packages & prices','أسعار باقات التشطيب: Medium بـ 8,000، Premium بـ 11,500، Diamond بـ 15,500، وLuxury بـ 20,700 ج.م للمتر، بمواصفات كل بند ومقارنة كاملة.'],
 calculator:['حاسبة تكلفة التشطيب','Finishing cost calculator','احسب تكلفة تشطيب أو تصميم أو فرش وحدتك حسب المساحة ومستوى التشطيب وحالة الوحدة.'],
 testimonials:['آراء عملاء التشطيب بالفيديو','Client testimonials','عملاء من الإسكندرية والمنصورة والمعادي والفيوم وباديا وكفر الشيخ بيحكوا تجربتهم بالفيديو.'],
 abroad:['تشطيب شقتك في مصر وأنت مسافر','Finish your home in Egypt from abroad','للمصريين بالخارج: اجتماعات أونلاين، اعتماد خامات عن بُعد، تقارير مصورة، ودفعات مرتبطة بمراحل التنفيذ.'],
 contact:['العنوان وأرقام التواصل','Contact us','المقطم، شارع 9 بجوار الركن الرياضي، المول الجديد رقم 7971. السبت للخميس من 10 الصبح لـ 8 بالليل.'],
 about:['من نحن','About us','عبد الرحمن بكر ديزاينز: +10 سنين خبرة، +500 وحدة، و+40 مهندس ومتخصص، ومصنع أثاث تابع للمجموعة.'],
 process:['مراحل التشطيب خطوة بخطوة','Our process','17 خطوة من أول مكالمة للتسليم وخدمة ما بعد البيع.'],
 warranty:['ضمان التشطيب والسباكة والكهرباء','Warranty','ضمانات مكتوبة: سنة على التشطيب و25 سنة على المواسير وأسلاك السويدي المشمولة، وطلب الصيانة على واتساب.'],
 gallery:['معرض التصاميم','Design gallery','تصاميم داخلية كاملة سلمناها لعملائنا في أكتوبر والتجمع والمعادي وزايد وباديا والعاصمة الإدارية.'],
 finalfile:['الملف النهائي للعميل','Final client file','شكل الملف اللي بيستلمه العميل في آخر المشروع: كل مرحلة وكل خامة وكل اعتماد.'],
 inspiration:['أفكار ديكور من مشروعات منفذة','Inspiration','صور حقيقية لريسبشن ومطابخ وغرف نوم وحمامات من مشروعاتنا المنفذة.'],
 quiz:['اكتشف ذوقك في الديكور','Style quiz','8 أسئلة سريعة تحدد ذوقك، وتبعت النتيجة لفريق التصميم.'],
 book:['احجز معاينة هندسية','Book a site visit','احجز معاينة هندسية لوحدتك. قيمة المعاينة بترجعلك كاملة عند التعاقد.']};
function metaOf(r){
 if(r.startsWith('project-')){const x=PRJ.find(p=>p.id===r.slice(8));return {t:(AR?'تشطيب '+L(x.n)+' بالصور':L(x.n)),d:L(x.desc),img:x.media[0].src}}
 const m=META[r]||META.home;return {t:T(m[0],m[1]),d:m[2]}}
const titleOf=r=>metaOf(r).t+T(' | عبد الرحمن بكر ديزاينز',' | Abdelrahman Bakr Designs');
const page=r=>lk(r.startsWith('project-')?projectPage(r.slice(8)):R[r]());
window.__ssr=r=>({html:page(r),title:titleOf(r),...metaOf(r)});window.__routes=()=>[...Object.keys(META),...PRJ.map(p=>'project-'+p.id)];
function go(){
 const h=ROUTE;
 $('#app').innerHTML=page(h);document.documentElement.classList.remove('hr');
 document.querySelectorAll('[data-r]').forEach(a=>a.toggleAttribute('aria-current',a.dataset.r===h||(h.startsWith('project-')&&a.dataset.r==='projects')));
 document.title=titleOf(h);
 $('#drawer').classList.remove('on');$('#more')?.classList.remove('on');
 const at=location.hash.slice(1);if(at&&document.getElementById(at))document.getElementById(at).scrollIntoView();else scrollTo(0,0);
 counters();heroSlides();
}
function visit(url,replace){
 const u=new URL(url,location.origin),r=routeOf(u.pathname);if(!r){location.href=url;return}
 history[replace?'replaceState':'pushState'](null,'',u.pathname+u.search+u.hash);ROUTE=r;go();
}
/* رابط قديم زي /#packages أو /#project-badya بيتحول لصفحته */
const fromHash=()=>{const h=location.hash.slice(1);if(!h||document.getElementById(h))return false;if(ANCHOR[h]||R[h]||h.startsWith('project-')){visit(pathOf(h),true);return true}return false};
function boot(){
 ROUTE=document.documentElement.dataset.page||routeOf(location.pathname)||'home';
 chrome();if(!fromHash())go();
 addEventListener('popstate',()=>{const r=routeOf(location.pathname);if(!r)return;if(r===ROUTE&&location.hash){fromHash();return}ROUTE=r;go()});
 document.addEventListener('click',e=>{
  const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
  const u=new URL(a.href);if(u.origin!==location.origin||!routeOf(u.pathname))return;
  e.preventDefault();visit(u.pathname+u.hash);
 });
}
var heroT=null;
function heroSlides(){
 clearInterval(heroT);heroT=null;
 const box=$('#heroSlides');if(!box)return;
 const imgs=[...box.querySelectorAll('img')];
 const dots=$('#heroDots');
 if(imgs.length<2||!dots)return;
 const hydrate=()=>imgs.forEach(im=>{if(!im.getAttribute('src')&&im.dataset.src)im.src=im.dataset.src});
 dots.innerHTML=imgs.map((_,i)=>`<button type="button" aria-label="${i+1}" aria-current="${i===0?'true':'false'}"></button>`).join('');
 const btns=[...dots.children];
 let i=0;
 const show=k=>{i=(k+imgs.length)%imgs.length;imgs.forEach((im,j)=>{if(j===i&&!im.getAttribute('src')&&im.dataset.src)im.src=im.dataset.src;im.classList.toggle('on',j===i)});btns.forEach((b,j)=>b.setAttribute('aria-current',j===i?'true':'false'))};
 const rm=matchMedia('(prefers-reduced-motion:reduce)');
 const restart=()=>{clearInterval(heroT);heroT=null;if(!rm.matches)heroT=setInterval(()=>show(i+1),5000)};
 btns.forEach((b,j)=>b.addEventListener('click',()=>{show(j);restart()}));
 if(rm.addEventListener)rm.addEventListener('change',restart);
 if(document.readyState==='complete')hydrate();else addEventListener('load',hydrate,{once:true});
 restart();
}
function counters(){
 const els=document.querySelectorAll('[data-count]');if(!els.length)return;
 const run=e=>{const to=+e.dataset.count,suf=e.dataset.suf,t0=performance.now(),d=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1400;const step=t=>{const k=d?Math.min(1,(t-t0)/d):1;e.textContent=suf+n(to*(1-(1-k)**3));if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)};
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){run(x.target);io.unobserve(x.target)}}),{threshold:.4});
 els.forEach(e=>io.observe(e));
}
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};

/* ===== Events ===== */
$('#lang').onclick=()=>{AR=!AR;try{localStorage.setItem('abd-lang',AR?'ar':'en')}catch(e){}chrome();go()};
$('#burger').onclick=()=>$('#drawer').classList.toggle('on');
addEventListener('resize',()=>{clearTimeout(window.__nvT);window.__nvT=setTimeout(()=>window.__renderNav&&window.__renderNav(),150)});
document.addEventListener('click',e=>{
 const t=e.target.closest('button,a');if(!t){$('#more')?.classList.remove('on');return}
 if(t.id==='moreb'){const m=$('#more');m.classList.toggle('on');t.setAttribute('aria-expanded',m.classList.contains('on'));return}
 if(t.dataset.f){F[t.dataset.f]=t.dataset.v;$('#filt').innerHTML=filters();$('#plist').innerHTML=plist();return}
 if(t.dataset.lvl){C.level=t.dataset.lvl;save('abd-calc',C)}
 if(t.dataset.like){B.like=t.dataset.like;B.s=0}
 if(t.dataset.svcbook){B.svc=({design:'design','2d':'design','3d':'design',turnkey:'turnkey',supervision:'sup',renovation:'reno'})[t.dataset.svcbook]||'finish'}
 if(t.dataset.abroad){B.cc='+966';B.notes=T('عميل مقيم بالخارج — اجتماع أونلاين','Client abroad — online meeting')}
 if(t.dataset.from==='calc'){Object.assign(B,{unit:C.unit,area:C.area,zone:C.zone,state:C.state,recv:C.recv,s:0})}
 if(t.dataset.svc){e.preventDefault();visit('/services/');document.getElementById('svc-'+t.dataset.svc)?.scrollIntoView();return}
 if(t.dataset.q){const q=QS[Q.i];Q.a[q.k]=t.dataset.q;Q.i++;$('#quizb').innerHTML=quizBody();$('#quizb').scrollIntoView({block:'nearest'});return}
 if(t.dataset.pkgtop!==undefined){e.preventDefault();document.getElementById('pkg-list')?.scrollIntoView({behavior:'smooth',block:'start'});return}
 const a=t.dataset.act;
 if(a==='qback'){Q.i--;$('#quizb').innerHTML=quizBody()}
 if(a==='qreset'){Q={i:0,a:{}};$('#quizb').innerHTML=quizBody()}
 if(a==='bback'){B.s--;$('#bookb').innerHTML=bookBody()}
 if(a==='copycalc'){const r=calc();navigator.clipboard?.writeText(`${L(CFG.unit[C.unit].n)} ${r.a} m² — ${L(CFG.levels[C.level].n)}: ${n(r.lo)} – ${n(r.hi)} EGP`).then(()=>{t.textContent=T('اتنسخت','Copied')}).catch(()=>{t.textContent=T('النسخ مش متاح هنا','Copy not available here')})}
 if(t.dataset.ic){IC=t.dataset.ic;$('#ichips').innerHTML=ichips();$('#igrid').innerHTML=igrid()}
 if(t.dataset.fav){const id=t.dataset.fav;FAV=FAV.includes(id)?FAV.filter(x=>x!==id):[...FAV,id];save('abd-fav',FAV);t.setAttribute('aria-pressed',FAV.includes(id));$('#ishare').innerHTML=ishare()}
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.dataset.ba!==undefined){t.parentElement.style.setProperty('--p',t.value+'%');return}
 if(t.dataset.c){C[t.dataset.c]=t.value;save('abd-calc',C);const full=ROUTE==='calculator';$('#calcR').innerHTML=calcRes(full);return}
 if(t.dataset.b){B[t.dataset.b]=dig2(t)}
});
document.addEventListener('change',e=>{if(e.target.dataset.c){C[e.target.dataset.c]=e.target.value;save('abd-calc',C);$('#calcR').innerHTML=calcRes(ROUTE==='calculator')}});
const phoneOk=v=>/^[0-9+\s-]{8,16}$/.test(dig(v).trim());
const dig2=el=>['phone','area'].includes(el.dataset.b)?dig(el.value):el.value;
document.addEventListener('submit',e=>{
 e.preventDefault();const f=e.target,id=rq();
 if(f.id==='qform'){const nm=$('#q-name').value.trim(),ph=dig($('#q-phone').value);if(!nm||!phoneOk(ph)){$('#qerr').hidden=false;$('#qerr').textContent=T('اكتب الاسم ورقم موبايل صحيح.','Enter your name and a valid mobile number.');return}
  f.parentElement.innerHTML=done(id,`${T('طلب معاينة','Site-visit request')} ${id}\n${nm} — ${ph}\n${L(CFG.unit[$('#q-unit').value].n)} ${dig($('#q-area').value)||'—'} m²${$('#q-budget').value?'\n'+T('الميزانية','Budget')+': '+$('#q-budget').value:''}`,`<a class="b o" href="#book">${T('كمّل بيانات الوحدة','Add unit details')}</a>`);B.name=nm;B.phone=ph;return}
 if(f.id==='mform'){const nm=$('#m-name').value.trim(),ph=dig($('#m-phone').value),ds=$('#m-desc').value.trim();if(!nm||!phoneOk(ph)||!ds){$('#merr').hidden=false;$('#merr').textContent=T('الاسم والموبايل ووصف المشكلة مطلوبين.','Name, mobile and a description are required.');return}
  const mid=id.replace('ABD','MNT');$('#mtf').innerHTML=done(mid,`${T('طلب صيانة','Maintenance request')} ${mid}\n${nm} — ${ph}\n${$('#m-proj').value}\n${ds}`);return}
 if(f.id==='bform'){
  f.querySelectorAll('[data-b]').forEach(el=>{if(el.dataset.b&&el.value!==undefined)B[el.dataset.b]=dig2(el)});
  const err=m=>{$('#berr').hidden=false;$('#berr').textContent=m};
  if(B.s===0&&(!B.name.trim()||!phoneOk(B.phone)))return err(T('اكتب الاسم ورقم موبايل صحيح.','Enter your name and a valid mobile number.'));
  if(B.s===1&&!(+B.area>0))return err(T('اكتب مساحة الوحدة.','Enter the unit area.'));
  if(B.s<3){B.s++;$('#bookb').innerHTML=bookBody();$('#bookb').scrollIntoView({block:'start'});return}
  const lk=B.like&&PRJ.find(p=>p.id===B.like);
  const SVL={finish:T('تشطيب','Finishing'),design:T('تصميم','Design'),turnkey:T('تشطيب وفرش','Finishing + furnishing'),reno:T('تجديد','Renovation'),sup:T('إشراف هندسي','Supervision')};
  const msg=[`${T('طلب معاينة','Site-visit request')} ${id}`,`${B.name} — ${B.cc} ${B.phone}${B.email?' — '+B.email:''}`,`${L(CFG.unit[B.unit].n)} ${B.area} m² — ${B.zone} — ${L(CFG.state[B.state].n)}`,`${T('الخدمة','Service')}: ${SVL[B.svc]||B.svc}${B.budget?' — '+T('الميزانية','Budget')+': '+B.budget:''}`,B.recv?T('استلام الوحدة: ','Handover: ')+B.recv:'',B.date?T('المعاينة المفضلة: ','Preferred visit: ')+B.date:'',lk?T('المشروع اللي عجبه: ','Liked project: ')+L(lk.n):'',B.notes].filter(Boolean).join('\n');
  $('#bookb').innerHTML=done(id,msg);B={...B,s:0,like:''};
 }
});

boot();
}
