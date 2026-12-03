# دليل التركيب — رحلة الخدمة (GitHub Pages + Firebase)

الوقت المتوقع: حوالي 30 إلى 40 دقيقة. هتحتاج: حساب GitHub شخصي، وحساب Gmail (هو نفسه الأدمن).

## الجزء 1: GitHub (الموقع نفسه)

1. افتح github.com وادخل بحسابك الشخصي (مش حساب الشغل).
2. اضغط علامة **+** فوق على اليمين، وبعدها **New repository**.
3. اكتب في **Repository name** بالظبط: `rehlet-elkhedma`
4. اختار **Public**.
5. علّم على **Add a README file**.
6. اضغط **Create repository**.
7. جوه المستودع اضغط **Add file** ثم **Upload files**.
8. افتح مجلد `rehlet-elkhedma` اللي على جهازك (بعد ما تفك الضغط)، واسحب **كل اللي جواه** (index.html و css و js و assets و firestore.rules و GUIDE-AR.md) على صفحة GitHub مرة واحدة.
9. استنى لحد ما كل الملفات تظهر، وانزل لتحت واضغط **Commit changes**.
10. روح **Settings** (من فوق) ثم **Pages** (من القايمة اللي على الشمال).
11. تحت **Build and deployment** اختار **Source: Deploy from a branch**، وفي **Branch** اختار `main` و `/ (root)`، واضغط **Save**.
12. استنى دقيقة أو اتنين وارجع لنفس الصفحة، هيظهر لينك فوق: `https://اسم-حسابك.github.io/rehlet-elkhedma/`
13. افتحه. المفروض تلاقي الخريطة بوضع تجريبي (فيه شريط فوق مكتوب فيه "وضع تجريبي").

## الجزء 2: Firebase (قاعدة البيانات وتسجيل دخول الأدمن)

1. افتح console.firebase.google.com وادخل بـ Gmail بتاعك.
2. **Create a project**، الاسم: `rehlet-elkhedma`، ودوس Continue.
3. اقفل **Enable Google Analytics** (مش محتاجينه) ودوس **Create project**.
4. من القايمة اللي على الشمال: **Build** ثم **Firestore Database** ثم **Create database**.
5. اختار الموقع **europe-west1** (مش هتقدر تغيّره بعدين)، واضغط Next.
6. اختار **Start in production mode** واضغط **Create**.
7. افتح تبويب **Rules**، امسح كل اللي مكتوب، والصق محتوى ملف `firestore.rules`.
8. غيّر `PASTE_YOUR_GMAIL_HERE` لإيميلك بالظبط وبحروف صغيرة، واضغط **Publish**.
9. من القايمة: **Build** ثم **Authentication** ثم **Get started**.
10. اختار **Google** من **Sign-in method**، واضغط **Enable**، واختار إيميلك في **Project support email**، واضغط **Save**.
11. روح تبويب **Settings** جوه Authentication، وبعدها **Authorized domains**، واضغط **Add domain** واكتب: `اسم-حسابك.github.io`
12. اضغط علامة الترس جنب **Project Overview**، وبعدها **Project settings**.
13. انزل لحد **Your apps** واضغط علامة الويب `</>`.
14. اسم التطبيق: `rehlet-web`، ومتعلّمش Firebase Hosting، واضغط **Register app**.
15. هيظهرلك كود فيه `firebaseConfig`. انسخ القيم دي: `apiKey` و `authDomain` و `projectId` و `appId`.

## الجزء 3: ربط الموقع بـ Firebase

1. على GitHub افتح الملف `js/config.js` واضغط علامة القلم (Edit).
2. بدّل القيم اللي مكتوب قبلها `PASTE_`:
   - `apiKey` و `authDomain` و `projectId` و `appId` بالقيم اللي نسختها.
   - `adminEmail` بإيميل Gmail بتاعك.
3. اضغط **Commit changes**.
4. استنى دقيقة أو اتنين، وافتح لينك الموقع وعمل Refresh قوي (Ctrl + Shift + R).
5. اختفى شريط "وضع تجريبي"؟ تمام. انزل لتحت واضغط **دخول الأدمن** وسجّل بـ Gmail بتاعك.
6. هيظهرلك زرار ⚙️. دوس عليه وسجّل أول أسبوع.

## لو حصلت مشكلة

- **"الحساب ده مش مسموح له بالتعديل":** الإيميل في `config.js` مختلف عن اللي سجلت بيه.
- **ما بيحفظش:** راجع إن الإيميل في الـRules مكتوب صح، وإن الـRules اتعمل لها Publish.
- **نافذة تسجيل الدخول بتتقفل:** راجع الخطوة 11 في الجزء 2 (Authorized domains).
- **رسالة "تعذّر تحميل البيانات (permission-denied)":** الـRules مش متظبطة (الخطوة 7 و8).
- **التعديل ما ظهرش:** استنى دقيقتين بعد أي Commit، وبعدين Ctrl + Shift + R.
