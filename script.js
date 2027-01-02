"use strict";

/* ==========================================================================
   Editorial Zine Edition of remispi.github.io
   100% drop-in compatible with text.js, projects.js, images/ and cv.pdf
   ========================================================================== */

const STORAGE_KEY = "language";
const VIEW_STORAGE_KEY = "zine_view";
const ROTATION_MS = 3500;
const ASSET_BASE = document.currentScript?.dataset.assetBase ?? "";

function resolveAsset(path) {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i.test(path)) return path;
  return ASSET_BASE + path;
}

const $ = (selector) => document.querySelector(selector);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

const ZINE_UI = {
  en: {
    skipToWorks: "Skip to works",
    navWorks: "Works",
    navPractice: "Practice",
    navChronology: "Chronology",
    navContact: "Contact",
    viewToggleLabel: "Layout mode",
    viewZine: "Zine",
    viewIndex: "Index",
    printBtn: "Print / PDF",
    viewCv: "CV (PDF)",
    getInTouch: "Contact",
    timelineFallback: "See my timeline",
    worksHeading: "Works",
    practiceHeading: "Practice",
    chronologyHeading: "Chronology",
    contactHeading: "Contact",
    backToTop: "Back to top ↑",
    backStripLeft: "Rémi Paillaud-Iwabuchi · aka JustRemikun, remi.spi",
    entriesCount: (n) => (n === 1 ? "1 entry" : `${n} entries`),
    showAllWorks: (n) => `Show all ${n} entries →`,
    filterAria: "Filter works by category",
    desks: {
      featured: "Highlights",
      all: "All",
      experience: "Internships",
      software: "Software & AI",
      creative: "Content & Esports",
      hardware: "Robotics & Hardware",
    },
    readDossier: "Read more →",
    openExternal: "External link ↗",
    platesCount: (n) => (n === 1 ? "1 picture" : `${n} pictures`),
    highlights: "Highlights & Results",
    prevDossier: "← Prev",
    nextDossier: "Next →",
    closeDossier: "Close ×",
    prevPlate: "← Prev",
    nextPlate: "Next →",
    closeLightbox: "Close ×",
    zoomHint: "Click to enlarge",
    tableNum: "No.",
    tableTitle: "Title",
    tableType: "Type",
    tableDate: "Date",
    tableAction: "Open",
    emptyDesk: "Nothing in this category yet.",
    shortcutsHeading: "Getting around",
    shortcuts: [
      { keys: "← / →", desc: "Previous / next project or picture" },
      { keys: "Esc", desc: "Close the project or picture" },
      { keys: "V", desc: "Switch between the Zine and Index layouts" },
    ],
  },

  fr: {
    skipToWorks: "Aller aux projets",
    navWorks: "Projets",
    navPractice: "Pratique",
    navChronology: "Parcours",
    navContact: "Contact",
    viewToggleLabel: "Mode d'affichage",
    viewZine: "Zine",
    viewIndex: "Index",
    printBtn: "Imprimer / PDF",
    viewCv: "CV (PDF)",
    getInTouch: "Contact",
    timelineFallback: "Voir ma frise chronologique",
    worksHeading: "Projets",
    practiceHeading: "Pratique",
    chronologyHeading: "Parcours",
    contactHeading: "Contact",
    backToTop: "Haut de page ↑",
    backStripLeft: "Rémi Paillaud-Iwabuchi · alias JustRemikun, remi.spi",
    entriesCount: (n) => (n === 1 ? "1 entrée" : `${n} entrées`),
    showAllWorks: (n) => `Voir les ${n} entrées →`,
    filterAria: "Filtrer les projets par rubrique",
    desks: {
      featured: "Sélection",
      all: "Tout",
      experience: "Stages",
      software: "Logiciels & IA",
      creative: "Contenu & E-sport",
      hardware: "Robotique & Matériel",
    },
    readDossier: "En savoir plus →",
    openExternal: "Lien externe ↗",
    platesCount: (n) => (n === 1 ? "1 image" : `${n} images`),
    highlights: "Repères & Résultats",
    prevDossier: "← Préc.",
    nextDossier: "Suiv. →",
    closeDossier: "Fermer ×",
    prevPlate: "← Préc.",
    nextPlate: "Suiv. →",
    closeLightbox: "Fermer ×",
    zoomHint: "Agrandir",
    tableNum: "N°",
    tableTitle: "Titre",
    tableType: "Type",
    tableDate: "Date",
    tableAction: "Ouvrir",
    emptyDesk: "Aucune entrée dans cette rubrique.",
    shortcutsHeading: "Navigation",
    shortcuts: [
      { keys: "← / →", desc: "Projet ou image : précédent / suivant" },
      { keys: "Échap", desc: "Fermer le projet ou l'image" },
      { keys: "V", desc: "Passer de l'affichage Zine à l'affichage Index" },
    ],
  },

  ja: {
    skipToWorks: "作品一覧へスキップ",
    navWorks: "作品",
    navPractice: "活動・技術",
    navChronology: "経歴",
    navContact: "連絡先",
    viewToggleLabel: "表示モード",
    viewZine: "Zine",
    viewIndex: "索引",
    printBtn: "印刷 / PDF",
    viewCv: "履歴書 (PDF)",
    getInTouch: "連絡先",
    timelineFallback: "年表を見る",
    worksHeading: "作品",
    practiceHeading: "活動・技術",
    chronologyHeading: "経歴",
    contactHeading: "連絡先",
    backToTop: "先頭へ戻る ↑",
    backStripLeft: "岩渕怜深（Rémi Paillaud-Iwabuchi）",
    entriesCount: (n) => `${n}件`,
    showAllWorks: (n) => `全${n}件を表示 →`,
    filterAria: "カテゴリで絞り込み",
    desks: {
      featured: "主な作品",
      all: "すべて",
      experience: "インターン",
      software: "ソフト・AI",
      creative: "配信・執筆・大会",
      hardware: "ロボティクス・工作",
    },
    readDossier: "詳細を見る →",
    openExternal: "外部リンク ↗",
    platesCount: (n) => `画像${n}枚`,
    highlights: "主な実績",
    prevDossier: "← 前へ",
    nextDossier: "次へ →",
    closeDossier: "閉じる ×",
    prevPlate: "← 前へ",
    nextPlate: "次へ →",
    closeLightbox: "閉じる ×",
    zoomHint: "拡大表示",
    tableNum: "No.",
    tableTitle: "タイトル",
    tableType: "種類",
    tableDate: "時期",
    tableAction: "開く",
    emptyDesk: "このカテゴリに該当する項目はありません。",
    shortcutsHeading: "操作方法",
    shortcuts: [
      { keys: "← / →", desc: "前後の作品・画像へ移動" },
      { keys: "Esc", desc: "作品・画像を閉じる" },
      { keys: "V", desc: "Zine表示と索引表示を切り替え" },
    ],
  },
};

const DESK_ORDER = ["featured", "all", "experience", "software", "creative", "hardware"];

let lang = initialLanguage();
let viewMode = initialViewMode();
let activeDesk = "featured";
let currentTickerIndex = 0;
let tickerTimer = null;

let activeDossierId = null;
let lastTriggerEl = null;
let lightboxImages = [];
let lightboxIndex = 0;

/* ---------- Persistence ---------- */

function initialLanguage() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEY); } catch { /* storage blocked */ }
  if (Object.hasOwn(TEXT, saved ?? "")) return saved;
  const preferred = (navigator.languages || [navigator.language || "en"])
    .map((code) => code.slice(0, 2).toLowerCase());
  return preferred.find((code) => Object.hasOwn(TEXT, code)) ?? "en";
}

function initialViewMode() {
  let saved = null;
  try { saved = localStorage.getItem(VIEW_STORAGE_KEY); } catch { /* storage blocked */ }
  return saved === "index" ? "index" : "zine";
}

function chooseLanguage(next) {
  if (!Object.hasOwn(TEXT, next)) return;
  lang = next;
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* storage blocked */ }
  render();
}

function chooseViewMode(next) {
  if (next !== "zine" && next !== "index") return;
  viewMode = next;
  try { localStorage.setItem(VIEW_STORAGE_KEY, next); } catch { /* storage blocked */ }
  renderWorksControls();
  renderWorksStage();
  updateTitle();
}

function chooseDesk(next) {
  if (!DESK_ORDER.includes(next)) return;
  activeDesk = next;
  renderWorksControls();
  renderWorksStage();
}

/* ---------- DOM Helpers ---------- */

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function link(href, label, className = "") {
  const node = el("a", className, label);
  node.href = href;
  if (/^https?:\/\//.test(href)) {
    node.target = "_blank";
    node.rel = "noopener noreferrer";
  }
  return node;
}

function todo(label) {
  const t = TEXT[lang];
  return el("span", "todo", `[${t.todo}${t.todoLabels[label] ?? t.contact[label] ?? label}]`);
}

function localized(value) {
  return value !== null && typeof value === "object" ? value[lang] : value;
}

function dates(value) {
  if (!value) return value;
  const ja = lang === "ja";
  const [from, to] = value.split("/").map((part) => part.split("-"));
  const write = ([year, month], withYear = true) => {
    const name = month ? TEXT[lang].months[Number(month) - 1] : "";
    if (ja) return (withYear ? `${year}年` : "") + name;
    return [name, withYear && year].filter(Boolean).join(" ");
  };
  if (!to) return write(from);
  const dash = ja ? "～" : "–";
  if (!to[0]) return write(from) + dash;
  const sameYear = from[0] === to[0];
  return ja ? write(from) + dash + write(to, !sameYear) : write(from, !sameYear) + dash + write(to);
}

function highlighted(string) {
  return string.split("**").map((part, i) => (i % 2 ? el("b", "highlight", part) : part));
}

/* emailWork and emailTft in text.js. */
const isEmail = (key) => key.startsWith("email");

function contactLink(key, label, className = "") {
  const value = contactValue(key, lang);
  if (!value) return todo(key);
  return link(isEmail(key) ? `mailto:${value}` : resolveAsset(value), label, className);
}

/* ---------- Project Numbering & Desk Classification ---------- */

const DEFAULT_PRIORITY = 5;
const HIGH_IMPACT_PRIORITY = 8;

function isHighImpact(row) {
  return row.priority >= HIGH_IMPACT_PRIORITY;
}

function projectPriority(project) {
  const raw = Number(project.priority);
  if (!Number.isFinite(raw)) return DEFAULT_PRIORITY;
  return Math.min(10, Math.max(1, Math.round(raw)));
}

function priorityTier(priority) {
  if (priority >= 9) return "hero";
  if (priority >= 7) return "high";
  if (priority >= 4) return "mid";
  return "low";
}

function chronoKey(project) {
  const displayYear = project.year ?? "";
  const ongoing = displayYear.endsWith("/");
  const source = project.timelineDate || displayYear;
  const [fromStr = "", toStr] = source.split("/");
  const parsePart = (str, isEnd) => {
    if (!str) return 0;
    const [y, m] = str.split("-").map(Number);
    if (!Number.isFinite(y)) return 0;
    return y * 100 + (Number.isFinite(m) ? m : isEnd ? 12 : 1);
  };
  const start = parsePart(fromStr, false);
  const end = ongoing
    ? Infinity
    : toStr
      ? parsePart(toStr, true)
      : parsePart(fromStr, true);
  return { end, start };
}

function compareChrono(a, b) {
  const ka = chronoKey(a);
  const kb = chronoKey(b);
  if (kb.end !== ka.end) return kb.end - ka.end;
  if (kb.start !== ka.start) return kb.start - ka.start;
  return 0;
}

function rowData() {
  return [...PROJECTS]
    .sort(compareChrono)
    .map((project, i, arr) => ({
      ...project,
      priority: projectPriority(project),
      number: arr.length - i,
      desk: classifyProject(project),
    }));
}

/* Filter of each project "category" in projects.js; any other category goes in "software". */
const CATEGORY_DESK = { internship: "experience", content: "creative", tft: "creative", hardware: "hardware" };
const classifyProject = (project) => CATEGORY_DESK[project.category] ?? "software";

function filteredRows() {
  const all = rowData();
  if (activeDesk === "all") return all;
  if (activeDesk === "featured") {
    const featured = all.filter(isHighImpact);
    const pool = featured.length ? featured : all;
    return [...pool].sort((a, b) => b.priority - a.priority);
  }
  return all.filter((row) => row.desk === activeDesk);
}

function padNum(n) {
  return String(n).padStart(2, "0");
}

const IDEAL_SPAN = {
  10: 12,
  9: 8.2,
  8: 6.4,
  7: 5.2,
  6: 4.4,
  5: 4.0,
  4: 3.6,
  3: 3.1,
  2: 2.8,
  1: 2.4,
};

const ROW_TEMPLATES = [
  [12],
  [9, 3],
  [8, 4],
  [6, 6],
  [6, 3, 3],
  [4, 4, 4],
  [3, 3, 3, 3],
];

const FREE_ROW_TEMPLATES = [
  [12],
  [9, 3],
  [3, 9],
  [8, 4],
  [4, 8],
  [6, 6],
  [6, 3, 3],
  [3, 6, 3],
  [3, 3, 6],
  [4, 4, 4],
  [3, 3, 3, 3],
];

/* Compute 12-column spans driven by priority score with zero orphan gaps */
function computeSpans(rows, { monotonic = true } = {}) {
  const n = rows.length;
  if (!n) return [];

  const templates = monotonic ? ROW_TEMPLATES : FREE_ROW_TEMPLATES;
  const dp = Array.from({ length: n + 1 }, () => new Map());
  dp[0].set(12, { cost: 0, prev: null, tpl: null, from: 0 });

  for (let i = 0; i < n; i += 1) {
    for (const [lastSpan, state] of dp[i].entries()) {
      for (const tpl of templates) {
        const k = tpl.length;
        if (i + k > n || (monotonic && tpl[0] > lastSpan)) continue;

        // Enforce within-row priority ordering (higher priority never narrower than lower)
        let violatesOrder = false;
        for (let a = 0; a < k && !violatesOrder; a += 1) {
          for (let b = a + 1; b < k; b += 1) {
            const pa = rows[i + a].priority;
            const pb = rows[i + b].priority;
            if ((pa > pb && tpl[a] < tpl[b]) || (pa < pb && tpl[a] > tpl[b])) {
              violatesOrder = true;
              break;
            }
          }
        }
        if (violatesOrder) continue;

        let cost = state.cost;
        for (let j = 0; j < k; j += 1) {
          const diff = tpl[j] - IDEAL_SPAN[rows[i + j].priority];
          cost += diff * diff;
        }

        // Keep equal-priority items in the same row at the same width when possible
        for (let a = 0; a < k; a += 1) {
          for (let b = a + 1; b < k; b += 1) {
            if (rows[i + a].priority === rows[i + b].priority && tpl[a] !== tpl[b]) {
              cost += 12;
            }
          }
        }
        if (monotonic && i > 0 && rows[i].priority === rows[i - 1].priority && tpl[0] !== lastSpan) {
          cost += 1.5;
        }

        // Slight preference for giving the wider slot to a project with imagery
        if (k === 2 && tpl[0] !== tpl[1]) {
          const wideIdx = tpl[0] > tpl[1] ? 0 : 1;
          const narrowIdx = 1 - wideIdx;
          if (rows[i + wideIdx].images?.length && !rows[i + narrowIdx].images?.length) {
            cost -= 0.2;
          }
        }

        const nextKey = monotonic ? tpl[k - 1] : 0;
        const existing = dp[i + k].get(nextKey);
        if (!existing || cost < existing.cost) {
          dp[i + k].set(nextKey, { cost, prev: lastSpan, tpl, from: i });
        }
      }
    }
  }

  let bestKey = null;
  let bestCost = Infinity;
  for (const [key, state] of dp[n].entries()) {
    if (state.cost < bestCost) {
      bestCost = state.cost;
      bestKey = key;
    }
  }

  const pickedRows = [];
  let cur = n;
  let curKey = bestKey;
  while (cur > 0) {
    const state = dp[cur].get(curKey);
    pickedRows.push(state.tpl);
    cur = state.from;
    curKey = state.prev;
  }
  pickedRows.reverse();
  return pickedRows.flat();
}

/* ---------- Rendering: Header & Chrome ---------- */

function renderChrome() {
  const ui = ZINE_UI[lang];
  const t = TEXT[lang];

  document.documentElement.lang = lang;
  $('meta[name="description"]').content = t.metaDescription;

  $("#skip-link").textContent = ui.skipToWorks;
  $("#issue-stamp").textContent = mainName(lang);
  $("#nav-works").textContent = ui.navWorks;
  $("#nav-practice").textContent = ui.navPractice;
  $("#nav-chronology").textContent = ui.navChronology;
  $("#nav-colophon").textContent = ui.navContact;

  $("#languages").setAttribute("aria-label", t.languageSwitch);
  for (const btn of document.querySelectorAll("#languages button")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  }

  $("#view-toggle").setAttribute("aria-label", ui.viewToggleLabel);
  $("#view-zine-btn").textContent = ui.viewZine;
  $("#view-index-btn").textContent = ui.viewIndex;
  $("#print-btn").textContent = ui.printBtn;

  $("#currently-label").textContent = t.currently;

  /* The Japanese page swaps the two names: 岩渕怜深 is the big one, with its reading above. */
  const japaneseFirst = lang === "ja" && Boolean(JAPANESE_NAME);
  const words = NAME.split(" ").map((word) => el("span", "word", word));
  $("#name").replaceChildren(
    ...(japaneseFirst
      ? JAPANESE_NAME_READING.map(([kanji, reading]) => el("ruby", "", kanji, el("rt", "", reading)))
      : words.flatMap((word, i) => (i ? [" ", word] : [word])))
  );

  const sideName = $("#side-name");
  sideName.hidden = false;
  sideName.className = japaneseFirst ? "side-name" : "hanko-seal";
  sideName.lang = japaneseFirst ? "fr" : "ja";
  sideName.replaceChildren(japaneseFirst ? NAME : JAPANESE_NAME ?? todo("japaneseName"));

  $("#aka").textContent = t.aka;
  $("#roles").textContent = t.roles;
  $("#header-email").replaceChildren(
    ...Object.keys(CONTACT).filter(isEmail).map((key) =>
      el("span", "header-email-line", el("span", "header-email-label", t.contact[key]), contactLink(key, CONTACT[key]))
    )
  );

  const timelineBtn = $("#timeline-btn");
  timelineBtn.textContent = `${t.timelineButton ?? ui.timelineFallback} →`;
  timelineBtn.href = resolveAsset("timeline/");

  $("#about-heading").textContent = t.aboutHeading;
  $("#bio").replaceChildren(
    ...t.bio.map((line) => el("p", "", ...highlighted(line)))
  );

  $("#available-heading").textContent = t.availableHeading;
  $("#available").replaceChildren(
    ...t.available.map((line) => el("p", "", line ?? todo("item")))
  );
  const noticeActions = $("#notice-actions");
  const cvFile = contactValue("cv", lang);
  const cvBtn = cvFile
    ? link(resolveAsset(cvFile), ui.viewCv, "action-btn action-btn-vermilion")
    : todo("cv");
  const contactJump = el("a", "action-btn", ui.getInTouch);
  contactJump.href = "#contact";
  noticeActions.replaceChildren(cvBtn, contactJump);
}

/* ---------- Rendering: Spread 01 Works ---------- */

function renderWorksControls() {
  const ui = ZINE_UI[lang];
  const all = rowData();
  const visible = filteredRows();

  $("#view-zine-btn").setAttribute("aria-pressed", String(viewMode === "zine"));
  $("#view-index-btn").setAttribute("aria-pressed", String(viewMode === "index"));

  $("#works-heading").textContent = ui.worksHeading;
  $("#works-count").textContent = ui.entriesCount(visible.length);

  const filters = $("#desk-filters");
  filters.setAttribute("aria-label", ui.filterAria);
  filters.replaceChildren(
    ...DESK_ORDER.map((desk) => {
      const count =
        desk === "all"
          ? all.length
          : desk === "featured"
            ? (all.filter(isHighImpact).length || all.length)
            : all.filter((r) => r.desk === desk).length;
      const btn = el(
        "button",
        "filter-tab",
        ui.desks[desk],
        el("span", "tab-count", String(count))
      );
      btn.type = "button";
      btn.dataset.desk = desk;
      btn.setAttribute("aria-pressed", String(activeDesk === desk));
      return btn;
    })
  );
}

function buildZineCard(row, span) {
  const ui = ZINE_UI[lang];
  const hasImages = Boolean(row.images?.length);
  const isDispatch = Boolean(row.role);
  const isTypo = !hasImages && !isDispatch;

  const classes = ["zine-card", `priority-${priorityTier(row.priority)}`];
  if (hasImages) classes.push("has-plate");
  if (isDispatch) classes.push("is-dispatch");
  if (isTypo) classes.push("is-typo");
  if (activeDossierId === row.id) classes.push("is-active");

  const card = el("a", classes.join(" "));
  card.href = `#${row.id}`;
  card.dataset.id = row.id;
  card.dataset.priority = String(row.priority);

  const folio = el(
    "div",
    "card-folio",
    el("span", "card-num", `№ ${padNum(row.number)}`),
    el(
      "span",
      "card-meta",
      el("span", "card-type", localized(row.type) || todo("type")),
      el("span", "card-sep", "·"),
      el("span", "", dates(row.year) || todo("year"))
    )
  );
  card.append(folio);

  if (hasImages) {
    const first = row.images[0];
    const img = el("img");
    img.src = resolveAsset(first.src);
    img.alt = localized(first.alt) ?? "";
    img.loading = "lazy";
    img.decoding = "async";

    const plate = el(
      "div",
      "card-plate",
      el("div", "plate-frame", img),
      el(
        "div",
        "plate-caption",
        el("span", "plate-count", ui.platesCount(row.images.length))
      )
    );
    card.append(plate);
  }

  const body = el("div", "card-body");
  if (isTypo) {
    body.append(el("span", "typo-numeral", padNum(row.number)));
  }

  if (row.logo) {
    const titleGroup = el(
      "div",
      "card-title-group",
      el("h3", "card-title", localized(row.title) || todo("title")),
      ...(row.role ? [el("p", "card-role", localized(row.role))] : [])
    );
    const logoImg = el("img", "card-logo");
    logoImg.src = resolveAsset(row.logo.src);
    logoImg.alt = localized(row.logo.alt) ?? "";
    logoImg.loading = "lazy";
    logoImg.decoding = "async";
    body.append(
      el("div", "card-title-row", titleGroup, el("div", "card-logo-box", logoImg))
    );
  } else {
    body.append(el("h3", "card-title", localized(row.title) || todo("title")));
    if (row.role) {
      body.append(el("p", "card-role", localized(row.role)));
    }
  }
  body.append(el("p", "card-excerpt", localized(row.description) || todo("description")));
  card.append(body);

  const footer = el(
    "div",
    "card-footer",
    el("span", "read-cta", ui.readDossier),
    row.link ? el("span", "card-ext-flag", ui.openExternal) : el("span", "")
  );
  card.append(footer);

  const wrapper = el("div", `card-slot-${span}`, card);
  return wrapper;
}

function buildIndexTable(rows) {
  const ui = ZINE_UI[lang];
  const table = el("div", "index-table");
  table.append(
    el(
      "div",
      "index-row index-head",
      el("span", "", ui.tableNum),
      el("span", "", ui.tableTitle),
      el("span", "", ui.tableType),
      el("span", "", ui.tableDate),
      el("span", "index-cta", ui.tableAction)
    )
  );

  for (const row of rows) {
    const titleSpan = el("span", "index-title", localized(row.title) || todo("title"));
    if (row.role) {
      titleSpan.append(el("span", "index-role", `— ${localized(row.role)}`));
    }
    const anchor = el(
      "a",
      activeDossierId === row.id ? "index-row index-item is-active" : "index-row index-item",
      el("span", "index-num", `№ ${padNum(row.number)}`),
      titleSpan,
      el("span", "index-type", localized(row.type) || todo("type")),
      el("span", "index-date", dates(row.year) || todo("year")),
      el("span", "index-cta", ui.readDossier)
    );
    anchor.href = `#${row.id}`;
    anchor.dataset.id = row.id;
    table.append(anchor);
  }
  return table;
}

function renderWorksStage() {
  const ui = ZINE_UI[lang];
  const rows = filteredRows();
  const stage = $("#works-stage");

  if (!rows.length) {
    stage.replaceChildren(el("p", "empty-note", ui.emptyDesk));
    return;
  }

  if (viewMode === "index") {
    stage.replaceChildren(buildIndexTable(rows));
  } else {
    const spans = computeSpans(rows, { monotonic: activeDesk === "featured" });
    const grid = el(
      "div",
      "zine-grid",
      ...rows.map((row, idx) => buildZineCard(row, spans[idx]))
    );
    stage.replaceChildren(grid);
  }

  const allCount = rowData().length;
  if (activeDesk === "featured" && rows.length < allCount) {
    const moreBtn = el("button", "action-btn works-show-all-btn", ui.showAllWorks(allCount));
    moreBtn.type = "button";
    moreBtn.addEventListener("click", () => chooseDesk("all"));
    stage.append(el("div", "works-stage-footer", moreBtn));
  }
}

/* ---------- Rendering: Spread 02 Practice & Specimen ---------- */

function renderPractice() {
  const ui = ZINE_UI[lang];
  const t = TEXT[lang];

  $("#practice-heading").textContent = ui.practiceHeading;

  $("#services-heading").textContent = t.servicesHeading;
  $("#services").replaceChildren(
    ...t.services.map(({ mark, title, items }) =>
      el(
        "div",
        "dept-col",
        el("span", "dept-mark", mark),
        el("h4", "dept-title", title),
        el("p", "dept-items", items)
      )
    )
  );

  $("#skills-heading").textContent = t.skillsHeading;
  $("#skills").replaceChildren(
    ...t.skills.map(({ mark, title, items }) => {
      const chips = items
        .split("·")
        .map((s) => s.trim())
        .filter(Boolean)
        .map((chip) => el("span", "skill-chip", chip));

      return el(
        "div",
        "specimen-row",
        el("span", "specimen-symbol", mark),
        el("h4", "specimen-label", title),
        el("div", "specimen-chips", ...chips)
      );
    })
  );
}

/* ---------- Rendering: Spread 03 Chronology ---------- */

function renderChronology() {
  const ui = ZINE_UI[lang];
  const t = TEXT[lang];

  $("#chronology-heading").textContent = ui.chronologyHeading;

  const chronoTimelineBtn = $("#chronology-timeline-btn");
  chronoTimelineBtn.textContent = `${t.timelineButton ?? ui.timelineFallback} →`;
  chronoTimelineBtn.href = resolveAsset("timeline/");

  $("#education").replaceChildren(
    ...t.education.map(({ years, school, place, detail, icon }) => {
      const isCurrent = years.endsWith("/");
      const right = el("div", "", el("span", "chrono-school", school));
      if (place) right.append(el("span", "chrono-place", place));
      if (detail) right.append(el("span", "chrono-detail", detail));
      const entry = el(
        "div",
        isCurrent ? "chrono-entry is-current" : "chrono-entry",
        el("span", "chrono-years", dates(years)),
        right
      );
      if (icon) {
        const logo = el("img", "chrono-icon");
        logo.src = resolveAsset(icon);
        logo.alt = "";
        entry.append(logo);
      }
      return entry;
    })
  );
}

/* ---------- Rendering: Back Cover / Colophon ---------- */

function renderColophon() {
  const ui = ZINE_UI[lang];
  const t = TEXT[lang];

  $("#shortcuts-heading").textContent = ui.shortcutsHeading;
  $("#contact-heading").textContent = ui.contactHeading;
  $("#colophon-available").replaceChildren(
    ...t.available.map((line) => el("p", "", line ?? todo("item")))
  );

  const contactGrid = $("#contact-links");
  contactGrid.replaceChildren(
    ...Object.keys(CONTACT).map((key) => {
      const value = contactValue(key, lang);
      const label = t.contact[key];
      if (!value) {
        return el("div", "contact-card", todo(key));
      }
      const href = isEmail(key) ? `mailto:${value}` : resolveAsset(value);
      const subText =
        isEmail(key)
          ? value
          : value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
      const card = link(href, "", "contact-card");
      card.append(
        el("span", "", label, el("span", "contact-card-sub", subText)),
        el("span", "contact-arrow", "↗")
      );
      return card;
    })
  );

  $("#shortcuts-legend").replaceChildren(
    ...ui.shortcuts.flatMap(({ keys, desc }) => [
      el("dt", "", el("kbd", "", keys)),
      el("dd", "", desc),
    ])
  );
  $("#colophon-print-btn").textContent = ui.printBtn;
  $("#back-to-top").textContent = ui.backToTop;
  $("#back-strip-left").textContent = ui.backStripLeft;
}

/* ---------- Rotating "currently..." Ticker ---------- */

function showCurrently() {
  const items = TEXT[lang].currentlyItems;
  const node = $("#currently");
  if (!node) return;
  const next = el("span", "", items[currentTickerIndex % items.length] ?? todo("item"));
  next.id = "currently";
  node.replaceWith(next);
}

function updateRotation() {
  clearInterval(tickerTimer);
  if (reducedMotion.matches) return;
  tickerTimer = setInterval(() => {
    currentTickerIndex += 1;
    showCurrently();
  }, ROTATION_MS);
}

/* ---------- Dossier Reading Sheet Modal ---------- */

function dossierList() {
  const filtered = filteredRows();
  if (activeDossierId && filtered.some((r) => r.id === activeDossierId)) {
    return filtered;
  }
  return rowData();
}

function navigateDossier(delta) {
  if (!activeDossierId) return;
  const list = dossierList();
  const idx = list.findIndex((r) => r.id === activeDossierId);
  if (idx === -1) return;
  const target = list[(idx + delta + list.length) % list.length];
  location.hash = `#${target.id}`;
}

function closeDossier() {
  if (!activeDossierId && $("#dossier-backdrop").hidden) return;
  history.pushState(null, "", location.pathname + location.search);
  syncHash();
}

function buildDossierContent(row) {
  const ui = ZINE_UI[lang];
  const t = TEXT[lang];
  const list = dossierList();
  const hasMultiple = list.length > 1;

  const prevBtn = el("button", "dossier-btn", ui.prevDossier);
  prevBtn.type = "button";
  prevBtn.addEventListener("click", () => navigateDossier(-1));

  const nextBtn = el("button", "dossier-btn", ui.nextDossier);
  nextBtn.type = "button";
  nextBtn.addEventListener("click", () => navigateDossier(1));

  const closeBtn = el("button", "dossier-btn dossier-btn-close", ui.closeDossier);
  closeBtn.type = "button";
  closeBtn.addEventListener("click", closeDossier);

  const folio = el(
    "div",
    "dossier-folio",
    el(
      "div",
      "dossier-folio-meta",
      el("span", "dossier-folio-num", `№ ${padNum(row.number)}`),
      el("span", "", `${t.typePrefix}${localized(row.type) || ""}`),
      el("span", "", dates(row.year) || "")
    ),
    el(
      "div",
      "dossier-controls",
      ...(hasMultiple ? [prevBtn, nextBtn] : []),
      closeBtn
    )
  );

  const heading = el("h2", "dossier-title", localized(row.title) || todo("title"));
  heading.id = "dossier-title";
  const header = el("div", row.logo ? "dossier-header has-logo" : "dossier-header");
  if (row.logo) {
    const headerText = el(
      "div",
      "dossier-header-text",
      heading,
      ...(row.role ? [el("p", "dossier-role", localized(row.role))] : [])
    );
    const logoImg = el("img", "dossier-logo");
    logoImg.src = resolveAsset(row.logo.src);
    logoImg.alt = localized(row.logo.alt) ?? "";
    header.append(headerText, el("div", "dossier-logo-box", logoImg));
  } else {
    header.append(heading);
    if (row.role) {
      header.append(el("p", "dossier-role", localized(row.role)));
    }
  }

  const lead = el("p", "dossier-lead", localized(row.description) || todo("description"));
  const parts = [folio, header, lead];

  if (row.link) {
    parts.push(
      el("div", "dossier-link-row", link(row.link, `${t.openProject} ↗`, "action-btn action-btn-ink"))
    );
  }

  if (row.list) {
    const items = localized(row.list) ?? [];
    const ul = el(
      "ul",
      "milestone-list",
      ...items.map((text, idx) =>
        el("li", "", el("span", "milestone-index", padNum(idx + 1)), el("span", "", text))
      )
    );
    parts.push(
      el("div", "dossier-ledger", el("h3", "dossier-subhead", ui.highlights), ul)
    );
  }

  if (row.images?.length) {
    const galleryGrid = el(
      "div",
      row.images.length === 1 ? "plates-grid single" : "plates-grid",
      ...row.images.map((item, idx) => {
        const img = el("img");
        img.src = resolveAsset(item.src);
        img.alt = localized(item.alt) ?? "";
        const btn = el(
          "button",
          "gallery-plate",
          img,
          el(
            "div",
            "gallery-plate-meta",
            el("span", "", ui.zoomHint)
          ),
          ...(localized(item.alt) ? [el("span", "gallery-alt", localized(item.alt))] : [])
        );
        btn.type = "button";
        btn.addEventListener("click", () => openLightbox(row.images, idx));
        return btn;
      })
    );
    parts.push(
      el(
        "div",
        "dossier-gallery",
        el("h3", "dossier-subhead", ui.platesCount(row.images.length)),
        galleryGrid
      )
    );
  }

  if (hasMultiple) {
    const idx = list.findIndex((r) => r.id === row.id);
    const prevRow = list[(idx - 1 + list.length) % list.length];
    const nextRow = list[(idx + 1) % list.length];
    const footerPrev = el("button", "dossier-btn", `← ${localized(prevRow.title)}`);
    footerPrev.type = "button";
    footerPrev.addEventListener("click", () => navigateDossier(-1));
    const footerNext = el("button", "dossier-btn", `${localized(nextRow.title)} →`);
    footerNext.type = "button";
    footerNext.addEventListener("click", () => navigateDossier(1));
    parts.push(el("div", "dossier-footer-nav", footerPrev, footerNext));
  }

  return parts;
}

function updateTitle() {
  if (activeDossierId) {
    const row = rowData().find((r) => r.id === activeDossierId);
    if (row) {
      document.title = `${localized(row.title)} | ${mainName(lang)}`;
      return;
    }
  }
  document.title = mainName(lang);
}

function syncHash() {
  const hash = location.hash.slice(1);
  const backdrop = $("#dossier-backdrop");
  const dialog = $("#dossier-dialog");

  if (hash === "contact") {
    closeLightbox();
    activeDossierId = null;
    backdrop.hidden = true;
    document.body.classList.remove("dossier-open");
    renderWorksStage();
    updateTitle();
    const backCover = $("#colophon");
    backCover.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
    backCover.classList.add("is-highlighted");
    setTimeout(() => backCover.classList.remove("is-highlighted"), 1600);
    return;
  }

  const row = hash ? rowData().find((r) => r.id === hash) : null;
  if (row) {
    if (!activeDossierId) {
      lastTriggerEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    }
    const changed = activeDossierId !== row.id;
    activeDossierId = row.id;
    dialog.replaceChildren(...buildDossierContent(row));
    backdrop.hidden = false;
    backdrop.scrollTop = 0;
    document.body.classList.add("dossier-open");
    renderWorksStage();
    updateTitle();
    if (changed) dialog.focus({ preventScroll: true });
    return;
  }

  // Close dossier if no matching project hash
  const wasOpen = Boolean(activeDossierId);
  closeLightbox();
  activeDossierId = null;
  backdrop.hidden = true;
  document.body.classList.remove("dossier-open");
  updateTitle();
  if (wasOpen) {
    renderWorksStage();
    if (lastTriggerEl && document.contains(lastTriggerEl)) {
      lastTriggerEl.focus({ preventScroll: true });
    }
    lastTriggerEl = null;
  }
}

/* ---------- Plate Lightbox ---------- */

function openLightbox(images, index) {
  lightboxImages = images;
  lightboxIndex = index;
  renderLightbox();
  $("#lightbox").hidden = false;
  document.body.classList.add("lightbox-open");
  $("#lightbox-close").focus({ preventScroll: true });
}

function renderLightbox() {
  if (!lightboxImages.length) return;
  const ui = ZINE_UI[lang];
  const item = lightboxImages[lightboxIndex];
  const img = $("#lightbox-img");
  img.src = resolveAsset(item.src);
  img.alt = localized(item.alt) ?? "";

  $("#lightbox-counter").textContent =
    `${lightboxIndex + 1} / ${lightboxImages.length}`;
  $("#lightbox-caption").textContent = localized(item.alt) ?? "";
  $("#lightbox-prev").textContent = ui.prevPlate;
  $("#lightbox-next").textContent = ui.nextPlate;
  $("#lightbox-close").textContent = ui.closeLightbox;

  const many = lightboxImages.length > 1;
  $("#lightbox-prev").hidden = !many;
  $("#lightbox-next").hidden = !many;
}

function stepLightbox(delta) {
  if (!lightboxImages.length || lightboxImages.length < 2) return;
  lightboxIndex = (lightboxIndex + delta + lightboxImages.length) % lightboxImages.length;
  renderLightbox();
}

function closeLightbox() {
  const lb = $("#lightbox");
  if (lb.hidden) return;
  lb.hidden = true;
  document.body.classList.remove("lightbox-open");
  lightboxImages = [];
}

/* ---------- Main Render ---------- */

function render() {
  renderChrome();
  renderWorksControls();
  renderWorksStage();
  renderPractice();
  renderChronology();
  renderPlacesMap();
  renderColophon();
  showCurrently();

  if (activeDossierId) {
    const row = rowData().find((r) => r.id === activeDossierId);
    if (row) $("#dossier-dialog").replaceChildren(...buildDossierContent(row));
  }
  if (!$("#lightbox").hidden) {
    renderLightbox();
  }
  updateTitle();
}

/* ---------- Events ---------- */

$("#languages").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) chooseLanguage(button.dataset.lang);
});

$("#view-toggle").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) chooseViewMode(button.dataset.view);
});

$("#desk-filters").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (button) chooseDesk(button.dataset.desk);
});

/* Prints the CV in the page's language, not the page. Phones, and browsers that cannot
   show PDFs in a page, open the CV instead. */
function printCv() {
  const file = resolveAsset(contactValue("cv", lang));
  if (!navigator.pdfViewerEnabled || matchMedia("(pointer: coarse)").matches) {
    window.open(file, "_blank", "noopener");
    return;
  }
  $("#cv-print-frame")?.remove();
  const frame = el("iframe", "cv-print-frame");
  frame.id = "cv-print-frame";
  frame.tabIndex = -1;
  frame.setAttribute("aria-hidden", "true");
  frame.addEventListener("load", () => {
    try {
      frame.contentWindow.focus();
      frame.contentWindow.print();
    } catch {
      window.location.href = file;
    }
  });
  frame.src = file;
  document.body.append(frame);
}

$("#print-btn").addEventListener("click", printCv);
$("#colophon-print-btn").addEventListener("click", printCv);
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && !event.shiftKey && !event.altKey && event.key.toLowerCase() === "p") {
    event.preventDefault();
    printCv();
  }
});

$("#dossier-backdrop").addEventListener("click", (event) => {
  if (event.target === $("#dossier-backdrop")) closeDossier();
});

$("#lightbox").addEventListener("click", (event) => {
  if (event.target === $("#lightbox") || event.target === $(".lightbox-stage")) {
    closeLightbox();
  }
});
$("#lightbox-prev").addEventListener("click", () => stepLightbox(-1));
$("#lightbox-next").addEventListener("click", () => stepLightbox(1));
$("#lightbox-close").addEventListener("click", closeLightbox);

document.addEventListener("keydown", (event) => {
  const lbOpen = !$("#lightbox").hidden;

  if (event.key === "Escape") {
    if (lbOpen) {
      closeLightbox();
    } else if (activeDossierId) {
      closeDossier();
    }
    return;
  }

  if (event.key === "ArrowLeft") {
    if (lbOpen) {
      event.preventDefault();
      stepLightbox(-1);
    } else if (activeDossierId) {
      event.preventDefault();
      navigateDossier(-1);
    }
    return;
  }

  if (event.key === "ArrowRight") {
    if (lbOpen) {
      event.preventDefault();
      stepLightbox(1);
    } else if (activeDossierId) {
      event.preventDefault();
      navigateDossier(1);
    }
    return;
  }

  if (
    event.key.toLowerCase() === "v" &&
    !event.ctrlKey &&
    !event.metaKey &&
    !event.altKey &&
    !lbOpen &&
    !activeDossierId
  ) {
    const tag = document.activeElement?.tagName;
    if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
      chooseViewMode(viewMode === "zine" ? "index" : "zine");
    }
  }
});

addEventListener("hashchange", syncHash);
reducedMotion.addEventListener("change", updateRotation);

render();
syncHash();
updateRotation();
