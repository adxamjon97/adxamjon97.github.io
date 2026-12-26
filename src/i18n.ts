export type Lang = "uz" | "ru" | "en";
export type Triple = [uz: string, ru: string, en: string];

export const langs: { code: Lang; short: string; name: string }[] = [
  { code: "ru", short: "Ру", name: "Русский" },
  { code: "en", short: "En", name: "English" },
  { code: "uz", short: "Öz", name: "Özbekça" },
];
export const defaultLang: Lang = "ru";
const column: Record<Lang, number> = { uz: 0, ru: 1, en: 2 };
export const pick = (lang: Lang) => (t: Triple) => t[column[lang]];

const toolsSlug: Record<Lang, string> = { uz: "nimada-ishlayman", ru: "instrumenty", en: "tools" };
export const homeUrl = (lang: Lang) => (lang === defaultLang ? "/" : `/${lang}/`);
export const toolsUrl = (lang: Lang) => `${homeUrl(lang)}${toolsSlug[lang]}/`;

export const ui = {
  projects: ["Loyihalar", "Проекты", "Projects"],
  views: ["Qaraşlarim", "Принципы", "Principles"],
  tools: ["Nimada işlayman", "Чем я пользуюсь", "What I use"],
  toolsLead: [
    "Işim tayanadigan, boşqalar yaratgan dastur va texnologiyalar: bu nima, nima uçun işlataman va litsenziyasi qanday. Özimning loyihalarim “Loyihalar” bölimida.",
    "Чужие программы и технологии, на которых держится моя работа: что это, для чего беру и на какой лицензии. Мои собственные проекты лежат в разделе «Проекты».",
    "Programs and technologies made by others that my work relies on: what each one is, what I use it for and its licence. My own projects are under “Projects”.",
  ],
  catalog: ["Katalog", "Каталог", "Catalog"],
  search: ["Katalogdan qidiriş", "Поиск по каталогу", "Search the catalog"],
  section: ["Bölim", "Раздел", "Section"],
  all: ["Hammasi", "Все", "All"],
  licence: ["Litsenziya", "Лицензия", "Licence"],
  /** Plural forms as in Intl.PluralRules: one|few|many|other. */
  entries: ["# ta yozuv|||# ta yozuv", "# запись|# записи|# записей|# записи", "# entry|||# entries"],
  found: ["# / @", "# из @", "# of @"],
  nothing: ["Bu sörov böyiça heç narsa topilmadi:", "Ничего не найдено по запросу:", "Nothing found for:"],
  reset: ["Qidiruvni tozalaş", "Сбросить поиск", "Clear the search"],
  logos: [
    "Logotiplar öz egalariga tegişli va faqat dasturlarni bildiriş uçun körsatilgan.",
    "Логотипы принадлежат их владельцам и показаны только для обозначения программ.",
    "The logos belong to their owners and are shown only to identify the programs.",
  ],
  logoCredits: [
    "Bir qism belgilar Simple Icons töplamidan, ranglari özgartirilgan. Alohida litsenziyali belgilar:",
    "Часть значков взята из набора Simple Icons, цвета изменены. Значки со своей лицензией:",
    "Some icons come from Simple Icons, with colours changed. Icons under their own licence:",
  ],
  title: ["1C va Rust uçun oçiq dasturlar", "Открытые программы для 1С и Rust", "Open tools for 1C and Rust"],
  intro: [
    "Men Adxamjonman, dasturçiman. 1C bilan işlaydiganlar va Rust dasturçilari uçun vositalar yozaman va ularni GitHub’da oçiq rivojlantiraman.",
    "Я Адхамжон, программист. Пишу инструменты для тех, кто работает с 1С, и для разработчиков на Rust и открыто развиваю их на GitHub.",
    "I am Adxamjon, a programmer. I write tools for people who work with 1C and for Rust developers, and I build them in the open on GitHub.",
  ],
  articles: ["Yozganlarim", "Статьи", "Articles"],
  articlesNote: ["", "Статьи на узбекском.", "The articles are in Uzbek."],
  earlier: ["Avvalgi işlarim", "Прежние работы", "Earlier work"],
  photo: ["Adxamjonning surati", "Фото Адхамжона", "Photo of Adxamjon"],
  window: ["oynasi", "окно программы", "window"],
  langs: ["Til", "Язык", "Language"],
  menu: ["Asosiy menyu", "Главное меню", "Main menu"],
  skip: ["Matnga ötiş", "Перейти к тексту", "Skip to content"],
  back: ["Boş sahifa", "На главную", "Home page"],
  missing: ["Bunday sahifa yöq", "Такой страницы нет", "There is no such page"],
} satisfies Record<string, Triple>;

export const footer: Triple = [
  'Savol yoki taklif bölsa, <a href="https://t.me/Great_Master0">Telegram</a>da yozing. Kodlar <a href="https://github.com/adxamjon97">GitHub</a>da.',
  'Вопросы и предложения пишите в <a href="https://t.me/Great_Master0">Telegram</a>. Код лежит на <a href="https://github.com/adxamjon97">GitHub</a>.',
  'Questions and ideas are welcome on <a href="https://t.me/Great_Master0">Telegram</a>. The code is on <a href="https://github.com/adxamjon97">GitHub</a>.',
];

export interface Project { repo: string; name: string; text: Triple; stack: Triple; shot?: "studio" | "registr" }
export const projects: Project[] = [
  {
    repo: "1studio", name: "1Studio", shot: "studio",
    text: [
      "1C bilan işlaş uçun bitta dastur: bazalar, relizlar, cf/cfe/epf/erf konverteri va BSL kodini tekşiriş. 1C platformasi şart emas.",
      "Одна программа для работы с 1С: базы, релизы, конвертер cf/cfe/epf/erf и проверка кода BSL. Платформа 1С не обязательна.",
      "One program for 1C work: infobases, releases, a cf/cfe/epf/erf converter and BSL code checks. The 1C platform is not required.",
    ],
    stack: ["Rust, egui. Windows va Linux", "Rust, egui. Windows и Linux", "Rust, egui. Windows and Linux"],
  },
  {
    repo: "registr", name: "Registr", shot: "registr",
    text: [
      "1C konfiguratsiyalarini 1C platformasisiz işga tuşiradi. Hozirça prototip: haqiqiy hisob-kitob uçun tayyor emas.",
      "Запускает конфигурации 1С без платформы 1С. Пока это прототип: для настоящего учёта он не готов.",
      "Runs 1C configurations without the 1C platform. A prototype for now: not ready for real accounting.",
    ],
    stack: ["Rust, SQLite, PostgreSQL", "Rust, SQLite, PostgreSQL", "Rust, SQLite, PostgreSQL"],
  },
  {
    repo: "weft", name: "Weft",
    text: [
      "Rust uçun interfeys tili: QML kabi yoziladi, bitta kiçik dasturga yiğiladi.",
      "Язык интерфейсов для Rust: пишется как QML, собирается в одну небольшую программу.",
      "A UI language for Rust: written like QML, compiled to one small program.",
    ],
    stack: ["Rust, wgpu", "Rust, wgpu", "Rust, wgpu"],
  },
  {
    repo: "algo-skill", name: "algo-skill",
    text: ["Claude’ga algoritmni ölçov asosida tanlaşni örgatadi.", "Учит Claude выбирать алгоритм по замерам.", "Teaches Claude to choose an algorithm by measurement."],
    stack: ["Rust, C, C++, Go, assembler", "Rust, C, C++, Go, ассемблер", "Rust, C, C++, Go, assembly"],
  },
  {
    repo: "ui-catalog", name: "UI Catalog",
    text: ["egui dasturlari uçun ön ikkita tayyor interfeys uslubi.", "Двенадцать готовых стилей интерфейса для программ на egui.", "Twelve ready interface styles for egui apps."],
    stack: ["Rust, egui", "Rust, egui", "Rust, egui"],
  },
];

export const views: { color: string; title: Triple; text: Triple }[] = [
  {
    color: "amber",
    title: ["Avval bilim, keyin kod", "Сначала знания, потом код", "Knowledge first, then code"],
    text: ["Yangi işni mavzuni örganişdan boşlayman va topganlarimni yozib boraman.", "Новую работу начинаю с изучения темы и записываю то, что узнал.", "I start new work by studying the subject, and I write down what I find."],
  },
  {
    color: "teal",
    title: ["Tezlik ölçanadi", "Скорость измеряется", "Speed is measured"],
    text: ["“Tezroq” degan gap ölçov bilan keladi. Tasdiqlanmagan ğoyani ham oçiq yozaman.", "Слово «быстрее» идёт вместе с замером. Идеи, которые не подтвердились, тоже записываю открыто.", "The word “faster” comes with a measurement. Ideas that did not work out are written down too."],
  },
  {
    color: "violet",
    title: ["Tayyori bölsa, qaytadan yozmayman", "Готовое не переписываю", "I do not rewrite what exists"],
    text: ["Yaxşi oçiq yeçimni olaman, yetmagan joyini özim qöşaman.", "Беру хорошее открытое решение и добавляю то, чего в нём не хватает.", "I take a good open solution and add what is missing."],
  },
  {
    color: "blue",
    title: ["Dastur yengil bölsin", "Программа должна быть лёгкой", "Programs should be light"],
    text: ["Bitta fayl, ortiqça örnatişsiz, internetsiz ham işlaydi.", "Один файл, без лишней установки, работает и без интернета.", "One file, nothing extra to install, works offline too."],
  },
  {
    color: "pink",
    title: ["Oçiq işlayman", "Работаю открыто", "I work in the open"],
    text: ["Kod, xatolar va rejalar GitHub’da körinib turadi.", "Код, ошибки и планы видны на GitHub.", "Code, mistakes and plans are visible on GitHub."],
  },
];

export const earlier: { repo: string; name: string; text: Triple }[] = [
  { repo: "english-dictionary", name: "English dictionary", text: ["Ingliz tili luğati, PWA", "Словарь английского языка, PWA", "A dictionary of English, PWA"] },
  { repo: "text-search", name: "Text search", text: ["PDF fayllar içidan matn qidiriş", "Поиск текста в файлах PDF", "Text search in PDF files"] },
];
