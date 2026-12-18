/*
 * Mobile apps shown in the "Apps" section.
 * Add one object per app. Every field except `name` is optional.
 *
 * {
 *   name:  { en: "My App", ar: "تطبيقي" },
 *   desc:  { en: "What it does in one line.", ar: "وصف قصير للتطبيق." },
 *   icon:  "assets/img/apps/my-app.png",      // square image, 512x512 is ideal
 *   tech:  ["Flutter", "Firebase"],
 *   playStore: "https://play.google.com/store/apps/details?id=com.example.app",
 *   appStore:  "https://apps.apple.com/app/id000000000",
 *   github:    "https://github.com/ahmed-hassan-salem/my-app"
 * }
 *
 * While this list is empty the section shows a "coming soon" card.
 */
window.APPS = [
  {
    name: { en: "PDF Manager", ar: "مدير ملفات PDF" },
    desc: { en: "All-in-one PDF tools: view, scan, merge, split, compress, secure and convert PDFs. Files are processed on your device.",
            ar: "كل أدوات PDF في تطبيق واحد: العرض والمسح الضوئي والدمج والتقسيم والضغط والحماية والتحويل. تتم معالجة الملفات على جهازك." },
    tech: ["Flutter"],
    playStore: "https://play.google.com/store/apps/details?id=com.icode.pdf_manager"
  },
  {
    name: { en: "Age Calculator", ar: "حاسبة العمر" },
    desc: { en: "Your exact age in years, months and days, plus historical events that happened on your birthday.",
            ar: "عمرك بدقة بالسنوات والشهور والأيام، مع أحداث تاريخية وقعت في يوم ميلادك." },
    tech: ["Flutter", "AdMob"],
    playStore: "https://play.google.com/store/apps/details?id=world.thecoder.agecalculator"
  },
  {
    name: { en: "Complete Bus", ar: "أتوبيس كومبليت" },
    desc: { en: "The classic paper word game, on mobile. One phone hosts a room and friends join over the same Wi-Fi or hotspot, with no internet or sign-up needed.",
            ar: "لعبة الورقة والقلم الشهيرة على الموبايل. موبايل واحد ينشئ الغرفة والباقي ينضمون عبر نفس شبكة Wi-Fi أو نقطة الاتصال، بدون إنترنت أو تسجيل." },
    tech: ["Flutter", "AdMob"],
    playStore: "https://play.google.com/store/apps/details?id=com.aslogic.atobiscomplete"
  }
];

/* Channel links. Leave a value empty to hide its icon. */
window.SITE = {
  youtube: "https://www.youtube.com/@ahmedsalemthecoder"
};
