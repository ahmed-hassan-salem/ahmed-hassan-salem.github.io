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
    desc: { en: "View, organize and manage your PDF files in one place.",
            ar: "عرض ملفات PDF وتنظيمها وإدارتها في مكان واحد." },
    tech: ["Flutter"]
    // playStore: "https://play.google.com/store/apps/details?id=..."
  },
  {
    name: { en: "Age Calculator", ar: "حاسبة العمر" },
    desc: { en: "Calculates your exact age from any date you enter. No account needed.",
            ar: "تحسب عمرك بدقة من أي تاريخ تدخله، بدون الحاجة إلى حساب." },
    tech: ["Flutter", "AdMob"]
    // playStore: "https://play.google.com/store/apps/details?id=..."
  }
];

/* Channel links. Leave a value empty to hide its icon. */
window.SITE = {
  youtube: ""   // e.g. "https://www.youtube.com/@your-channel"
};
