/*
  All text except the projects. Any value left as null shows a visible TODO.
  Wrap words in **two stars** to highlight them in blue.
*/

const NAME = "Rémi Paillaud-Iwabuchi";

/* Shown under the name on the Japanese page. */
const JAPANESE_NAME = "岩渕怜深";

/* The same name with its reading, shown once: above the big name on the Japanese page. */
const JAPANESE_NAME_READING = [["岩渕", "いわぶち"], ["怜深", "れみ"]];

/* The main name in a language: 岩渕怜深 in Japanese. */
const mainName = (language) => (language === "ja" && JAPANESE_NAME ? JAPANESE_NAME : NAME);

/* Same in every language, except cv: one file (or link) per language. */
const CONTACT = {
  emailWork: "remi.paillaud@gmail.com",
  emailTft: "remi.tft@gmail.com",
  github: "https://github.com/remispi",
  twitch: "https://www.twitch.tv/justremikun",
  youtube: "https://www.youtube.com/@JustRemikun",
  youtubeJapanese: "https://www.youtube.com/@remikun",
  cv: { en: "cv.pdf", fr: "cv-fr.pdf", ja: "cv-ja.pdf" },
};

/* The value to use for a language, such as the French CV on the French page. */
const contactValue = (key, language) =>
  typeof CONTACT[key] === "object" ? CONTACT[key][language] : CONTACT[key];

const TEXT = {
  en: {
    metaDescription: "Portfolio of Rémi Paillaud-Iwabuchi, aka JustRemikun: computer science, streaming and creative work.",
    aka: "aka JustRemikun, remi.spi",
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
      "I'm a **computer scientist** and a third-year (B3) student in **AI at ECE Paris** with a background in **electrical and electronic engineering**.",
      "I'm a native speaker of **French, English and Japanese**.",
    ],

    educationHeading: "Education",
    education: [
      { years: "2024-09/", school: "ECE Paris", place: "Paris, France", detail: "computing and AI", icon: "images/schools/ece.webp" },
      { years: "2021-09/2023-11", school: "University of Aberdeen", place: "Aberdeen, Scotland, United Kingdom", detail: "electrical and electronic engineering", icon: "images/schools/aberdeen.webp" },
      { years: "2017-10/2021-06", school: "Imperial College London", place: "London, England, United Kingdom", detail: "electrical and electronic engineering", icon: "images/schools/imperial.webp" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", place: "Saint-Germain-en-Laye, France", detail: "Baccalauréat S", icon: "images/schools/institut-notre-dame.webp" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", place: "Bethesda, Maryland, United States", detail: "", icon: "images/schools/bethesda-chevy-chase.webp" },
      { years: "2012-09/2015-07", school: "Japanese School (WJLS)", place: "Bethesda, Maryland, United States", detail: "", icon: "images/schools/wjls.webp" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", place: "Bethesda, Maryland, United States", detail: "", icon: "images/schools/rochambeau.webp" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", place: "Saint-Germain-en-Laye, France", detail: "", icon: "images/schools/lycee-international.webp" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", place: "Saint-Germain-en-Laye, France", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", place: "NYC, New York, United States", detail: "", icon: "images/schools/lfny.webp" },
      { years: "2001-07/2005-07", school: "Kanamecho Nursery School", place: "Tokyo, Japan", detail: "" },
    ],

    servicesHeading: "What I do",
    services: [
      { mark: "</>", title: "Computer science", items: "Full-stack · Web apps · UX/UI · Computer vision" },
      { mark: "►", title: "Content", items: "Twitch · YouTube · Novel writing" },
      { mark: "Aあ", title: "Languages", items: "French · English · Japanese (all native)" },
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

    contact: { emailWork: "Email (work)", emailTft: "Email (TFT and streaming)", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube (Japanese vlogs)", cv: "CV (PDF)" },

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
    aka: "alias JustRemikun, remi.spi",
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
      "**Scientifique en informatique**, je suis en B3 **IA à l'ECE Paris**, avec un parcours en **génie électrique et électronique**.",
      "Trilingue, j'ai trois langues maternelles : **le français, l'anglais et le japonais**.",
    ],

    educationHeading: "Formation",
    education: [
      { years: "2024-09/", school: "ECE Paris", place: "Paris, France", detail: "informatique et IA", icon: "images/schools/ece.webp" },
      { years: "2021-09/2023-11", school: "University of Aberdeen", place: "Aberdeen, Écosse, Royaume-Uni", detail: "génie électrique et électronique", icon: "images/schools/aberdeen.webp" },
      { years: "2017-10/2021-06", school: "Imperial College London", place: "Londres, Angleterre, Royaume-Uni", detail: "génie électrique et électronique", icon: "images/schools/imperial.webp" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", place: "Saint-Germain-en-Laye, France", detail: "baccalauréat S", icon: "images/schools/institut-notre-dame.webp" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", place: "Bethesda, Maryland, États-Unis", detail: "", icon: "images/schools/bethesda-chevy-chase.webp" },
      { years: "2012-09/2015-07", school: "École japonaise (WJLS)", place: "Bethesda, Maryland, États-Unis", detail: "", icon: "images/schools/wjls.webp" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", place: "Bethesda, Maryland, États-Unis", detail: "", icon: "images/schools/rochambeau.webp" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", place: "Saint-Germain-en-Laye, France", detail: "", icon: "images/schools/lycee-international.webp" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", place: "Saint-Germain-en-Laye, France", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", place: "NYC, État de New York, États-Unis", detail: "", icon: "images/schools/lfny.webp" },
      { years: "2001-07/2005-07", school: "École maternelle Kanamecho", place: "Tokyo, Japon", detail: "" },
    ],

    servicesHeading: "Ce que je fais",
    services: [
      { mark: "</>", title: "Informatique", items: "Full-stack · Applis web · UX/UI · Vision par ordinateur" },
      { mark: "►", title: "Création de contenu", items: "Twitch · YouTube · Écriture de roman" },
      { mark: "Aあ", title: "Langues", items: "Français · Anglais · Japonais (langues maternelles)" },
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

    contact: { emailWork: "E-mail (travail)", emailTft: "E-mail (TFT et streaming)", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube (vlogs en japonais)", cv: "CV (PDF)" },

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
    metaDescription: "岩渕怜深（Rémi Paillaud-Iwabuchi、活動名JustRemikun）のポートフォリオ。コンピュータサイエンス、配信、創作活動をご紹介します。",
    aka: "活動名：JustRemikun、remi.spi",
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
      "はじめまして、怜深と申します。",
      "**電気電子工学**を学んだのち、現在は**コンピュータサイエンティスト**として活動しながら、**ECE Paris**の学部3年でAIを専攻しています。",
      "**フランス語・英語・日本語**の3言語を話せます。",
    ],

    educationHeading: "学歴",
    education: [
      { years: "2024-09/", school: "ECE Paris", place: "フランス・パリ", detail: "情報工学・AI", icon: "images/schools/ece.webp" },
      { years: "2021-09/2023-11", school: "University of Aberdeen", place: "イギリス・スコットランド・アバディーン", detail: "電気電子工学", icon: "images/schools/aberdeen.webp" },
      { years: "2017-10/2021-06", school: "Imperial College London", place: "イギリス・イングランド・ロンドン", detail: "電気電子工学", icon: "images/schools/imperial.webp" },
      { years: "2015-09/2017-07", school: "Institut Notre-Dame", place: "フランス・サン＝ジェルマン＝アン＝レー", detail: "バカロレアS（理系）", icon: "images/schools/institut-notre-dame.webp" },
      { years: "2013-09/2015-07", school: "Bethesda-Chevy Chase High School", place: "アメリカ・メリーランド州ベセスダ", detail: "", icon: "images/schools/bethesda-chevy-chase.webp" },
      { years: "2012-09/2015-07", school: "日本語学校（WJLS）", place: "アメリカ・メリーランド州ベセスダ", detail: "", icon: "images/schools/wjls.webp" },
      { years: "2012-09/2013-07", school: "Lycée Rochambeau", place: "アメリカ・メリーランド州ベセスダ", detail: "", icon: "images/schools/rochambeau.webp" },
      { years: "2009-09/2012-07", school: "Lycée International de Saint-Germain-en-Laye", place: "フランス・サン＝ジェルマン＝アン＝レー", detail: "", icon: "images/schools/lycee-international.webp" },
      { years: "2009-09/2010-07", school: "École Bonnenfant", place: "フランス・サン＝ジェルマン＝アン＝レー", detail: "" },
      { years: "2005-09/2009-07", school: "Lycée Français de New York", place: "アメリカ・ニューヨーク州ニューヨーク市", detail: "", icon: "images/schools/lfny.webp" },
      { years: "2001-07/2005-07", school: "要町保育園", place: "日本・東京", detail: "" },
    ],

    servicesHeading: "活動内容",
    services: [
      { mark: "</>", title: "コンピュータサイエンス", items: "フルスタック · Webアプリ · UX/UI · コンピュータビジョン" },
      { mark: "►", title: "コンテンツ制作", items: "Twitch · YouTube · 小説執筆" },
      { mark: "Aあ", title: "言語", items: "フランス語 · 英語 · 日本語（すべて話せます）" },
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

    contact: { emailWork: "メール（仕事）", emailTft: "メール（TFT・配信）", github: "GitHub", twitch: "Twitch", youtube: "YouTube", youtubeJapanese: "YouTube（日本語Vlog）", cv: "履歴書（PDF）" },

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
