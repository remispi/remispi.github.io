/*
  What the timeline adds to ../text.js and ../projects.js: groups, importance and the words of the interface.
  Projects are not here: add them in ../projects.js.

  side         "above" or "below" the year line; above it, the first group here sits closest to the line
  color        a colour name from style.css
  off          the group is hidden until someone turns it on
  importance   1 minor, 2 normal, 3 major; only changes the text size and the "Show" filter
*/
const GROUPS = [
  { id: "videos", color: "accent", side: "above", off: true, name: { en: "Videos", fr: "Vidéos", ja: "動画" } },
  { id: "education", color: "tier-b", side: "above", name: { en: "Education", fr: "Formation", ja: "学歴" } },
  { id: "places", color: "muted", side: "above", off: true, name: { en: "Countries I've lived in", fr: "Pays où j'ai vécu", ja: "住んだ国" } },
  { id: "hobbies", color: "extra", side: "below", off: true, name: { en: "Hobbies and achievements", fr: "Loisirs et distinctions", ja: "趣味・実績" } },
  { id: "work", color: "tier-a", side: "below", name: { en: "Internships", fr: "Stages", ja: "インターン" } },
  { id: "projects", color: "tier-c", side: "below", name: { en: "Projects", fr: "Projets", ja: "プロジェクト" } },
  { id: "content", color: "tier-d", side: "below", name: { en: "Content", fr: "Création de contenu", ja: "コンテンツ制作" } },
  { id: "tft", color: "tier-s", side: "below", name: { en: "Teamfight Tactics", fr: "Teamfight Tactics", ja: "チームファイト タクティクス" } },
];

/* Group of each project "category" in projects.js; any other category goes in "projects". */
const CATEGORY_GROUP = { internship: "work", content: "content", tft: "tft" };

/* until: true means the last month is the month it stopped, not a full month. */
const PLACES = [
  { id: "france-1999", year: "1999/2001-07", title: { en: "France (Paris)", fr: "France (Paris)", ja: "フランス（パリ）" } },
  { id: "japan", year: "2001-07/2005-07", title: { en: "Japan (Tokyo)", fr: "Japon (Tokyo)", ja: "日本（東京）" } },
  { id: "usa-new-york", year: "2005-07/2009-07", title: { en: "United States (New York)", fr: "États-Unis (New York)", ja: "アメリカ（ニューヨーク）" } },
  { id: "france-2009", year: "2009-07/2012-07", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "usa-maryland", year: "2012-07/2015-07", title: { en: "United States (Bethesda, Maryland)", fr: "États-Unis (Bethesda, Maryland)", ja: "アメリカ（メリーランド州ベセスダ）" } },
  { id: "france-2015", year: "2015-07/2017-09", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "uk-london", year: "2017-09/2020-03", title: { en: "United Kingdom (London)", fr: "Royaume-Uni (Londres)", ja: "イギリス（ロンドン）" } },
  { id: "france-2020", year: "2020-03/2021-09", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "uk-aberdeen", year: "2021-09/2023-11", title: { en: "United Kingdom (Aberdeen)", fr: "Royaume-Uni (Aberdeen)", ja: "イギリス（アバディーン）" } },
  { id: "france-2023", year: "2023-11/", title: { en: "France (Paris)", fr: "France (Paris)", ja: "フランス（パリ）" } },
].map((place) => ({ ...place, until: true }));

/* approx: the years are approximate. dot: one moment in a year whose month is not known. */
const HOBBIES = [
  { id: "lego", year: "2003/2009", approx: true, until: true, title: { en: "Lego obsession", fr: "Passion Lego", ja: "レゴに夢中" }, description: { en: "My first big obsession.", fr: "Ma première grande passion.", ja: "最初に夢中になったものです。" } },
  { id: "football", year: "2005-09/2012-07", title: { en: "Football", fr: "Football", ja: "サッカー" }, description: { en: "Football classes, in New York and then in Saint-Germain-en-Laye.", fr: "Cours de football, à New York puis à Saint-Germain-en-Laye.", ja: "ニューヨークとサン＝ジェルマン＝アン＝レーでサッカーを習っていました。" } },
  { id: "judo", year: "2007-09/2020-03", title: { en: "Judo", fr: "Judo", ja: "柔道" }, description: { en: "Judo classes from 2007 to 2020, with a black belt in July 2014.", fr: "Cours de judo de 2007 à 2020, avec la ceinture noire en juillet 2014.", ja: "2007年から2020年まで柔道を続け、2014年7月に黒帯を取得しました。" } },
  { id: "geophiles", year: "2012", dot: true, title: { en: "9th in France, Concours Géophiles", fr: "9e de France, Concours Géophiles", ja: "Concours Géophiles フランス全国9位" }, description: { en: "9th in France in the Concours Géophiles.", fr: "9e de France au Concours Géophiles.", ja: "フランスのコンクール「Concours Géophiles」で全国9位になりました。" } },
  { id: "kangourou", year: "2013", dot: true, title: { en: "49th in France, Kangourou maths contest", fr: "49e de France, Kangourou des maths", ja: "算数・数学コンテスト「カンガルー」フランス全国49位" }, description: { en: "49th in France in the Kangourou des mathématiques, a maths contest.", fr: "49e de France au concours Kangourou des mathématiques.", ja: "数学コンテスト「Kangourou des mathématiques」でフランス全国49位になりました。" } },
  { id: "anime", year: "2013/2016", approx: true, until: true, title: { en: "Peak anime obsession", fr: "Pic de passion pour l'anime", ja: "アニメに最も夢中だった時期" }, description: { en: "The years when I raced through every season's new anime.", fr: "Les années où je dévorais les nouveaux animes à chaque saison.", ja: "毎シーズンの新作アニメを次々と見ていた時期です。" } },
  { id: "swimming", year: "2013-09/2015-07", title: { en: "Swimming", fr: "Natation", ja: "水泳" }, description: { en: "Swimming classes during my high school years in Bethesda.", fr: "Cours de natation pendant mes années de lycée à Bethesda.", ja: "ベセスダでの高校時代に水泳を習っていました。" } },
  { id: "athletics", year: "2013-09/2015-07", title: { en: "Cross country, track and field", fr: "Cross-country et athlétisme", ja: "クロスカントリー・陸上競技" }, description: { en: "Cross country and track and field during my high school years in Bethesda.", fr: "Cross-country et athlétisme pendant mes années de lycée à Bethesda.", ja: "ベセスダでの高校時代にクロスカントリーと陸上競技をしていました。" } },
  { id: "ftc", year: "2014-03", title: { en: "2nd in the FTC Maryland qualifiers", fr: "2e aux qualifications FTC du Maryland", ja: "FTCメリーランド州予選2位" }, description: { en: "2nd place in the Maryland qualifiers of FTC (FIRST Tech Challenge), a robotics competition for students.", fr: "2e place aux qualifications du Maryland de la FTC (FIRST Tech Challenge), une compétition de robotique pour élèves.", ja: "学生向けロボット競技会FTC（FIRST Tech Challenge）のメリーランド州予選で2位になりました。" } },
  { id: "black-belt", year: "2014-07", title: { en: "Black belt in judo", fr: "Ceinture noire de judo", ja: "柔道の黒帯を取得" }, description: { en: "Black belt after almost seven years of judo.", fr: "Ceinture noire après presque sept ans de judo.", ja: "柔道を始めて約7年で黒帯を取得しました。" } },
  { id: "japanese-society", year: "2017-10/2021-06", title: { en: "Japanese Society at Imperial", fr: "Japanese Society d'Imperial", ja: "インペリアルの日本人会" }, description: { en: "Member of the Japanese Society at Imperial College London.", fr: "Membre de la Japanese Society de l'Imperial College London.", ja: "インペリアル・カレッジ・ロンドンのJapanese Societyに所属していました。" } },
  { id: "long-walks", year: "2017-10/", title: { en: "Long walks (10 km and more)", fr: "Longues marches (10 km et plus)", ja: "10km以上の長距離ウォーキング" }, description: { en: "An obsession that started in London. In 2020 I tried to walk 100 km: my legs gave up at 70 km.", fr: "Une passion née à Londres. En 2020, j'ai tenté une marche de 100 km : mes jambes ont lâché au bout de 70 km.", ja: "ロンドンで始まった趣味です。2020年には100kmウォークに挑戦しましたが、70km地点で足が限界を迎えました。" } },
  { id: "frisbee", year: "2021-09/2023-11", title: { en: "Ultimate frisbee team", fr: "Équipe d'ultimate", ja: "アルティメット（フリスビー）チーム" }, description: { en: "Ultimate frisbee team during my years in Aberdeen.", fr: "Équipe d'ultimate pendant mes années à Aberdeen.", ja: "アバディーン在住中にアルティメットのチームに所属していました。" } },
];

const IMPORTANCE = {
  "ece-paris": 3, "bootcamp-set-18": 3,
  "institut-notre-dame": 1, "bethesda-chevy-chase": 1, "wjls": 1, "rochambeau": 1, "lycee-international": 1,
  "bonnenfant": 1, "lycee-francais-new-york": 1, "kanamecho": 1, "grandmaster-set-11": 1, "trials": 1,
  "judo": 3, "black-belt": 3, "lego": 1, "anime": 1, "swimming": 1, "long-walks": 1,
};

/* One id per line of "education" in text.js, in the same order. */
const SCHOOL_IDS = [
  "ece-paris", "aberdeen", "imperial", "institut-notre-dame", "bethesda-chevy-chase", "wjls",
  "rochambeau", "lycee-international", "bonnenfant", "lycee-francais-new-york", "kanamecho",
];

const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
const pluralFr = (n, one, many) => `${n} ${n < 2 ? one : many}`;

const UI = {
  en: {
    about: "About me", skills: "Skills", contact: "Contact / CV",
    search: "Find an event or year", searchHint: "Find an event or year…", noMatch: (q) => `No events match “${q}”.`, goTo: (y) => `Go to ${y}`,
    palette: "Palette", followSystem: "Palette: follow system", contrast: "High contrast", colourBlind: "Colour-blind",
    language: "Language", zoom: "Zoom", zoomIn: "Zoom in", zoomOut: "Zoom out", fit: "Fit all", today: "Today",
    view: "View", timeline: "Timeline", list: "List", display: "Display", layout: "Layout", packed: "Packed", lanes: "A lane per group",
    show: "Show", everything: "Everything", hideMinor: "Hide minor", majorOnly: "Major only", photos: "Photos on the timeline",
    groups: "Groups", hide: (g) => `Hide ${g}`, showGroup: (g) => `Show ${g}`, none: "No events to show. Turn on a hidden group.",
    play: "Play story", previous: "Previous", next: "Next", finish: "Finish", autoplay: "Autoplay", pause: "Pause", details: "Details", position: (i, n) => `${i} of ${n}`,
    close: "Close", done: "Done", enlarge: "Enlarge the picture", results: "Results", watch: "Watch on YouTube", kind: { video: "Video", short: "Short", stream: "Live stream" }, thumbnail: (v) => `Video thumbnail: ${v}`, approx: (d) => `c. ${d}`, partOf: "Part of",
    stage: "Timeline. Drag to pan, scroll to zoom, click an event to read about it.",
    overview: "Overview of the whole timeline. Click or drag to move the view.",
    period: (a, b) => `${a} to ${b}`,
    help: "Help and shortcuts",
    helpIntro: "This is my portfolio, shown as a timeline. Drag to move, scroll or pinch to zoom, and click an event to read about it. The coloured buttons hide or show a group.",
    keys: [["← →", "Move along the timeline"], ["+ −", "Zoom in and out"], ["F", "Fit everything"], ["L", "Switch between timeline and list"], ["P", "Play the story"], ["/", "Search"], ["Esc", "Close the details"]],
    span: (years, months) => `Showing about ${years ? plural(years, "year", "years") : plural(months, "month", "months")}`,
    events: (n) => plural(n, "event", "events"),
    duration: (y, m) => [y && plural(y, "year", "years"), m && plural(m, "month", "months")].filter(Boolean).join(" "),
    soFar: (d) => `${d} so far`,
  },
  fr: {
    about: "À propos", skills: "Compétences", contact: "Contact / CV",
    search: "Chercher un événement ou une année", searchHint: "Événement ou année…", noMatch: (q) => `Aucun résultat pour « ${q} ».`, goTo: (y) => `Aller à ${y}`,
    palette: "Palette", followSystem: "Palette : système", contrast: "Contraste élevé", colourBlind: "Daltonisme",
    language: "Langue", zoom: "Zoom", zoomIn: "Zoom avant", zoomOut: "Zoom arrière", fit: "Tout voir", today: "Aujourd'hui",
    view: "Vue", timeline: "Frise", list: "Liste", display: "Affichage", layout: "Disposition", packed: "Compacte", lanes: "Par groupe",
    show: "Afficher", everything: "Tout", hideMinor: "Sans le mineur", majorOnly: "Le principal", photos: "Photos sur la frise",
    groups: "Groupes", hide: (g) => `Masquer ${g}`, showGroup: (g) => `Afficher ${g}`, none: "Rien à afficher. Réactivez un groupe masqué.",
    play: "Lancer le récit", previous: "Précédent", next: "Suivant", finish: "Terminer", autoplay: "Lecture auto", pause: "Pause", details: "Détails", position: (i, n) => `${i} sur ${n}`,
    close: "Fermer", done: "Fermer", enlarge: "Agrandir l'image", results: "Résultats", watch: "Regarder sur YouTube", kind: { video: "Vidéo", short: "Short", stream: "Live" }, thumbnail: (v) => `Miniature de la vidéo : ${v}`, approx: (d) => `vers ${d}`, partOf: "Fait partie de",
    stage: "Frise chronologique. Glissez pour vous déplacer, faites défiler pour zoomer, cliquez sur un événement pour en savoir plus.",
    overview: "Aperçu de toute la frise. Cliquez ou glissez pour déplacer la vue.",
    period: (a, b) => `${a} à ${b}`,
    help: "Aide et raccourcis",
    helpIntro: "Voici mon portfolio sous forme de frise chronologique. Glissez pour vous déplacer, faites défiler ou pincez pour zoomer, et cliquez sur un événement pour en savoir plus. Les boutons de couleur masquent ou affichent un groupe.",
    keys: [["← →", "Se déplacer sur la frise"], ["+ −", "Zoomer et dézoomer"], ["F", "Tout voir"], ["L", "Passer de la frise à la liste"], ["P", "Lancer le récit"], ["/", "Rechercher"], ["Échap", "Fermer les détails"]],
    span: (years, months) => `Environ ${years ? pluralFr(years, "an", "ans") : `${months} mois`} à l'écran`,
    events: (n) => pluralFr(n, "événement", "événements"),
    duration: (y, m) => [y && pluralFr(y, "an", "ans"), m && `${m} mois`].filter(Boolean).join(" et "),
    soFar: (d) => `${d} à ce jour`,
  },
  ja: {
    about: "自己紹介", skills: "スキル", contact: "連絡先 / 履歴書",
    search: "項目や年を検索", searchHint: "項目や年を検索…", noMatch: (q) => `「${q}」に一致する項目はありません。`, goTo: (y) => `${y}年へ移動`,
    palette: "配色", followSystem: "配色：システムに合わせる", contrast: "ハイコントラスト", colourBlind: "色覚サポート",
    language: "言語", zoom: "ズーム", zoomIn: "拡大", zoomOut: "縮小", fit: "全体表示", today: "今日",
    view: "表示形式", timeline: "年表", list: "リスト", display: "表示設定", layout: "レイアウト", packed: "まとめて表示", lanes: "グループ別",
    show: "表示する項目", everything: "すべて", hideMinor: "細かい項目を除く", majorOnly: "主要な項目のみ", photos: "年表に写真を表示",
    groups: "グループ", hide: (g) => `${g}を非表示`, showGroup: (g) => `${g}を表示`, none: "表示する項目がありません。非表示のグループをオンにしてください。",
    play: "ストーリー再生", previous: "前へ", next: "次へ", finish: "終了", autoplay: "自動再生", pause: "一時停止", details: "詳細", position: (i, n) => `${i} / ${n}`,
    close: "閉じる", done: "閉じる", enlarge: "画像を拡大", results: "主な実績", watch: "YouTubeで見る", kind: { video: "動画", short: "ショート", stream: "ライブ配信" }, thumbnail: (v) => `動画サムネイル「${v}」`, approx: (d) => `${d}頃`, partOf: "関連項目",
    stage: "年表。ドラッグで移動、スクロールで拡大・縮小、項目をクリックすると詳細が表示されます。",
    overview: "年表全体の縮小図。クリックまたはドラッグで表示範囲を移動できます。",
    period: (a, b) => `${a}～${b}`,
    help: "使い方とショートカット",
    helpIntro: "私のポートフォリオを年表にまとめたページです。ドラッグで移動、スクロールまたはピンチで拡大・縮小でき、項目をクリックすると詳細が表示されます。色付きのボタンでグループの表示を切り替えられます。",
    keys: [["← →", "年表を移動"], ["+ −", "拡大・縮小"], ["F", "全体を表示"], ["L", "年表とリストを切り替え"], ["P", "ストーリーを再生"], ["/", "検索"], ["Esc", "詳細を閉じる"]],
    span: (years, months) => `約${years ? `${years}年` : `${months}か月`}分を表示中`,
    events: (n) => `${n}件`,
    duration: (y, m) => [y && `${y}年`, m && `${m}か月`].filter(Boolean).join(""),
    soFar: (d) => `${d}（継続中）`,
  },
};
