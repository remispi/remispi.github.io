/*
  EVERY PROJECT LIVES HERE. This is the only file to edit to add one:
  the main page and the timeline both read it.

  To add a project:
    1. Put its pictures, if any, in the images folder.
    2. Copy the block below anywhere in PROJECTS and fill it in. Highlights sort by priority; All and category views sort chronologically (newest first), with ties following their order here.

  {
    id: "my-project",
    title: "My Project",
    type: { en: "Web app", fr: "Appli web", ja: "Webアプリ" },
    year: "2027-01",
    category: "software",
    priority: 5,
    link: "",
    description: { en: "...", fr: "...", ja: "..." },
    images: [
      { src: "images/my-project-1.webp", alt: { en: "...", fr: "...", ja: "..." } },
    ],
  },

  Numbers, counts and filters update on their own. A value left as null shows a visible TODO.

  id            short name for the URL: letters, digits and hyphens, different for every project
  title         one string, or { en, fr, ja } if it changes with the language
  type          the same: one string or { en, fr, ja }
  year          "2027-01" (January 2027), "2027-01/2027-03" (a period), "2027-01/" (ongoing) or "2027"
  category      the filter on the main page and the colour on the timeline:
                "software" (the default), "hardware", "content", "tft" or "internship"
  link          "https://...", or "" if there is nothing to link to
  description   { en, fr, ja }

  Optional:
  priority      1 to 10 (10 = highest, default 5); higher scores get bigger cards everywhere, and 8–10 appear in the default Highlights view (sorted by priority)
  images        as above; the first one is the cover
  logo          { src: "images/...", alt: { en, fr, ja } }, company logo for internships
  list          { en: ["..."], fr: ["..."], ja: ["..."] }, shown as a list of highlights
  role          { en, fr, ja }, second line of the title, for internships
  timelineDate  a more precise date for the timeline only, written like year
  major         true makes the text bigger on the timeline (internships already are)
*/
const PROJECTS = [
  {
    id: "ministry-of-justice",
    title: { en: "French Ministry of Justice", fr: "Ministère de la Justice", ja: "フランス司法省" },
    role: { en: "Full-stack development", fr: "Développement full-stack", ja: "フルスタック開発" },
    type: { en: "Internship", fr: "Stage", ja: "インターン" },
    year: "2026-04/2026-07",
    category: "internship",
    priority: 10,
    link: "",
    logo: {
      src: "images/logo-ministry-of-justice.png",
      alt: { en: "French Ministry of Justice logo", fr: "Logo du Ministère de la Justice", ja: "フランス司法省のロゴ" },
    },
    description: {
      en: "Full-stack developer internship at the Direction du Numérique (digital department) in Paris. I built API-management features with Symfony and TypeScript, moved the front end from jQuery to Stimulus and TypeScript across about 30 templates, and wrote onboarding documentation for future developers.",
      fr: "Stage de développement full-stack à la Direction du Numérique, à Paris. J'ai développé des fonctionnalités de gestion d'API avec Symfony et TypeScript, migré le front-end de jQuery vers Stimulus et TypeScript sur une trentaine de templates, et rédigé la documentation d'onboarding destinée aux prochaines équipes de développement.",
      ja: "パリのデジタル部門（Direction du Numérique）で、フルスタック開発のインターンシップを経験しました。SymfonyとTypeScriptでAPI管理機能を開発し、約30のテンプレートでフロントエンドをjQueryからStimulusとTypeScriptへ移行しました。後任の開発者向けの導入資料も作成しました。",
    },
  },
  {
    id: "nekocam",
    title: "NekoCam",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2027",
    timelineDate: "2027-01/2027-01",
    category: "software",
    priority: 7,
    link: "",
    description: {
      en: "A lightweight Windows virtual webcam built for streaming with OBS, Discord and video calls. It runs a zero-drop pipeline with asynchronous YuNet face tracking, head-tracked cat ears, face-only skin smoothing and subtle sparkles, exposed as a native DirectShow camera device. Built with C++20, OpenCV, DirectX 11 and Dear ImGui.",
      fr: "Une webcam virtuelle Windows légère conçue pour le streaming sur OBS, Discord et les appels vidéo. Elle s'appuie sur un pipeline sans perte d'images avec suivi du visage asynchrone (YuNet), oreilles de chat qui suivent la tête, lissage de peau limité au visage et légers scintillements, le tout exposé comme une vraie caméra DirectShow. Réalisée avec C++20, OpenCV, DirectX 11 et Dear ImGui.",
      ja: "OBSやDiscord、ビデオ通話向けに作った軽量なWindows用仮想Webカメラです。非同期のYuNet顔追跡、頭に追従する猫耳、顔領域のみに適用する肌補正、さりげないキラキラ効果を備えたフレーム落ちゼロのパイプラインを組み、DirectShow仮想カメラとして出力します。使用技術：C++20、OpenCV、DirectX 11、Dear ImGui。",
    },
  },
  {
    id: "twitch-chat-generator",
    title: "Twitch Chat Generator",
    type: { en: "Web app", fr: "Appli web", ja: "Webアプリ" },
    year: "2027",
    timelineDate: "2027-01/2027-01",
    category: "software",
    priority: 3,
    link: "",
    description: {
      en: "A browser tool that renders Twitch-style chat messages as high-resolution PNGs for video editing and thumbnails. Customise usernames, colours, timestamps, badges and emotes, choose a dark, light or transparent background, and export at up to 4x scale completely offline. Built with JavaScript and HTML Canvas.",
      fr: "Un outil dans le navigateur qui génère des messages de chat façon Twitch en PNG haute résolution pour le montage vidéo et les miniatures. On personnalise les pseudos, couleurs, horaires, badges et emotes, on choisit un fond sombre, clair ou transparent, et on exporte jusqu'en 4x entièrement hors ligne. Réalisé avec JavaScript et HTML Canvas.",
      ja: "動画編集やサムネイル制作向けに、Twitch風のチャットメッセージを高解像度PNGとして書き出せるブラウザツールです。ユーザー名・色・時刻・バッジ・スタンプを自由に設定し、ダーク・ライト・透過背景から選んで最大4倍解像度で完全オフライン書き出しできます。使用技術：JavaScript、HTML Canvas。",
    },
  },
  {
    id: "worldforge-studio",
    title: "Worldforge Studio",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-12/2026-12",
    category: "software",
    priority: 10,
    link: "",
    description: {
      en: "A studio for people who build fictional worlds. Generate or paint an Earth-sized planet, zoom from the globe down to a county, give it two thousand years of history, and write your story beside it. Everything stays on your computer. Built with Rust, Tauri and React.",
      fr: "Un studio pour imaginer des mondes fictifs. On génère ou on peint une planète de la taille de la Terre, on zoome du globe jusqu'au comté, on lui donne deux mille ans d'histoire et on écrit son récit à côté. Tout reste sur l'ordinateur. Réalisé avec Rust, Tauri et React.",
      ja: "架空の世界を作る人のための制作アプリです。地球サイズの惑星を自動生成または手描きで作り、地球儀から一地方まで拡大できます。2000年分の歴史を生成し、同じ画面で物語も執筆できます。データはすべて自分のPC内に保存されます。使用技術：Rust、Tauri、React。",
    },
    images: [
      { src: "images/worldforge-1.webp", alt: { en: "Map of a generated fantasy planet with its continents, mountains and rivers", fr: "Carte d'une planète imaginaire générée, avec ses continents, montagnes et fleuves", ja: "生成された架空の惑星の地図。大陸、山脈、川が描かれている" } },
      { src: "images/worldforge-2.webp", alt: { en: "The same planet with its lines and sources of magic", fr: "La même planète avec ses lignes et ses sources de magie", ja: "同じ惑星の魔力の流れと源を示した地図" } },
      { src: "images/worldforge-3.webp", alt: { en: "Worldforge Studio: the map editor and its tools", fr: "Worldforge Studio : l'éditeur de cartes et ses outils", ja: "Worldforge Studio：地図エディターとツール" } },
    ],
  },
  {
    id: "song-breakdown",
    title: "Song Breakdown",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-12/2026-12",
    category: "software",
    priority: 6,
    link: "",
    description: {
      en: "A local music-production study tool to break down songs I own, analyse structure, drums, harmony, melody and aligned lyrics, index a personal sample library, and rebuild parts by ear. First built as a local Python and TypeScript app, with a native Windows rewrite in Rust. Built with Python, TypeScript and Rust.",
      fr: "Un outil local pour apprendre la production musicale en décomposant des morceaux : analyse de la structure, de la batterie, de l'harmonie, de la mélodie et des paroles synchronisées, indexation de sa bibliothèque de samples et reconstruction à l'oreille. Développé d'abord en Python et TypeScript, puis réécrit en application Windows native en Rust. Réalisé avec Python, TypeScript et Rust.",
      ja: "手持ちの楽曲を分解して音楽制作を学ぶためのローカルツールです。曲構成・ドラム・和音・メロディ・歌詞の同期解析や、手元のサンプル音源のインデックス化に対応し、耳コピーでの再構築を助けます。PythonとTypeScriptで開発し、RustによるWindowsネイティブ版への書き換えも進めました。使用技術：Python、TypeScript、Rust。",
    },
  },
  {
    id: "tft-buddy",
    title: "TFT Buddy",
    type: { en: "Web app", fr: "Appli web", ja: "Webアプリ" },
    year: "2026",
    timelineDate: "2026-10/2026-12",
    category: "software",
    priority: 9,
    link: "",
    description: {
      en: "A stats site for Teamfight Tactics. It analyses 340,000 ranked games from 15 servers to show which strategies win, with personal pages to track your own progress. Built with Next.js, TypeScript and SQL.",
      fr: "Un site de statistiques pour Teamfight Tactics. Il analyse 340 000 parties classées issues de 15 serveurs pour montrer quelles stratégies gagnent, avec des pages personnelles pour suivre sa progression. Réalisé avec Next.js, TypeScript et SQL.",
      ja: "「チームファイト タクティクス」の統計サイトです。15サーバー、34万件のランク戦を分析し、勝率の高い戦略を紹介します。自分の成長を確認できる個人ページもあります。使用技術：Next.js、TypeScript、SQL。",
    },
    images: [
      { src: "images/tft-buddy-1.webp", alt: { en: "TFT Buddy: tier list of team compositions", fr: "TFT Buddy : classement des compositions", ja: "TFT Buddy：構成のティアリスト" } },
      { src: "images/tft-buddy-2.webp", alt: { en: "TFT Buddy: map of the current meta", fr: "TFT Buddy : carte de la méta actuelle", ja: "TFT Buddy：現在のメタのマップ" } },
    ],
  },
  {
    id: "shorts-editor",
    title: "Shorts Editor",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 8,
    link: "",
    description: {
      en: "An offline AI video editor for streamers. It finds the best moments of a stream and turns them into captioned vertical and horizontal clips, using speech recognition and three local language models. Built with Python, React and Electron.",
      fr: "Un éditeur vidéo hors ligne pour streameurs, assisté par IA. Il repère les meilleurs moments d'un stream et en tire des clips sous-titrés, verticaux et horizontaux, grâce à la reconnaissance vocale et à trois modèles de langage locaux. Réalisé avec Python, React et Electron.",
      ja: "配信者向けのオフラインAI動画編集アプリです。音声認識と3つのローカルLLMで配信の見どころを探し、字幕付きの縦型・横型クリップに仕上げます。使用技術：Python、React、Electron。",
    },
    images: [
      { src: "images/shorts-editor-1.webp", alt: { en: "Shorts Editor with one of my TFT streams open", fr: "Shorts Editor avec un de mes streams TFT ouvert", ja: "自分のTFT配信を開いたShorts Editorの画面" } },
    ],
  },
  {
    id: "stream-log",
    title: "Stream Log",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 6,
    link: "https://github.com/remispi/stream-logs-stable",
    description: {
      en: "A Windows app that turns a long stream VOD into a short, timestamped log of what happened, readable at about a minute per hour of stream. It detects TFT games, laughter, loud moments, chat spikes and topics using local models, and can align two co-stream VODs by their shared audio. Built with Python, Electron and TypeScript.",
      fr: "Une application Windows qui transforme une longue VOD de stream en un résumé horodaté de ce qui s'est passé, lisible en une minute par heure de live. Elle repère les parties de TFT, les rires, les pics sonores, l'activité du chat et les sujets grâce à des modèles locaux, et synchronise deux VOD de co-stream à partir de leur audio commun. Réalisée avec Python, Electron et TypeScript.",
      ja: "長時間の配信アーカイブ（VOD）から、配信1時間あたり約1分で読めるタイムスタンプ付きの見どころ一覧を作るWindowsアプリです。ローカルモデルを用いてTFTの試合区間、笑い声、音量・チャットの盛り上がりや話題を自動検出し、音声をもとにコストリーム配信同士の同期も行えます。使用技術：Python、Electron、TypeScript。",
    },
  },
  {
    id: "llm-harness",
    title: "LLM Harness",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 8,
    link: "",
    description: {
      en: "A personal AI workbench where several language models, cloud or local, work as a team: a main assistant, a council that proposes answers and an anonymous jury that ranks them. Built with TypeScript, Electron and React.",
      fr: "Un atelier d'IA personnel où plusieurs modèles de langage, locaux ou dans le cloud, travaillent en équipe : un assistant principal, un conseil qui propose des réponses et un jury anonyme qui les classe. Réalisé avec TypeScript, Electron et React.",
      ja: "クラウドとローカルの複数のLLMがチームとして働く、個人用のAI作業環境です。メインのアシスタント、回答案を出す「評議会」、それを匿名で順位付けする「審査員」で構成しています。使用技術：TypeScript、Electron、React。",
    },
    images: [
      { src: "images/llm-harness-1.webp", alt: { en: "LLM Harness with the code of this website open", fr: "LLM Harness avec le code de ce site ouvert", ja: "このサイトのコードを開いたLLM Harnessの画面" } },
    ],
  },
  {
    id: "latex-editor",
    title: "LaTeX Editor",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 7,
    link: "",
    description: {
      en: "A Windows app to write, compile and preview LaTeX fully offline, with local AI models that suggest rewrites and fix compile errors. Built with TypeScript, Electron and CodeMirror.",
      fr: "Une application Windows pour écrire, compiler et prévisualiser du LaTeX entièrement hors ligne, avec des modèles d'IA locaux qui proposent des reformulations et corrigent les erreurs de compilation. Réalisée avec TypeScript, Electron et CodeMirror.",
      ja: "LaTeXの執筆・コンパイル・プレビューを完全オフラインで行えるWindowsアプリです。ローカルAIが文章の書き換えを提案し、コンパイルエラーを修正します。使用技術：TypeScript、Electron、CodeMirror。",
    },
    images: [
      { src: "images/latex-editor-1.webp", alt: { en: "My CV open in LaTeX Editor: source code on the left, compiled PDF on the right", fr: "Mon CV ouvert dans LaTeX Editor : le code source à gauche, le PDF compilé à droite", ja: "LaTeX Editorで開いた自分の履歴書。左にソースコード、右にコンパイル後のPDF" } },
      { src: "images/latex-editor-2.webp", alt: { en: "A line of my CV's source code and the matching passage highlighted in the PDF", fr: "Une ligne du code source de mon CV et le passage correspondant surligné dans le PDF", ja: "履歴書のソースコードの行と、PDF上で強調表示された対応箇所" } },
    ],
  },
  {
    id: "timeline-buddy",
    title: "Timeline Buddy",
    type: { en: "Desktop app", fr: "Appli de bureau", ja: "デスクトップアプリ" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 7,
    link: "",
    description: {
      en: "An app to lay out your life, or any history, on a zoomable timeline with photos and chapters, then export it as a poster or phone story. Built with JavaScript, HTML Canvas and Electron.",
      fr: "Une application pour retracer sa vie, ou toute autre histoire, sur une frise chronologique zoomable avec photos et chapitres, puis l'exporter en affiche ou en story. Réalisée avec JavaScript, HTML Canvas et Electron.",
      ja: "人生や歴史を、写真や章とともに拡大・縮小できる年表にまとめるアプリです。ポスターやスマホのストーリー用に書き出せます。使用技術：JavaScript、HTML Canvas、Electron。",
    },
    images: [
      { src: "images/timeline-buddy-1.webp", alt: { en: "My life as a timeline, exported as a poster", fr: "Ma vie sous forme de frise chronologique, exportée en affiche", ja: "自分の人生のタイムラインをポスターとして書き出した画像" } },
      { src: "images/timeline-buddy-2.webp", alt: { en: "My life open in Timeline Buddy", fr: "Ma vie ouverte dans Timeline Buddy", ja: "Timeline Buddyで開いた自分の人生のタイムライン" } },
    ],
  },
  {
    id: "tft-placement-predictor",
    title: "TFT Placement Predictor",
    type: { en: "Data mining", fr: "Data mining", ja: "データマイニング" },
    year: "2026",
    timelineDate: "2026-11/2026-12",
    category: "software",
    priority: 5,
    link: "",
    description: {
      en: "A group project at ECE Paris: what makes a player win at Teamfight Tactics? I collected 4,182 high-level ranked games and worked on the models with a teammate. The best one is off by 1.0 place out of 8 on average. Built with Python and scikit-learn.",
      fr: "Un projet de groupe à l'ECE Paris : qu'est-ce qui fait gagner une partie de Teamfight Tactics ? J'ai collecté 4 182 parties classées de haut niveau et travaillé sur les modèles en binôme. Le meilleur se trompe en moyenne de 1,0 place sur 8. Réalisé avec Python et scikit-learn.",
      ja: "ECE Parisでのグループプロジェクトです。「チームファイト タクティクス」の勝因を探るため、上位ランク帯の対戦4,182件を収集し、チームメイトと予測モデルを作りました。最も精度の高いモデルの誤差は、8位中平均1.0位です。使用技術：Python、scikit-learn。",
    },
    images: [
      { src: "images/tft-placement-predictor-1.webp", alt: { en: "Confusion matrix of the model", fr: "Matrice de confusion du modèle", ja: "モデルの混同行列" } },
      { src: "images/tft-placement-predictor-2.webp", alt: { en: "Chart of the most important features", fr: "Graphique des variables les plus importantes", ja: "重要度の高い特徴量のグラフ" } },
    ],
  },
  {
    id: "crueprotect",
    title: "CrueProtect",
    type: "Hackathon",
    year: "2026",
    timelineDate: "2026-12/2026-12",
    category: "software",
    priority: 6,
    link: "https://github.com/remispi/CrueProtect",
    description: {
      en: "A flood-prevention prototype for the Omnes Education and GEOMINNOV hackathon. The map scores the flood risk of 2,504 apartment buildings west of Paris from public data, estimates the damage and recommends prevention work. Built with Python, FastAPI and React.",
      fr: "Un prototype de prévention des inondations pour le hackathon Omnes Education et GEOMINNOV. La carte évalue le risque de 2 504 immeubles collectifs à l'ouest de Paris à partir de données publiques, estime les dommages et recommande des travaux de prévention. Réalisé avec Python, FastAPI et React.",
      ja: "Omnes EducationとGEOMINNOVのハッカソンで制作した、洪水対策の試作アプリです。公開データをもとに、パリ西部近郊の集合住宅2,504棟の浸水リスクを地図上で評価し、被害額の推定と対策の提案を行います。使用技術：Python、FastAPI、React。",
    },
    images: [
      { src: "images/crueprotect-1.webp", alt: { en: "CrueProtect: map with the list of priorities", fr: "CrueProtect : carte avec la liste des priorités", ja: "CrueProtect：地図と優先順位の一覧" } },
    ],
  },
  {
    id: "justremikun",
    title: "JustRemikun",
    type: "Twitch / YouTube",
    year: "2021-07/",
    category: "content",
    priority: 9,
    major: true,
    link: "https://www.twitch.tv/justremikun",
    description: {
      en: "My channel. I started on Twitch in July 2021, mainly with study-with-me streams, moved to League of Legends in 2022, then to Teamfight Tactics with Set 9 in June 2023. I now stream TFT as a Challenger-ranked player.",
      fr: "Ma chaîne. J'ai commencé sur Twitch en juillet 2021, surtout avec des streams « study with me », avant de passer à League of Legends en 2022, puis à Teamfight Tactics avec le Set 9 en juin 2023. J'y streame aujourd'hui TFT au rang Challenger.",
      ja: "私の配信チャンネルです。2021年7月に「Study with me」（作業配信）を中心にTwitchで活動を始め、2022年に「リーグ・オブ・レジェンド」、2023年6月のセット9から「チームファイト タクティクス」へ移りました。現在はチャレンジャーランクのプレイヤーとしてTFTを配信しています。",
    },
    images: [
      { src: "images/justremikun-1.webp", alt: { en: "Video thumbnail: Silvermere Yunara is broken!", fr: "Miniature de vidéo : Silvermere Yunara is BROKEN!", ja: "動画サムネイル「Silvermere Yunara is BROKEN!」" } },
      { src: "images/justremikun-2.webp", alt: { en: "Video thumbnail: Can TFT players read?", fr: "Miniature de vidéo : CAN TFT PLAYERS READ?", ja: "動画サムネイル「CAN TFT PLAYERS READ?」" } },
      { src: "images/justremikun-3.webp", alt: { en: "Video thumbnail: How I qualified for my first pro TFT tournament", fr: "Miniature de vidéo : How I Qualified For My First Pro TFT Tournament", ja: "動画サムネイル「How I Qualified For My First Pro TFT Tournament」" } },
      { src: "images/justremikun-4.webp", alt: { en: "Video thumbnail: Japan vlog", fr: "Miniature de vidéo : Japan Vlog", ja: "動画サムネイル「Japan Vlog」" } },
    ],
  },
  {
    id: "tft-pro-player",
    title: { en: "TFT pro player", fr: "Joueur pro TFT", ja: "TFTプロ選手" },
    type: { en: "Esports", fr: "E-sport", ja: "eスポーツ" },
    year: "2024-05/2026-12",
    category: "tft",
    priority: 9,
    major: true,
    link: "",
    description: {
      en: "I started playing TFT seriously in 2023. I now compete in Europe and co-stream the official tournaments.",
      fr: "Je joue sérieusement à TFT depuis 2023. Aujourd'hui, je participe à des compétitions en Europe et je co-streame les tournois officiels.",
      ja: "2023年からTFTに本格的に取り組み、現在はヨーロッパで大会に出場しながら、公式大会のコストリームも行っています。",
    },
    list: {
      en: [
        "Dec 2026: qualified for the Vegas Open and played there",
        "Sep 2026: winner of the BoxBox Bootcamp, Set 18, EU Advanced division",
        "Sep 2026: Challenger in Set 18, peak of #24 in EU West",
        "Jun 2026: 3rd place in the lower tournament at the EMEA Majors LAN",
        "Aug–Nov 2025: Challenger in Set 15, in EU West and North America",
        "Since Jul 2025: official co-streamer of the Tactician's Crown and the TFT Pro Circuit",
        "Jul 2025: first time Challenger, in Set 14, peak of 1,144 LP in EU West",
        "Jun 2025–Sep 2026: played in the Tactician's Trials in Sets 14, 15 and 18",
        "Dec 2024: 8th in the BoxBox Bootcamp, Set 13, Advanced division",
        "May 2024: first time Grandmaster, in Set 11",
      ],
      fr: [
        "Déc. 2026 : qualification pour le Vegas Open et participation",
        "Sept. 2026 : victoire au BoxBox Bootcamp, Set 18, division EU Advanced",
        "Sept. 2026 : Challenger au Set 18, pic à la 24e place en Europe de l'Ouest",
        "Juin 2026 : 3e place du tournoi secondaire de la LAN EMEA Majors",
        "Août–nov. 2025 : Challenger au Set 15, en Europe de l'Ouest et en Amérique du Nord",
        "Depuis juil. 2025 : co-stream officiel de la Tactician's Crown et du TFT Pro Circuit",
        "Juil. 2025 : premier passage en Challenger, au Set 14, avec un pic à 1 144 LP en Europe de l'Ouest",
        "Juin 2025–sept. 2026 : participation aux Tactician's Trials des Sets 14, 15 et 18",
        "Déc. 2024 : 8e place au BoxBox Bootcamp, Set 13, division Advanced",
        "Mai 2024 : premier passage en Grand Maître, au Set 11",
      ],
      ja: [
        "2026年12月：Vegas Openの出場権を獲得し、出場",
        "2026年9月：BoxBox Bootcamp（セット18）EU Advancedディビジョン優勝",
        "2026年9月：セット18でチャレンジャー到達、西ヨーロッパサーバー最高24位",
        "2026年6月：オフライン大会EMEA Majorsの下位トーナメントで3位",
        "2025年8月～11月：セット15で西ヨーロッパと北米の両サーバーでチャレンジャー到達",
        "2025年7月～：Tactician's CrownとTFT Pro Circuitの公式コストリーマー",
        "2025年7月：セット14で初のチャレンジャー到達、西ヨーロッパサーバーで最高1,144 LP",
        "2025年6月～2026年9月：セット14、15、18のTactician's Trialsに出場",
        "2024年12月：BoxBox Bootcamp（セット13）Advancedディビジョン8位",
        "2024年5月：セット11で初のグランドマスター到達",
      ],
    },
    /* The same results on the timeline: one per line of the list above, in the same order. */
    results: [
      { id: "vegas-open", year: "2026-12", title: "Vegas Open" },
      { id: "bootcamp-set-18", year: "2026-09", title: { en: "BoxBox Bootcamp winner", fr: "Victoire au BoxBox Bootcamp", ja: "BoxBox Bootcamp優勝" } },
      { id: "challenger-set-18", year: "2026-09", title: { en: "Challenger, #24 in EU West", fr: "Challenger, 24e en Europe de l'Ouest", ja: "チャレンジャー、西ヨーロッパ24位" } },
      { id: "emea-majors", year: "2026-06", title: { en: "3rd place, EMEA Majors lower tournament", fr: "3e place, tournoi secondaire des EMEA Majors", ja: "EMEA Majors下位トーナメント3位" } },
      { id: "challenger-set-15", year: "2025-08/2025-11", title: { en: "Challenger on two servers", fr: "Challenger sur deux serveurs", ja: "2サーバーでチャレンジャー" } },
      { id: "co-streaming", year: "2025-07/", title: { en: "Official co-streamer", fr: "Co-stream officiel", ja: "公式コストリーマー" } },
      { id: "challenger-set-14", year: "2025-07", title: { en: "First time Challenger", fr: "Premier passage en Challenger", ja: "初のチャレンジャー" } },
      { id: "trials", year: "2025-06/2026-09", title: "Tactician's Trials" },
      { id: "bootcamp-set-13", year: "2024-12", title: { en: "8th in the BoxBox Bootcamp", fr: "8e au BoxBox Bootcamp", ja: "BoxBox Bootcamp 8位" } },
      { id: "grandmaster-set-11", year: "2024-05", title: { en: "First time Grandmaster", fr: "Premier passage en Grand Maître", ja: "初のグランドマスター" } },
    ],
    images: [
      { src: "images/tft-pro-player-1.webp", alt: { en: "JustRemikun celebrating first place in the Set 18 TFT Bootcamp by BoxBox and Riot Games", fr: "JustRemikun fête sa première place au TFT Bootcamp du Set 18, organisé par BoxBox et Riot Games", ja: "BoxBoxとRiot Gamesによるセット18のTFT Bootcampで1位になり、喜ぶJustRemikun" } },
    ],
  },
  {
    id: "highborn-warlord",
    title: "Highborn Warlord",
    type: { en: "Novel", fr: "Roman", ja: "小説" },
    year: "2026",
    timelineDate: "2026-05/",
    category: "content",
    priority: 3,
    link: "",
    description: {
      en: "A fantasy novel in progress, written in English. At seventeen, Cael, the unwanted fifth son of a frontier lord, is sent away with a sword, a gift for working metal and a few loyal companions. He also carries a sealed letter from his late mother and a crest that no one can read. Four chapters so far, about 27,800 words.",
      fr: "Un roman de fantasy en cours d'écriture, en anglais. À dix-sept ans, Cael, cinquième fils mal aimé d'un seigneur des confins de l'Empire, doit partir avec une épée, un don pour le travail du métal et quelques fidèles compagnons. Il emporte aussi une lettre scellée de sa mère disparue et un blason que personne ne sait identifier. Quatre chapitres pour l'instant, soit environ 27 800 mots.",
      ja: "英語で執筆中のファンタジー小説です。辺境の領主の五男として疎まれてきた17歳のケイルは、剣と金属を扱う才能、そして数人の忠実な仲間とともに故郷を追われます。懐には、亡き母が遺した封印された手紙と、誰にも読み解けない紋章がありました。現在は第4章まで、約27,800語を書き上げています。",
    },
  },
  {
    id: "reinforcement-learning",
    title: { en: "Poker Reinforcement Learning", fr: "Apprentissage par renforcement au poker", ja: "ポーカー強化学習" },
    type: { en: "Research", fr: "Recherche", ja: "研究" },
    year: "2024/2026",
    timelineDate: "2024-09/2026-12",
    category: "software",
    priority: 8,
    link: "https://github.com/remispi/pokerRL",
    description: {
      en: "It started as an online reinforcement learning group with members in Japan and Korea, where I led weekly sessions on Sutton and Barto's textbook and recent papers. I then built a Texas hold'em agent that learns by playing against itself on 4,096 tables at once, with a local page to play against it. Built with Python and PyTorch.",
      fr: "Tout a commencé par un groupe en ligne d'apprentissage par renforcement, avec des participants au Japon et en Corée, dont j'animais les séances hebdomadaires autour du manuel de Sutton et Barto et d'articles récents. J'ai ensuite créé un agent de Texas hold'em qui apprend en jouant contre lui-même sur 4 096 tables à la fois, avec une page locale pour l'affronter. Réalisé avec Python et PyTorch.",
      ja: "日本と韓国のメンバーとオンラインで始めた強化学習の研究会がきっかけです。SuttonとBartoの教科書や最新論文を扱う週次セッションを進行しました。その後、4,096卓で同時に自己対戦しながら学習するテキサスホールデムのAIを開発し、自分のPC上で対戦できる画面も作りました。使用技術：Python、PyTorch。",
    },
    images: [
      { src: "images/reinforcement-learning-1.webp", alt: { en: "A heads-up poker hand against the trained agent", fr: "Une main de poker en tête-à-tête contre l'agent entraîné", ja: "学習済みエージェントとの1対1のポーカー対戦" } },
    ],
  },
  {
    id: "remi-kun",
    title: "Rémi-kun",
    type: { en: "YouTube vlog", fr: "Vlog YouTube", ja: "YouTube Vlog" },
    year: "2020-04/2023-01",
    category: "content",
    priority: 6,
    link: "https://www.youtube.com/@remikun",
    description: {
      en: "My Japanese IRL channel: vlogs about everyday student life in London and Paris, from after-class routines at Imperial College and exam season to market cooking and thrift shopping. I also tried to walk 100 km: my legs gave up at 70 km.",
      fr: "Ma chaîne IRL japonaise : des vlogs sur le quotidien étudiant à Londres et à Paris, des fins de journée à l'Imperial College et des révisions jusqu'à la cuisine du marché et aux friperies. J'ai aussi tenté une marche de 100 km : mes jambes ont lâché au bout de 70 km.",
      ja: "大学生の日常をお届けする、日本語の実写チャンネルです。Imperial College Londonでの放課後や試験前の様子から、パリのマルシェでの買い物と料理、古着屋巡りまで、ロンドンとパリでの暮らしを紹介しています。100kmウォークにも挑戦しましたが、70km地点で足が限界を迎えました。",
    },
    images: [
      { src: "images/remi-kun-6.webp", alt: { en: "Video thumbnail: trying to walk a 100 km marathon in Paris", fr: "Miniature de vidéo : tentative de marche de 100 km à Paris", ja: "動画サムネイル「100kmマラソンに挑戦する大学生」" } },
      { src: "images/remi-kun-1.webp", alt: { en: "Video thumbnail about skincare for men", fr: "Miniature de vidéo sur les soins de la peau pour hommes", ja: "動画サムネイル「男子のSkincare」" } },
      { src: "images/remi-kun-2.webp", alt: { en: "Video thumbnail: first sunrise of 2022 over Paris", fr: "Miniature de vidéo : premier lever de soleil de 2022 sur Paris", ja: "動画サムネイル「パリ 初日の出」" } },
      { src: "images/remi-kun-3.webp", alt: { en: "Video thumbnail about student life at home", fr: "Miniature de vidéo sur la vie étudiante à la maison", ja: "自宅での大学生活を紹介する動画のサムネイル" } },
      { src: "images/remi-kun-4.webp", alt: { en: "Video thumbnail about cooking ratatouille", fr: "Miniature de vidéo sur la préparation d'une ratatouille", ja: "動画サムネイル「ラタトゥイユ作ってみた」" } },
      { src: "images/remi-kun-5.webp", alt: { en: "Video thumbnail about Saint-Germain-en-Laye and Louis XIV", fr: "Miniature de vidéo sur Saint-Germain-en-Laye et Louis XIV", ja: "サン＝ジェルマン＝アン＝レーとルイ14世についての動画のサムネイル" } },
    ],
  },
  {
    id: "omron-sinic-x",
    title: { en: "Omron Sinic X", fr: "Omron Sinic X", ja: "オムロン サイニックエックス" },
    role: { en: "Robotics engineering", fr: "Ingénierie robotique", ja: "ロボット工学" },
    type: { en: "Internship", fr: "Stage", ja: "インターン" },
    year: "2022-06/2022-09",
    category: "internship",
    priority: 10,
    link: "",
    logo: {
      src: "images/logo-omron-sinic-x.png",
      alt: { en: "OMRON SINIC X logo", fr: "Logo d'OMRON SINIC X", ja: "オムロン サイニックエックスのロゴ" },
    },
    description: {
      en: "Robotics engineering internship in Tokyo. I developed a vision system for industrial robotic arms by adapting YOLOv5 for object recognition, and reviewed and implemented research papers on natural language processing for robotic manipulation.",
      fr: "Stage d'ingénierie robotique à Tokyo. J'ai développé un système de vision pour bras robotiques industriels en adaptant YOLOv5 à la reconnaissance d'objets, puis étudié et implémenté des articles de recherche sur le traitement du langage naturel appliqué à la manipulation robotique.",
      ja: "東京で、ロボット工学エンジニアのインターンシップを経験しました。物体認識用にYOLOv5を調整し、産業用ロボットアームの視覚システムを開発しました。また、ロボット操作のための自然言語処理に関する論文を調査し、実装しました。",
    },
    images: [
      { src: "images/omron-sinic-x-1.webp", alt: { en: "Dual industrial robotic arms assembly setup at Omron Sinic X", fr: "Deux bras robotiques industriels en assemblage chez Omron Sinic X", ja: "オムロン サイニックエックスでの2台の産業用ロボットアームによる組み立て装置" } },
    ],
  },
  {
    id: "autonomous-rover",
    title: { en: "Autonomous rover", fr: "Rover autonome", ja: "自律走行ローバー" },
    type: { en: "Robotics", fr: "Robotique", ja: "ロボット工学" },
    year: "2021",
    timelineDate: "2021-05/2021-06",
    category: "hardware",
    priority: 3,
    link: "",
    description: {
      en: "A team project in London. I led the control subsystem, working with C++, PID control, Arduino/ESP32 and MongoDB.",
      fr: "Un projet d'équipe à Londres. J'ai dirigé le sous-système de contrôle, avec C++, régulation PID, Arduino/ESP32 et MongoDB.",
      ja: "ロンドンでのチームプロジェクトです。制御サブシステムの責任者として、C++、PID制御、Arduino/ESP32、MongoDBを用いた開発を率いました。",
    },
  },
  {
    id: "braille-translator",
    title: { en: "Mechanical braille translator", fr: "Traducteur braille mécanique", ja: "機械式点字翻訳機" },
    type: { en: "Hardware", fr: "Matériel", ja: "ハードウェア" },
    year: "2020",
    category: "hardware",
    priority: 3,
    link: "",
    description: {
      en: "A team project in London, from concept to delivery. As project lead, I coordinated the text recognition, mechanical design and system integration, using Python, SolidWorks and Raspberry Pi.",
      fr: "Un projet d'équipe à Londres, du concept à la livraison. À la tête du projet, j'ai coordonné la reconnaissance de texte, la conception mécanique et l'intégration du système, avec Python, SolidWorks et Raspberry Pi.",
      ja: "構想から完成までを手がけた、ロンドンでのチームプロジェクトです。プロジェクトリーダーとして、文字認識、機械設計、システム統合を取りまとめました。使用技術：Python、SolidWorks、Raspberry Pi。",
    },
  },
];
