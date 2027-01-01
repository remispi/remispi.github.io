/*
  All text except the projects. Any value left as null shows a visible TODO.
  Wrap words in **two stars** to highlight them in blue.
*/

const NAME = "Rémi Paillaud-Iwabuchi";

/* Shown under the name on the Japanese page. */
const JAPANESE_NAME = "岩渕怜深";

/* Same in every language. cv is a link or a file name, such as "cv.pdf". */
const CONTACT = {
  email: "remi.tft@gmail.com",
  github: "https://github.com/remispi",
  twitch: "https://www.twitch.tv/justremikun",
  youtube: "https://www.youtube.com/@JustRemikun",
  youtubeJapanese: "https://www.youtube.com/@remikun",
  cv: "cv.pdf",
};

const TEXT = {
  en: {
    metaDescription: "Portfolio of Rémi Paillaud-Iwabuchi, aka JustRemikun: computer science, streaming and creative work.",
    aka: "aka JustRemikun",
    roles: "computer scientist / streamer / creator",
    languageSwitch: "Language",
    months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],

    currently: "currently...",
    timelineButton: "See my timeline",
    currentlyItems: [
      "studying AI at ECE Paris",
      "streaming consistently",
      "working on projects",
    ],

    prompt: "Click a row below ↓",
    type: "Type",
    typePrefix: "Type: ",
    year: "Date",
    contactRow: "Contact / CV",
    openProject: "Open the project",

    aboutHeading: "About",
    bio: [
      "Hi, I'm Rémi.",
      "I'm a **computer scientist** and a third-year (B3) student in **AI at ECE Paris**.",
      "I speak French, English and Japanese.",
    ],

    educationHeading: "Education",
    education: [
      { years: "2024-09/", school: "ECE Paris", detail: "computing and AI" },
      { years: "2021-09/2023-11", school: "University of Aberdeen", detail: "electrical and electronic engineering" },
      { years: "2017-10/2021-06", school: "Imperial College London", detail: "electrical and electronic engineering" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", detail: "Baccalauréat S" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", detail: "" },
      { years: "2012-09/2015-07", school: "Japanese School (WJLS)", detail: "" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", detail: "" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", detail: "" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", detail: "" },
      { years: "2001-07/2005-07", school: "Kanamecho Nursery School", detail: "Toshima, Tokyo" },
    ],

    servicesHeading: "What I do",
    services: [
      { mark: "</>", title: "Computer science", items: "Full-stack · Web apps · UX/UI · Computer vision" },
      { mark: "►", title: "Content", items: "Twitch · YouTube · Novel writing" },
      { mark: "Aあ", title: "Languages", items: "French · English · Japanese" },
    ],

    skillsHeading: "Skills",
    skills: [
      { mark: "{}", title: "Languages", items: "Python · C++ · Java · C# / .NET · TypeScript · JavaScript · PHP / Symfony · Rust · SQL / PostgreSQL · HTML / CSS" },
      { mark: "□", title: "Web and apps", items: "Node.js · React / Electron · Tauri · WinUI 3" },
      { mark: "∴", title: "AI", items: "Local LLMs (llama.cpp) · LLM agents / MCP · AI evaluation · PyTorch · scikit-learn · Speech-to-text" },
      { mark: "#", title: "Tools and methods", items: "Git · Test automation (Playwright) · FFmpeg / video processing · LaTeX · Database design · System integration · Performance optimisation" },
      { mark: "+", title: "Working style", items: "Curiosity · Commitment · Effort · Fast learning · System design · Requirements analysis · Rigour · Problem solving · Project leadership · Cross-cultural collaboration" },
    ],

    availableHeading: "Available",
    available: ["for an internship from April 2027", "for a full-time job from September 2027"],

    contact: { email: "Email", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube (Japanese vlogs)", cv: "CV (PDF)" },

    todo: "TODO: ",
    todoLabels: {
      title: "title",
      type: "type",
      year: "year",
      link: "link",
      description: "description",
      item: "add an item",
      japaneseName: "name in Japanese",
    },
  },

  fr: {
    metaDescription: "Portfolio de Rémi Paillaud-Iwabuchi, alias JustRemikun : informatique, streaming et création.",
    aka: "alias JustRemikun",
    roles: "informatique / streaming / création",
    languageSwitch: "Langue",
    months: ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."],

    currently: "en ce moment...",
    timelineButton: "Voir ma frise chronologique",
    currentlyItems: [
      "études d'IA à l'ECE Paris",
      "streams réguliers",
      "travail sur mes projets",
    ],

    prompt: "Cliquez ci-dessous ↓",
    type: "Type",
    typePrefix: "Type : ",
    year: "Date",
    contactRow: "Contact / CV",
    openProject: "Voir le projet",

    aboutHeading: "À propos",
    bio: [
      "Bonjour, moi, c'est Rémi.",
      "**Scientifique en informatique**, je suis en B3 **IA à l'ECE Paris**.",
      "Je parle français, anglais et japonais.",
    ],

    educationHeading: "Formation",
    education: [
      { years: "2024-09/", school: "ECE Paris", detail: "informatique et IA" },
      { years: "2021-09/2023-11", school: "University of Aberdeen", detail: "génie électrique et électronique" },
      { years: "2017-10/2021-06", school: "Imperial College London", detail: "génie électrique et électronique" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", detail: "baccalauréat S" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", detail: "" },
      { years: "2012-09/2015-07", school: "École japonaise (WJLS)", detail: "" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", detail: "" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", detail: "" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", detail: "" },
      { years: "2001-07/2005-07", school: "École maternelle Kanamecho", detail: "Toshima, Tokyo" },
    ],

    servicesHeading: "Ce que je fais",
    services: [
      { mark: "</>", title: "Informatique", items: "Full-stack · Applis web · UX/UI · Vision par ordinateur" },
      { mark: "►", title: "Création de contenu", items: "Twitch · YouTube · Écriture de roman" },
      { mark: "Aあ", title: "Langues", items: "Français · Anglais · Japonais" },
    ],

    skillsHeading: "Compétences",
    skills: [
      { mark: "{}", title: "Langages", items: "Python · C++ · Java · C# / .NET · TypeScript · JavaScript · PHP / Symfony · Rust · SQL / PostgreSQL · HTML / CSS" },
      { mark: "□", title: "Web et applis", items: "Node.js · React / Electron · Tauri · WinUI 3" },
      { mark: "∴", title: "IA", items: "LLM locaux (llama.cpp) · Agents LLM / MCP · Évaluation d'IA · PyTorch · scikit-learn · Reconnaissance vocale" },
      { mark: "#", title: "Outils et méthodes", items: "Git · Tests automatisés (Playwright) · FFmpeg / traitement vidéo · LaTeX · Conception de bases de données · Intégration de systèmes · Optimisation des performances" },
      { mark: "+", title: "Savoir-être et méthode", items: "Curiosité · Engagement · Sens de l'effort · Apprentissage rapide · Conception de systèmes · Analyse des besoins · Rigueur · Résolution de problèmes · Gestion de projet · Collaboration interculturelle" },
    ],

    availableHeading: "Disponibilité",
    available: ["pour un stage à partir d'avril 2027", "pour un emploi à temps plein à partir de septembre 2027"],

    contact: { email: "E-mail", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube (vlogs en japonais)", cv: "CV (PDF, en anglais)" },

    todo: "TODO : ",
    todoLabels: {
      title: "titre",
      type: "type",
      year: "année",
      link: "lien",
      description: "description",
      item: "ajouter un élément",
      japaneseName: "nom en japonais",
    },
  },

  ja: {
    metaDescription: "Rémi Paillaud-Iwabuchi（JustRemikun）のポートフォリオ。コンピュータサイエンス、配信、創作活動をご紹介します。",
    aka: "活動名：JustRemikun",
    roles: "コンピュータサイエンティスト / 配信者 / クリエイター",
    languageSwitch: "言語",
    months: ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"],

    currently: "現在...",
    timelineButton: "年表を見る",
    currentlyItems: [
      "ECE ParisでAIを勉強中",
      "定期的に配信中",
      "プロジェクトに取り組み中",
    ],

    prompt: "下の項目をクリック ↓",
    type: "種類",
    typePrefix: "種類：",
    year: "時期",
    contactRow: "連絡先 / 履歴書",
    openProject: "プロジェクトを見る",

    aboutHeading: "自己紹介",
    bio: [
      "はじめまして、Rémiと申します。",
      "**コンピュータサイエンティスト**として活動しながら、**ECE Paris**の学部3年でAIを専攻しています。",
      "フランス語・英語・日本語を話します。",
    ],

    educationHeading: "学歴",
    education: [
      { years: "2024-09/", school: "ECE Paris", detail: "情報工学・AI" },
      { years: "2021-09/2023-11", school: "アバディーン大学", detail: "電気電子工学" },
      { years: "2017-10/2021-06", school: "インペリアル・カレッジ・ロンドン", detail: "電気電子工学" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", detail: "バカロレアS（理系）" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", detail: "" },
      { years: "2012-09/2015-07", school: "日本語学校（WJLS）", detail: "" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", detail: "" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", detail: "" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", detail: "" },
      { years: "2001-07/2005-07", school: "要町の保育園", detail: "東京都豊島区" },
    ],

    servicesHeading: "活動内容",
    services: [
      { mark: "</>", title: "コンピュータサイエンス", items: "フルスタック · Webアプリ · UX/UI · コンピュータビジョン" },
      { mark: "►", title: "コンテンツ制作", items: "Twitch · YouTube · 小説執筆" },
      { mark: "Aあ", title: "言語", items: "フランス語 · 英語 · 日本語" },
    ],

    skillsHeading: "スキル",
    skills: [
      { mark: "{}", title: "プログラミング言語", items: "Python · C++ · Java · C# / .NET · TypeScript · JavaScript · PHP / Symfony · Rust · SQL / PostgreSQL · HTML / CSS" },
      { mark: "□", title: "Web・アプリ", items: "Node.js · React / Electron · Tauri · WinUI 3" },
      { mark: "∴", title: "AI", items: "ローカルLLM（llama.cpp） · LLMエージェント / MCP · AI評価 · PyTorch · scikit-learn · 音声認識" },
      { mark: "#", title: "ツール・手法", items: "Git · テスト自動化（Playwright） · FFmpeg / 動画処理 · LaTeX · データベース設計 · システム統合 · パフォーマンス最適化" },
      { mark: "+", title: "強み", items: "好奇心 · 責任感 · 努力 · 習得の速さ · システム設計 · 要件分析 · 正確さ · 問題解決 · プロジェクトの統率 · 異文化間の協働" },
    ],

    availableHeading: "求職中",
    available: ["インターンシップ：2027年4月から", "正社員：2027年9月から"],

    contact: { email: "メール", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube（日本語Vlog）", cv: "履歴書（PDF・英語）" },

    todo: "TODO：",
    todoLabels: {
      title: "タイトル",
      type: "種類",
      year: "年",
      link: "リンク",
      description: "説明",
      item: "項目を追加",
      japaneseName: "氏名の日本語表記",
    },
  },
};
