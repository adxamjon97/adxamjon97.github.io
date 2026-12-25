export type Lang = "uz" | "ru" | "en";
type Triple = [uz: string, ru: string, en: string];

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
  toolsLead: ["Har kuni işlatadigan tillar, dasturlar va tizimlar.", "Языки, программы и системы, с которыми я работаю каждый день.", "The languages, programs and systems I work with every day."],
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

export const tools: { title: Triple; items: [name: string, note: Triple][] }[] = [
  {
    title: ["Tillar", "Языки", "Languages"],
    items: [
      ["Rust", ["asosiy til, hamma oçiq loyihalarim şunda", "основной язык, на нём все мои открытые проекты", "my main language, all my open projects use it"]],
      ["1C (BSL)", ["1C konfiguratsiya va kengaytmalari", "конфигурации и расширения 1С", "1C configurations and extensions"]],
      ["TypeScript, JavaScript", ["veb-sahifalar va içki vositalar", "веб-страницы и внутренние инструменты", "web pages and internal tools"]],
      ["Python", ["skriptlar va avtomatlaştiriş", "скрипты и автоматизация", "scripts and automation"]],
      ["C, C++, Go", ["algoritmlarni ölçaş laboratoriyasi", "лаборатория замеров алгоритмов", "the algorithm benchmark laboratory"]],
    ],
  },
  {
    title: ["Interfeys", "Интерфейс", "Interface"],
    items: [
      ["egui", ["1Studio va UI Catalog", "1Studio и UI Catalog", "1Studio and UI Catalog"]],
      ["Weft", ["özim yozayotgan interfeys tili", "язык интерфейсов, который я пишу сам", "the UI language I am writing"]],
    ],
  },
  {
    title: ["Maʼlumotlar bazasi", "Базы данных", "Databases"],
    items: [
      ["SQLite, PostgreSQL", ["Registr şu ikkisida işlaydi", "на них работает Registr", "Registr runs on these two"]],
      ["ClickHouse", ["katta jadvallarda sörov tezligini ölçaş", "замеры скорости запросов на больших таблицах", "query speed measurements on large tables"]],
    ],
  },
  {
    title: ["Kompyuter", "Компьютер", "Computer"],
    items: [
      ["Arch Linux", ["asosiy tizim, KDE Plasma bilan", "основная система, с KDE Plasma", "my main system, with KDE Plasma"]],
      ["Alacritty, fish", ["terminal", "терминал", "terminal"]],
      ["VS Code, Zed, Neovim", ["kod muharrirlari", "редакторы кода", "code editors"]],
      ["Firefox", ["brauzer", "браузер", "browser"]],
    ],
  },
  {
    title: ["Yiğiş va çiqariş", "Сборка и выпуск", "Build and release"],
    items: [
      ["Git, GitHub Actions", ["tekşiruv va relizlar", "проверки и релизы", "checks and releases"]],
      ["Docker, Podman", ["sinov muhitlari", "тестовые среды", "test environments"]],
      ["Nix", ["bir xil yiğiş muhiti", "одинаковая среда сборки", "a reproducible build environment"]],
    ],
  },
  {
    title: ["Dizayn va eslatmalar", "Дизайн и заметки", "Design and notes"],
    items: [
      ["Inkscape", ["logotip va ikonkalar", "логотипы и иконки", "logos and icons"]],
      ["Blender", ["3D sahnalar", "3D-сцены", "3D scenes"]],
      ["Obsidian", ["eslatmalar", "заметки", "notes"]],
    ],
  },
  {
    title: ["Sunʼiy intellekt", "Искусственный интеллект", "Artificial intelligence"],
    items: [["Claude Code", ["kod yoziş, tekşiriş va izlanişda yordamçi", "помощник в написании кода, проверке и исследованиях", "helps me write, check and research"]]],
  },
];
