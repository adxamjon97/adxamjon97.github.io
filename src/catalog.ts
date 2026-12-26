import type { Triple } from "./i18n";

/** logo: a file in public/logos, or the letters to show when the project has no logo of its own. */
export interface Item { name: string | Triple; url: string; logo: string; text: Triple; licence: string | Triple; dark?: true }
export interface Section { title: Triple; group?: Triple; items: Item[] }

const mitOrApache: Triple = ["MIT yoki Apache 2.0", "MIT или Apache 2.0", "MIT or Apache 2.0"];
const commercial: Triple = ["tijoriy", "коммерческая", "commercial"];
const ai: Triple = ["Sunʼiy intellekt", "Искусственный интеллект", "Artificial intelligence"];

export const catalog: Section[] = [
  {
    title: ["Tillar", "Языки", "Languages"],
    items: [
      { name: "Rust", url: "https://www.rust-lang.org/", logo: "rust.svg", licence: mitOrApache, text: ["Asosiy til, hamma oçiq loyihalarim şunda", "Основной язык, на нём все мои открытые проекты", "My main language, all my open projects use it"] },
      { name: "Python", url: "https://www.python.org/", logo: "python.svg", licence: "PSF", text: ["Skriptlar va avtomatlaştiriş", "Скрипты и автоматизация", "Scripts and automation"] },
    ],
  },
  {
    title: ["1C", "1С", "1C"],
    items: [
      { name: ["1C:Enterprise", "1С:Предприятие", "1C:Enterprise"], url: "https://v8.1c.ru/", logo: "1C", licence: commercial, text: ["Men konfiguratsiya va kengaytmalar yozadigan platforma", "Платформа, для которой я пишу конфигурации и расширения", "The platform I write configurations and extensions for"] },
      { name: "OneScript", url: "http://oscript.io/", logo: "onescript.png", licence: "MPL 2.0", text: ["1C tilidagi skriptlar platformasiz: yiğiş va tekşiriş", "Скрипты на языке 1С без платформы: сборка и проверки", "Scripts in the 1C language without the platform: builds and checks"] },
      { name: "BSL Language Server", url: "https://1c-syntax.github.io/bsl-language-server/", logo: "bslls.png", licence: "LGPL 3.0", text: ["BSL kodini tekşiriş", "Проверка кода BSL", "BSL code checks"] },
      { name: "Vanessa Runner", url: "https://github.com/vanessa-opensource/vanessa-runner", logo: "VR", licence: "MPL 2.0", text: ["1C’ni buyruqlar satridan işga tuşiriş", "Запуск 1С из командной строки", "Runs 1C from the command line"] },
      { name: "Vanessa Automation", url: "https://pr-mex.github.io/vanessa-automation/dev/", logo: "vanessa.png", licence: "BSD", text: ["Formalarning ssenariy testlari", "Сценарные тесты форм", "Scenario tests for forms"] },
      { name: "Coverage41C", url: "https://github.com/1c-syntax/Coverage41C", logo: "41", licence: "LGPL 3.0", text: ["1C kodining testlar bilan qoplaniş darajasi", "Покрытие кода 1С тестами", "Test coverage of 1C code"] },
      { name: ["1C universal vositalari", "Универсальные инструменты 1С", "Universal tools for 1C"], url: "https://github.com/cpr1c/tools_ui_1c", logo: "toolsui.png", licence: "GPL 3.0", text: ["Boşqariladigan formalar uçun konsol va muharrirlar", "Консоли и редакторы для управляемых форм", "Consoles and editors for managed forms"] },
    ],
  },
  {
    title: ["Interfeys", "Интерфейс", "Interface"],
    items: [
      { name: "egui", url: "https://www.egui.rs/", logo: "egui.svg", licence: mitOrApache, text: ["1Studio va UI Catalog oynalari", "Окна 1Studio и UI Catalog", "The windows of 1Studio and UI Catalog"] },
      { name: "wgpu", url: "https://wgpu.rs/", logo: "wgpu.png", licence: mitOrApache, text: ["Weft’dagi grafika", "Графика в Weft", "Graphics in Weft"] },
    ],
  },
  {
    title: ["Maʼlumotlar bazasi", "Базы данных", "Databases"],
    items: [
      { name: "SQLite", url: "https://www.sqlite.org/", logo: "sqlite.svg", licence: ["jamoat mulki", "общественное достояние", "public domain"], text: ["Registr maʼlumotlari bitta faylda", "Хранилище Registr в одном файле", "Registr storage in one file"] },
      { name: "PostgreSQL", url: "https://www.postgresql.org/", logo: "postgresql.svg", licence: "PostgreSQL", text: ["Registr maʼlumotlari serverda", "Серверное хранилище Registr", "Registr storage on a server"] },
      { name: "ClickHouse", url: "https://clickhouse.com/", logo: "clickhouse.svg", dark: true, licence: "Apache 2.0", text: ["Katta jadvallarda sörov tezligini ölçaş", "Замеры запросов на больших таблицах", "Query measurements on large tables"] },
      { name: "DBeaver", url: "https://dbeaver.io/", logo: "dbeaver.svg", licence: "Apache 2.0", text: ["Jadvallarni köriş va qölda sörov yoziş", "Просмотр таблиц и запросы вручную", "Browsing tables and writing queries by hand"] },
    ],
  },
  {
    title: ["Kompyuter", "Компьютер", "Computer"],
    items: [
      { name: "Arch Linux", url: "https://archlinux.org/", logo: "archlinux.svg", licence: ["erkin litsenziyalar", "свободные лицензии", "free licences"], text: ["Asosiy tizim", "Основная система", "My main system"] },
      { name: "KDE Plasma", url: "https://kde.org/plasma-desktop/", logo: "kdeplasma.svg", licence: "LGPL", text: ["Iş stoli", "Рабочий стол", "Desktop"] },
      { name: "Alacritty", url: "https://alacritty.org/", logo: "alacritty.svg", licence: mitOrApache, text: ["Terminal", "Терминал", "Terminal"] },
      { name: "RScode", url: "https://rscode.app/", logo: "rscode.png", licence: "Apache 2.0", text: ["Asosiy kod muharriri: Rust’dagi Visual Studio Code", "Основной редактор кода: Visual Studio Code на Rust", "My main code editor: Visual Studio Code in Rust"] },
      { name: "Firefox", url: "https://www.firefox.com/", logo: "firefox.svg", licence: "MPL 2.0", text: ["Brauzer", "Браузер", "Browser"] },
      { name: "Obsidian", url: "https://obsidian.md/", logo: "obsidian.svg", licence: ["yopiq, bepul", "закрытая, бесплатно", "proprietary, free to use"], text: ["Eslatmalar", "Заметки", "Notes"] },
    ],
  },
  {
    title: ["Yiğiş va çiqariş", "Сборка и выпуск", "Build and release"],
    items: [
      { name: "Git", url: "https://git-scm.com/", logo: "git.svg", licence: "GPL 2.0", text: ["Hamma loyihalar kodining tarixi", "История кода всех проектов", "The code history of every project"] },
      { name: "Jenkins", url: "https://www.jenkins.io/", logo: "jenkins.svg", licence: "MIT", text: ["Yopiq loyihalarni tekşiriş", "Проверки закрытых проектов", "Checks for private projects"] },
      { name: "Docker", url: "https://www.docker.com/", logo: "docker.svg", licence: "Apache 2.0", text: ["Sinov muhitlari", "Тестовые среды", "Test environments"] },
      { name: "Podman", url: "https://podman.io/", logo: "podman.svg", licence: "Apache 2.0", text: ["Administrator huquqisiz konteynerlar", "Контейнеры без прав администратора", "Containers without administrator rights"] },
      { name: "Nix", url: "https://nixos.org/", logo: "nixos.svg", licence: "LGPL 2.1", text: ["Bir xil yiğiş muhiti", "Одинаковая среда сборки", "A reproducible build environment"] },
    ],
  },
  {
    title: ["Dizayn va video", "Дизайн и видео", "Design and video"],
    items: [
      { name: "Inkscape", url: "https://inkscape.org/", logo: "inkscape.svg", licence: "GPL", text: ["Logotip va ikonkalar", "Логотипы и иконки", "Logos and icons"] },
      { name: "Blender", url: "https://www.blender.org/", logo: "blender.svg", licence: "GPL", text: ["3D sahnalar", "3D-сцены", "3D scenes"] },
      { name: "HyperFrames", url: "https://hyperframes.studio/", logo: "hyperframes.svg", licence: "Apache 2.0", text: ["Koddan qisqa videolar", "Короткие видео из кода", "Short videos made from code"] },
      { name: "FFmpeg", url: "https://ffmpeg.org/", logo: "ffmpeg.svg", licence: ["LGPL yoki GPL", "LGPL или GPL", "LGPL or GPL"], text: ["Video va ovozga işlov beriş", "Обработка видео и звука", "Video and sound processing"] },
    ],
  },
  {
    group: ai,
    title: ["SI: dastur va platformalar", "ИИ: программы и платформы", "AI: programs and platforms"],
    items: [
      { name: "Claude Code", url: "https://claude.com/claude-code", logo: "claudecode.svg", licence: commercial, text: ["Kod, tekşiruv va izlanişda yordamçi", "Помощник в коде, проверке и исследованиях", "Helps me write, check and research"] },
      { name: "OpenCode", url: "https://opencode.ai/", logo: "opencode.svg", licence: "MIT", text: ["Oçiq kodli dasturlaş agenti", "Агент для кода с открытым исходным кодом", "An open-source coding agent"] },
      { name: "Cursor", url: "https://cursor.com/", logo: "cursor.svg", licence: commercial, text: ["SI bilan işlaydigan kod muharriri", "Редактор кода с ИИ", "A code editor with AI"] },
      { name: "Unsloth", url: "https://unsloth.ai/", logo: "unsloth.png", licence: "Apache 2.0", text: ["Modellarni qöşimça örgatiş va işga tuşiriş", "Дообучение и запуск моделей", "Fine-tuning and running models"] },
      { name: "ComfyUI", url: "https://www.comfy.org/", logo: "CU", licence: "GPL 3.0", text: ["Rasm yaratiş sxemalari", "Схемы генерации изображений", "Image generation workflows"] },
      { name: "Hugging Face", url: "https://huggingface.co/", logo: "huggingface.svg", licence: ["har bir modelda alohida", "у каждой модели своя", "set by each model"], text: ["Oçiq modellarni şu yerdan olaman", "Откуда беру открытые модели", "Where I get open models"] },
    ],
  },
  {
    group: ai,
    title: ["SI: dvijoklar", "ИИ: движки", "AI: engines"],
    items: [
      { name: "llama.cpp", url: "https://llama.app/", logo: "llama.svg", licence: "MIT", text: ["Til modellari öz kompyuterimda", "Языковые модели на своём компьютере", "Language models on my own computer"] },
      { name: "PolyStrata", url: "https://github.com/simplexai-labs/PolyStrata", logo: "polystrata.svg", licence: "MIT", text: ["MoE modellar: noutbukimda sekundiga 112 token", "MoE-модели: 112 токенов в секунду на моём ноутбуке", "MoE models: 112 tokens per second on my laptop"] },
      { name: "faster-whisper", url: "https://github.com/SYSTRAN/faster-whisper", logo: "fw", licence: "MIT", text: ["Nutqni taniş", "Распознавание речи", "Speech recognition"] },
      { name: "PyTorch", url: "https://pytorch.org/", logo: "pytorch.svg", licence: "BSD", text: ["Nutq sintezi uçun asos", "Основа для синтеза речи", "The base for speech synthesis"] },
    ],
  },
  {
    group: ai,
    title: ["SI: lokal modellar", "ИИ: локальные модели", "AI: local models"],
    items: [
      { name: "Qwen4-35B-A3B", url: "https://huggingface.co/Qwen/Qwen4-35B-A3B", logo: "qwen.svg", licence: "Apache 2.0", text: ["Dvijoklar tezligini ölçaş", "Замеры движков", "Engine measurements"] },
      { name: "RubaiSTT v2", url: "https://huggingface.co/islomov/rubaistt_v2_medium", logo: "R", licence: "Apache 2.0", text: ["Özbekça nutqni matnga aylantiriş", "Узбекская речь в текст", "Uzbek speech to text"] },
      { name: "Silero", url: "https://github.com/snakers4/silero-models", logo: "S", licence: ["CC BY-NC-SA 4.0, notijoriy", "CC BY-NC-SA 4.0, некоммерческая", "CC BY-NC-SA 4.0, non-commercial"], text: ["Özbekça va rusça ovozlaştiriş", "Озвучивание на узбекском и русском", "Speech in Uzbek and Russian"] },
    ],
  },
  {
    group: ai,
    title: ["SI: MCP serverlar", "ИИ: серверы MCP", "AI: MCP servers"],
    items: [
      { name: "Model Context Protocol", url: "https://modelcontextprotocol.io/", logo: "modelcontextprotocol.svg", licence: "Apache 2.0, MIT", text: ["SI dasturlarga ulanadigan protokol", "Протокол, по которому ИИ подключается к программам", "The protocol that connects AI to programs"] },
      { name: "mcp-1c", url: "https://github.com/feenlace/mcp-1c", logo: "mcp1c.svg", licence: "MIT", text: ["SI 1C konfiguratsiyasining tuzilişini köradi", "ИИ видит устройство конфигурации 1С", "Shows AI the structure of a 1C configuration"] },
      { name: "bsl-context", url: "https://github.com/Regsorm/bsl-context", logo: "bc", licence: "MIT", text: ["1C platformasi metodlari maʼlumotnomasi", "Справочник методов платформы 1С", "A reference of 1C platform methods"] },
      { name: "rlm-tools-bsl", url: "https://github.com/Dach-Coin/rlm-tools-bsl", logo: "rt", licence: "MIT", text: ["Katta 1C konfiguratsiyalarini tahlil qiliş", "Анализ больших конфигураций 1С", "Analysis of large 1C configurations"] },
      { name: "CodeGraph", url: "https://github.com/colbymchenry/codegraph", logo: "codegraph.svg", licence: "MIT", text: ["Kod xaritasi: nima nimani çaqiradi", "Карта кода: кто что вызывает", "A code map: what calls what"] },
      { name: "graphify", url: "https://github.com/Graphify-Labs/graphify", logo: "graphify.svg", licence: "Apache 2.0", text: ["Kod va hujjatlar böyiça bilimlar grafi", "Граф знаний по коду и документам", "A knowledge graph of code and documents"] },
      { name: "Playwright MCP", url: "https://github.com/microsoft/playwright-mcp", logo: "P", licence: "Apache 2.0", text: ["SI brauzerni boşqaradi", "ИИ управляет браузером", "Lets AI drive a browser"] },
      { name: "MCP for Blender", url: "https://www.mcp-for-blender.com/", logo: "blendermcp.svg", licence: "GPL 3.0", text: ["SI 3D sahnalar quradi", "ИИ строит 3D-сцены", "Lets AI build 3D scenes"] },
    ],
  },
  {
    group: ai,
    title: ["SI: könikma va plaginlar", "ИИ: навыки и плагины", "AI: skills and plugins"],
    items: [
      { name: "cc-1c-skills", url: "https://github.com/Nikolay-Shirokov/cc-1c-skills", logo: "cc", licence: "MIT", text: ["1C kompanovka sxemalari, maketlar, formalar va rollar", "Схемы компоновки, макеты, формы и роли 1С", "1C report schemas, templates, forms and roles"] },
      { name: "1c-ai-dev-env", url: "https://github.com/Pradushkoai/1c-ai-dev-env", logo: "ai", licence: "MIT", text: ["1C kodini tekşiriş uçun bilimlar bazasi", "База знаний для проверки кода 1С", "A knowledge base for 1C code review"] },
      { name: "v8std", url: "https://v8std.ru/", logo: "v8std.png", licence: "CC0", text: ["1C’da dasturlaş standartlari", "Стандарты разработки 1С", "1C development standards"] },
      { name: "UI/UX Pro Max", url: "https://www.uupm.cc/", logo: "UI", licence: "MIT", text: ["Interfeys qoidalari va namunalari", "Правила и примеры интерфейсов", "Interface rules and examples"] },
      { name: "Everything Claude Code", url: "https://ecc.tools/", logo: "ecc.svg", licence: "MIT", text: ["Turli til va vazifalar uçun könikmalar", "Навыки для разных языков и задач", "Skills for many languages and tasks"] },
      { name: "logo-design", url: "https://github.com/kaankiziltug/logo-design-skill", logo: "LD", licence: "MIT", text: ["Logotip va ikonkalar", "Логотипы и иконки", "Logos and icons"] },
      { name: "watch-video", url: "https://github.com/khou/watch-video", logo: "W", licence: "MIT", text: ["SI video köradi: matn va kadrlar", "ИИ смотрит видео: текст и кадры", "Lets AI watch a video: text and frames"] },
    ],
  },
];
