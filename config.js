/* ============================================================
   ملف الإعدادات — ده الملف الوحيد اللي هتعدّل فيه.
   ============================================================ */
window.CFG = {

  /* 1) إعدادات Firebase: هتنسخها من موقع Firebase (الدليل بيشرح فين) */
  firebase: {
    apiKey: "AIzaSyBiN1Zhs3s6Ukcp0GnveriX1rMv6cOBzlM",
    authDomain: "rehlet-elkhedma.firebaseapp.com",
    projectId: "rehlet-elkhedma",
    storageBucket: "rehlet-elkhedma.firebasestorage.app",
    messagingSenderId: "392303665519",
    appId: "1:392303665519:web:3a2c390b1ccc8e1ed8889a"
  },


  /* 2) إيميل Gmail بتاعك (الأدمن الوحيد) */
  adminEmail: "michaelzaki77@gmail.com",

  /* 3) أول أسبوع بيتقترح عليك في لوحة الأدمن (تاريخ يوم الجمعة) */
  startDate: "2026-12-04",

  /* 4) أسماء المعايير الأربعة (تقدر تغيّرها بعدين من لوحة الأدمن) */
  criteria: ["التحضير", "الافتقاد", "القداس", "قبل 10:45"],

  /* 5) المحطات الـ12 والنقط المطلوبة لكل محطة (تتغير بعدين من لوحة الأدمن) */
  stations: [
    { n: "أنطاكية",   t: 4 },
    { n: "قبرص",      t: 8 },
    { n: "غلاطية",    t: 12 },
    { n: "ترواس",     t: 16 },
    { n: "فيلبي",     t: 20 },
    { n: "تسالونيكي", t: 24 },
    { n: "بيرية",     t: 28 },
    { n: "أثينا",     t: 32 },
    { n: "كورنثوس",   t: 36 },
    { n: "أفسس",      t: 40 },
    { n: "مالطة",     t: 44 },
    { n: "روما",      t: 48 }
  ],

  /* 6) الخدام: g = m (ولد) أو f (بنت)، model = شكل الشخصية (0 إلى 3)،
        color = لون الهدوم والشريط، bow = لون الفيونكة (للبنات موديل 0 بس) */
  servants: [
    { id: "m1", name: "مينا جمال",  g: "m", model: 0, color: "#2e86c1" },
    { id: "m2", name: "مينا جورج",  g: "m", model: 1, color: "#27ae60" },
    { id: "m3", name: "مينا زكي",   g: "m", model: 2, color: "#e67e22" },
    { id: "f1", name: "مارينا",     g: "f", model: 0, color: "#e84a7f", bow: "#d6403a" },
    { id: "f2", name: "ماربيل",     g: "f", model: 0, color: "#16a085", bow: "#ffd84a" },
    { id: "f3", name: "ميروب",      g: "f", model: 0, color: "#8e44ad", bow: "#2e86c1" },
    { id: "f4", name: "مريهان",     g: "f", model: 1, color: "#c0392b" },
    { id: "f5", name: "هبة",        g: "f", model: 2, color: "#3f51b5" }
  ]
};
