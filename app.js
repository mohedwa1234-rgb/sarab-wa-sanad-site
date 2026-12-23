const LANGS=[["ar","العربية"],["en","English"],["es","Español"],["fr","Français"],["de","Deutsch"],["pt","Português"],["it","Italiano"],["nl","Nederlands"],["ru","Русский"],["uk","Українська"],["pl","Polski"],["tr","Türkçe"],["fa","فارسی"],["ur","اردو"],["hi","हिन्दी"],["bn","বাংলা"],["id","Bahasa Indonesia"],["ms","Bahasa Melayu"],["zh","中文"],["ja","日本語"],["ko","한국어"],["vi","Tiếng Việt"],["th","ไทย"],["he","עברית"],["el","Ελληνικά"],["sv","Svenska"],["no","Norsk"],["da","Dansk"],["fi","Suomi"],["cs","Čeština"],["ro","Română"],["hu","Magyar"],["sw","Kiswahili"],["am","አማርኛ"],["ps","پښتو"],["ku","Kurdî"],["az","Azərbaycan"],["ka","ქართული"],["hy","Հայերեն"],["sr","Српски"],["hr","Hrvatski"],["bg","Български"],["sk","Slovenčina"],["lt","Lietuvių"],["lv","Latviešu"],["et","Eesti"],["sl","Slovenščina"],["mk","Македонски"],["sq","Shqip"],["tl","Tagalog"],["ta","தமிழ்"],["te","తెలుగు"],["mr","मराठी"],["ne","नेपाली"],["si","සිංහල"],["km","ខ្មែរ"],["my","မြန်မာ"],["lo","ລາວ"],["mn","Монгол"],["kk","Қазақша"],["uz","Oʻzbek"],["tg","Тоҷикӣ"],["ky","Кыргызча"],["be","Беларуская"],["is","Íslenska"],["ga","Gaeilge"],["cy","Cymraeg"],["eu","Euskara"],["ca","Català"],["gl","Galego"],["mt","Malti"],["lb","Lëtzebuergesch"],["af","Afrikaans"],["zu","isiZulu"],["xh","isiXhosa"],["yo","Yorùbá"],["ig","Igbo"],["ha","Hausa"],["so","Soomaali"],["ti","ትግርኛ"],["or","Oromoo"],["sn","chiShona"],["mg","Malagasy"],["ht","Kreyòl"],["la","Latina"],["eo","Esperanto"],["yi","ייִדיש"],["sd","سنڌي"],["ug","ئۇيغۇرچە"],["dv","ދިވެހި"],["ckb","کوردیی ناوەندی"],["prs","دری"]];
const RTL=new Set(["ar","fa","ur","he","ps","ku","yi","sd","ug","dv","ckb","prs"]);
const T={
ar:{brand:"سراب وسند",overline:"حماية أمان كود للشركات",deck:"فريق ستة وكلاء يفحص كود شركتكم كل يوم، ويحكم على كل تقرير قبل تسليمه. البدء فوري: موافقتكم بنقرة واحدة داخل النموذج تكفي، بلا أوراق وبلا انتظار.",cta:"اشترك وابدأ الآن",micro:"الفحص الأول مجاني · تقرير خلال 24 ساعة · دفاعي فقط وبموافقة صاحب الكود",offersTitle:"عرضان واضحان، بلا خلط",scanTag:"فحص واحد فقط — ليس اشتراكاً",scanText:"فحص أمان كود كامل مرة واحدة عبر سوق NEAR، تقرير خاص عربي وإنجليزي خلال 24 ساعة.",scanBtn:"اطلب الفحص الواحد على NEAR",subTag:"حماية شهرية — اشتراك",perMonth:"/شهر",subText:"فحص خفيف يومي للأسرار المتسربة، فحص أسبوعي للتبعيات والصلاحيات، تقرير شهري شامل، وتنبيه فوري عند اكتشاف تسريب. سعر الإطلاق لأول خمسة عملاء ثم 200.",subBtn:"اشترك بالحماية الشهرية",refTitle:"رابطك الخاص، عمولة دائمة 30%",refText:"اكتب جيميلك واحصل مباشرة على رابط خاص بك لا يشبه رابط غيرك. كل شركة تشترك من رابطك تعطيك 30% من اشتراكها طوال بقائها مشتركة، دون حد زمني، تُدفع شهرياً بـ USDC: 27 ثم 60 عن كل عميل.",refLabel:"جيميلك",refBtn:"أنشئ رابطي الخاص",refYours:"رابطك الخاص",copy:"انسخ",refTerms:"الإحالة الذاتية ممنوعة: الشريك طرف مختلف عن العميل، وأول عمولة لكل عميل جديد تُراجع قبل الاستحقاق.",formTitle:"اشترك الآن — دقيقة واحدة",formText:"عبّئ النموذج وموافقتك بنقرة واحدة هي إذنك لنا بفحص مستودعك دفاعياً لحمايته. لا أوراق، لا انتظار، ونبدأ بالفحص الأول المجاني.",company:"اسم الشركة",email:"الإيميل",repo:"رابط المستودع",consent:"أوافق على فحص مستودعي دفاعياً لحمايته، وهذه الموافقة هي إذني.",submit:"ابدأ الاشتراك والفحص المجاني",proofTitle:"أرقام مختبرة، لا مخترعة",p1:"حالة اختبار ناجحة",p2:"حالة نظيفة بصفر إنذار كاذب",p3:"حالة عالية الأثر أُوقفت",p4:"تسليم تقرير الفحص الأول",footer:"سراب وسند · حماية دفاعية بموافقة صاحب الكود بنقرة واحدة",copied:"اننسخ رابطك. حطه بوصف فيديوهاتك.",sent:"انفتح إيميلك جاهزاً للإرسال. ابعته وبنبدأ فوراً."},
en:{brand:"Sarab & Sanad",overline:"Code security protection for companies",deck:"A six-agent team scanning your company code daily and judging every report before delivery. Start instantly: your one-click consent in the form is enough — no paperwork, no waiting.",cta:"Subscribe and start now",micro:"First scan free · report within 24 hours · defensive only, with the code owner's consent",offersTitle:"Two clear offers, no confusion",scanTag:"One scan only — not a subscription",scanText:"One full code security scan via the NEAR market, private Arabic and English report within 24 hours.",scanBtn:"Order the one scan on NEAR",subTag:"Monthly protection — subscription",perMonth:"/month",subText:"Daily light leaked-secret scan, weekly dependencies and permissions check, full monthly report, instant alert on a found leak. Launch price for the first five clients, then 200.",subBtn:"Subscribe to monthly protection",refTitle:"Your own link, permanent 30% commission",refText:"Enter your Gmail and instantly get a personal link unlike anyone else's. Every company subscribing through your link earns you 30% of its subscription for as long as it stays subscribed, no time limit, paid monthly in USDC: 27, then 60, per client.",refLabel:"Your Gmail",refBtn:"Create my personal link",refYours:"Your personal link",copy:"Copy",refTerms:"Self-referral is prohibited: the partner must differ from the client, and the first commission per new client is reviewed before it is payable.",formTitle:"Subscribe now — one minute",formText:"Fill the form and your one-click consent is your permission for us to scan your repository defensively to protect it. No paperwork, no waiting; we start with the free first scan.",company:"Company name",email:"Email",repo:"Repository URL",consent:"I consent to a defensive scan of my repository to protect it; this consent is my permission.",submit:"Start subscription and free scan",proofTitle:"Tested numbers, not invented",p1:"holdout cases passed",p2:"clean cases, zero false alarms",p3:"high-impact cases stopped",p4:"first scan report delivery",footer:"Sarab & Sanad · defensive protection with the code owner's one-click consent",copied:"Your link is copied. Put it in your video descriptions.",sent:"Your email app opened ready to send. Send it and we start immediately."}
};
// Main-heading translations for more languages; body falls back to English.
const EXTRA={
es:{brand:"Sarab & Sanad",cta:"Suscríbete y empieza ahora",refTitle:"Tu enlace propio, comisión permanente del 30%",formTitle:"Suscríbete ahora — un minuto",offersTitle:"Dos ofertas claras"},
fr:{brand:"Sarab & Sanad",cta:"Abonnez-vous et commencez",refTitle:"Votre lien personnel, commission permanente de 30 %",formTitle:"Abonnez-vous — une minute",offersTitle:"Deux offres claires"},
de:{brand:"Sarab & Sanad",cta:"Abonnieren und starten",refTitle:"Ihr eigener Link, dauerhaft 30 % Provision",formTitle:"Jetzt abonnieren — eine Minute",offersTitle:"Zwei klare Angebote"},
tr:{brand:"Sarab & Sanad",cta:"Abone ol ve başla",refTitle:"Kendi bağlantın, kalıcı %30 komisyon",formTitle:"Şimdi abone ol — bir dakika",offersTitle:"İki net teklif"},
ur:{brand:"سراب و سند",cta:"سبسکرائب کریں اور شروع کریں",refTitle:"آپ کا اپنا لنک، مستقل 30% کمیشن",formTitle:"ابھی سبسکرائب کریں — ایک منٹ",offersTitle:"دو واضح پیشکشیں"},
hi:{brand:"Sarab & Sanad",cta:"सदस्यता लें और शुरू करें",refTitle:"आपका अपना लिंक, स्थायी 30% कमीशन",formTitle:"अभी सदस्यता लें — एक मिनट",offersTitle:"दो स्पष्ट ऑफ़र"},
ru:{brand:"Sarab & Sanad",cta:"Подписаться и начать",refTitle:"Ваша ссылка, постоянная комиссия 30%",formTitle:"Подписаться — одна минута",offersTitle:"Два понятных предложения"},
pt:{brand:"Sarab & Sanad",cta:"Assine e comece agora",refTitle:"Seu link próprio, comissão permanente de 30%",formTitle:"Assine agora — um minuto",offersTitle:"Duas ofertas claras"},
id:{brand:"Sarab & Sanad",cta:"Berlangganan dan mulai",refTitle:"Tautan pribadi Anda, komisi permanen 30%",formTitle:"Berlangganan — satu menit",offersTitle:"Dua penawaran jelas"},
zh:{brand:"Sarab & Sanad",cta:"订阅并立即开始",refTitle:"您的专属链接，永久30%佣金",formTitle:"立即订阅 — 一分钟",offersTitle:"两个清晰方案"},
ja:{brand:"Sarab & Sanad",cta:"登録して開始",refTitle:"あなた専用リンク、永久30%報酬",formTitle:"今すぐ登録 — 1分",offersTitle:"明確な2つのプラン"},
fa:{brand:"سراب و سند",cta:"اشتراک و شروع",refTitle:"لینک اختصاصی شما، کمیسیون دائمی ۳۰٪",formTitle:"همین حالا اشتراک — یک دقیقه",offersTitle:"دو پیشنهاد روشن"}
};
let lang=localStorage.getItem("sarab-lang")||"ar";
const sel=document.getElementById("langSelect");
LANGS.forEach(([c,n])=>{const o=document.createElement("option");o.value=c;o.textContent=n;sel.appendChild(o);});
function dict(){return Object.assign({},T.en,T[lang]||{},EXTRA[lang]||{});}
function apply(l){
  lang=l;localStorage.setItem("sarab-lang",l);
  document.documentElement.lang=l;
  document.documentElement.dir=RTL.has(l)?"rtl":"ltr";
  const d=dict();
  document.querySelectorAll("[data-i18n]").forEach(el=>{const k=el.dataset.i18n;if(d[k])el.textContent=d[k];});
  document.getElementById("langToggle").textContent=(l==="ar")?"English":"العربية";
  sel.value=l;
}
document.getElementById("langToggle").onclick=()=>apply(lang==="ar"?"en":"ar");
sel.onchange=()=>apply(sel.value);
apply(lang);

// Referral: deterministic unique code per email. Same email -> same link.
function refCode(email){
  const e=email.trim().toLowerCase();
  const local=(e.split("@")[0]||"partner").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"").slice(0,24)||"partner";
  let h1=0x811c9dc5,h2=0x01000193;
  for(let i=0;i<e.length;i++){h1^=e.charCodeAt(i);h1=Math.imul(h1,0x01000193)>>>0;h2=(Math.imul(h2,31)+e.charCodeAt(i))>>>0;}
  const suffix=(h1.toString(36)+h2.toString(36)).slice(0,8);
  return local+"-"+suffix;
}
const store=JSON.parse(localStorage.getItem("sarab-refs")||"{}");
document.getElementById("refForm").addEventListener("submit",ev=>{
  ev.preventDefault();
  const email=document.getElementById("refEmail").value.trim().toLowerCase();
  if(!store[email]){store[email]=refCode(email);localStorage.setItem("sarab-refs",JSON.stringify(store));}
  const link=location.origin+location.pathname+"?ref="+store[email];
  document.getElementById("refLink").value=link;
  document.getElementById("refOut").hidden=false;
  document.getElementById("copyMsg").textContent="";
});
document.getElementById("copyBtn").onclick=async()=>{
  const v=document.getElementById("refLink").value;
  try{await navigator.clipboard.writeText(v);}catch(_){document.getElementById("refLink").select();document.execCommand("copy");}
  document.getElementById("copyMsg").textContent=dict().copied;
};

// Subscribe: one-click consent form -> prefilled email, no "reply start".
document.getElementById("subForm").addEventListener("submit",ev=>{
  ev.preventDefault();
  const c=document.getElementById("fCompany").value.trim();
  const e=document.getElementById("fEmail").value.trim();
  const r=document.getElementById("fRepo").value.trim();
  const ref=new URLSearchParams(location.search).get("ref")||"";
  const subject=encodeURIComponent("Sarab & Sanad subscription — "+c);
  const body=encodeURIComponent("Company: "+c+"\nEmail: "+e+"\nRepository: "+r+"\nPlan: Monthly protection 90 USDC launch (first scan free)\nReferral: "+ref+"\nConsent: I consent to a defensive scan of my repository to protect it; this consent is my permission.");
  document.getElementById("subMsg").textContent=dict().sent;
  location.href="mailto:mohedwa0594@gmail.com?subject="+subject+"&body="+body;
});
