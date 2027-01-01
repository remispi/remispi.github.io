"use strict";

/* The drawing, packing and ruler follow Timeline Buddy; the events come from text.js, projects.js, videos.js and timeline.js. */

const $ = (id) => document.getElementById(id);
const DAY = 864e5, MONTH = 30.436875 * DAY, YEAR = 365.2425 * DAY;
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const prefersLight = matchMedia("(prefers-color-scheme: light)");
const small = matchMedia("(max-width: 760px)");   // phones
const VIEWS = ["about", "skills", "contact"];

const store = {
  get(key) { try { return localStorage.getItem(key); } catch { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch { /* storage blocked */ } },
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

/* ---------- Language ---------- */

let lang = (() => {
  const wanted = [store.get("language"), ...navigator.languages.map((code) => code.slice(0, 2).toLowerCase())];
  return wanted.find((code) => Object.hasOwn(TEXT, code ?? "")) ?? "en";
})();
const t = (key, ...args) => { const v = UI[lang][key]; return typeof v === "function" ? v(...args) : v; };
/* A plain string is shared by all languages; an object holds one per language. */
const localized = (value) => (value !== null && typeof value === "object" ? value[lang] : value);
const todo = (label) => `<span class="todo">[${esc(TEXT[lang].todo + (TEXT[lang].todoLabels[label] ?? label))}]</span>`;
const orTodo = (value, label) => (value == null ? todo(label) : esc(value));

/* ---------- Events ---------- */

const time = (y, m = 0, d = 1) => Date.UTC(y, m, d);
const now = () => { const n = new Date(); return Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()); };

/* "2026-04/2026-07" -> start and end times. A day or a month counts as a dot, a year alone as the whole year. */
function readDate({ year, until, dot }) {
  const [from, to] = year.split("/").map((date) => date.split("-").map(Number));
  const start = time(from[0], (from[1] ?? 1) - 1, from[2] ?? 1);
  const after = ([y, m]) => (until ? time(y, (m ?? 1) - 1) : m ? time(y, m) : time(y + 1));
  const ongoing = Boolean(to && !to[0]);
  const end = ongoing ? null : to ? after(to) : from[1] || dot ? null : after(from);
  return { start, end, ongoing, hasMonths: Boolean(from[1]) };
}

/* text.js and projects.js write paths from the main page, one folder up. */
const fromMain = (path) => (/^(https?:|\/)/.test(path) ? path : `../${path}`);

const EVENTS = [
  ...TEXT.en.education.map((school, i) => ({
    id: SCHOOL_IDS[i], group: "education", year: school.years, school: i,
  })),
  ...PROJECTS.map((project) => ({
    ...project,
    year: project.timelineDate ?? project.year,
    group: CATEGORY_GROUP[project.category] ?? "projects",
    importance: project.major || project.category === "internship" ? 3 : 2,
    images: project.images?.map((image) => ({ ...image, src: fromMain(image.src) })),
    logo: project.logo ? { ...project.logo, src: fromMain(project.logo.src) } : null,
  })),
  ...PROJECTS.flatMap((project) => (project.results ?? []).map((result, i) => ({ ...result, group: CATEGORY_GROUP[project.category] ?? "projects", result: i, parent: project.id }))),
  ...PLACES.map((place) => ({ ...place, group: "places" })),
  ...HOBBIES.map((hobby) => ({ ...hobby, group: "hobbies" })),
  ...VIDEOS.map(([date, kind, channel, youtube, seconds, title]) => ({
    id: `video-${date}`, year: date.slice(0, 10), group: "videos", kind, channel, title, seconds,
    link: `https://www.youtube.com/watch?v=${youtube}`, thumbnail: `images/videos/${date}.webp`,
  })),
].filter((e) => e.year).map((e) => ({ ...e, imp: e.thumbnail ? 1 : e.importance ?? IMPORTANCE[e.id] ?? 2, ...readDate(e) }));

const byId = new Map(EVENTS.map((e) => [e.id, e]));
const groupOf = (e) => GROUPS.find((g) => g.id === e.group);
/* Groups that start hidden come last in the buttons and lanes. */
const ordered = [...GROUPS].sort((a, b) => Boolean(a.off) - Boolean(b.off));
const isPeriod = (e) => e.ongoing || e.end !== null;
const endOf = (e) => (e.ongoing ? now() : e.end ?? e.start);

const titleOf = (e) => (e.school !== undefined ? TEXT[lang].education[e.school].school : localized(e.title) ?? "TODO");
const imageOf = (e) => e.thumbnail ?? e.images?.[0]?.src ?? "";
/* "Dec 2024: 8th in..." -> "8th in...": the date is shown on its own. */
function resultLine({ parent, result }) {
  const line = (localized(PROJECTS.find((p) => p.id === parent).list)?.[result] ?? "").replace(/^[^:：]*[:：]\s*/, "");
  return line.charAt(0).toUpperCase() + line.slice(1);
}
const typeOf = (e) => (e.group === "work" ? "" : localized(e.type) ?? "");   // the group already says "Internships"
function noteOf(e) {
  if (e.school !== undefined) {
    const { place, detail } = TEXT[lang].education[e.school];
    return [place, detail].filter(Boolean).join(" · ");
  }
  if (e.result !== undefined) return resultLine(e);
  return localized(e.description) ?? "";
}

/* "2022-06/2022-08" -> Jun–Aug 2022, as on the main site. */
function dates(value) {
  const { approx } = value;
  if (typeof value !== "string") return approx ? t("approx", dates(value.year)) : dates(value.year);
  const ja = lang === "ja";
  const [from, to] = value.split("/").map((date) => date.split("-"));
  const write = ([year, month, day], withYear = true) => {
    const name = month ? TEXT[lang].months[month - 1] : "";
    if (ja) return (withYear ? `${year}年` : "") + name + (day ? `${Number(day)}日` : "");
    return [day && Number(day), name, withYear && year].filter(Boolean).join(" ");
  };
  if (!to) return write(from);
  const dash = ja ? "～" : "–";
  if (!to[0]) return write(from) + dash;
  if (from.join() === to.join()) return write(from);
  const sameYear = from[0] === to[0];
  return ja ? write(from) + dash + write(to, !sameYear) : write(from, !sameYear) + dash + write(to);
}
/* Only for periods whose months are known. */
function durationOf(e) {
  if (e.seconds) { const s = e.seconds, pad = (n) => String(n).padStart(2, "0"); return s < 3600 ? `${Math.floor(s / 60)}:${pad(s % 60)}` : `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`; }
  if (!isPeriod(e) || !e.hasMonths) return "";
  const [from, to] = e.year.split("/");
  if (from === to) return "";
  const a = new Date(e.start), b = new Date(endOf(e));
  const months = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + b.getUTCMonth() - a.getUTCMonth();
  if (months < 1) return "";
  const text = t("duration", Math.floor(months / 12), months % 12);
  return e.ongoing ? t("soFar", text) : text;
}

/* ---------- Palette ---------- */

const rays = (angles, shape) => angles.map((r) => shape.replace("/>", ` transform="rotate(${r} 12 12)"/>`)).join("");
const LOGOS = {
  sakura: rays([0, 72, 144, 216, 288], '<ellipse cx="12" cy="7.2" rx="3.4" ry="4.6"/>') + '<circle cx="12" cy="12" r="2.2" style="fill:var(--on-accent)"/>',
  midnight: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 15.4A7 7 0 0 1 15.5 3.5Z"/>',
  daylight: '<circle cx="12" cy="12" r="4.2"/>' + rays([0, 45, 90, 135, 180, 225, 270, 315], '<rect x="11" y="1.8" width="2" height="4" rx="1"/>'),
  contrast: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17Z"/>',
  dusk: '<path d="M5 15a7 7 0 0 1 14 0Z"/><rect x="3" y="16.5" width="18" height="2" rx="1"/><rect x="6" y="20" width="12" height="1.8" rx="0.9"/>',
};
function applyPalette() {
  const root = document.documentElement;
  const chosen = $("palette").value;
  const palette = chosen !== "system" ? chosen : (root.dataset.theme ? root.dataset.theme === "light" : prefersLight.matches) ? "daylight" : "sakura";
  root.dataset.palette = palette;
  root.dataset.cb = $("cb").checked ? "on" : "off";
  $("logo").innerHTML = LOGOS[palette];
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue("--bg").trim();
}
$("palette").value = Object.hasOwn(LOGOS, store.get("palette") ?? "") ? store.get("palette") : "system";
$("cb").checked = store.get("colour-blind") === "on";
$("palette").addEventListener("change", () => { store.set("palette", $("palette").value); applyPalette(); });
$("cb").addEventListener("change", () => { store.set("colour-blind", $("cb").checked ? "on" : "off"); applyPalette(); });
prefersLight.addEventListener("change", applyPalette);
new MutationObserver(applyPalette).observe(document.documentElement, { attributeFilter: ["data-theme"] });
/* On phones the palette moves into the Display menu. */
function placePalette() { (small.matches ? $("settings-small") : $("settings")).append($("palette-set")); }
small.addEventListener("change", placePalette);

/* ---------- View: time <-> pixels ---------- */

const stage = $("stage"), listEl = $("list"), panel = $("panel"), storyEl = $("storybox"), overview = $("overview"), tip = $("tip");
const view = { t0: 0, scale: DAY };   // scale: milliseconds per pixel
const settings = { layout: "packed", minImp: 1, photos: true };
const hidden = new Set(GROUPS.filter((g) => g.off).map((g) => g.id));
let W = 800, viewMode = "timeline", selected = null, filterText = "";
let pendingRange = null, tween = null, scrollToAxis = true, scrollToSelected = false;
const xOf = (time_) => (time_ - view.t0) / view.scale;
const tAt = (x) => view.t0 + x * view.scale;
const visibleEvents = () => EVENTS.filter((e) => !hidden.has(e.group) && e.imp >= settings.minImp);
const T_MIN = time(1960), T_MAX = time(2070);

function clampView() {
  view.scale = Math.min((60 * YEAR) / Math.max(W, 300), Math.max((W > 760 ? 3 : 1) * MONTH / Math.max(W, 300), view.scale));
  view.t0 = Math.min(T_MAX - W * view.scale, Math.max(T_MIN, view.t0));
}
function zoomAt(factor, x) {
  tween = null;
  const at = tAt(x);
  view.scale *= factor; clampView();
  view.t0 = at - x * view.scale; clampView();
  schedule();
}
function panBy(pixels) { tween = null; view.t0 += pixels * view.scale; clampView(); schedule(); }
function showRange(from, to, animate, room = false) { pendingRange = { from, to, animate, room }; schedule(); }
const extent = (evs) => [Math.min(...evs.map((e) => e.start)), Math.max(...evs.map(endOf))];
function fitAll(animate) {
  const evs = visibleEvents();
  if (!evs.length) return;
  scrollToAxis = true;
  showRange(...extent(evs), animate, true);
}
function focusEvent(e) {
  const end = endOf(e), length = end - e.start;
  const padded = Math.max(length * 1.6, 3 * YEAR);
  scrollToSelected = true;
  showRange(e.start - (padded - length) / 2, end + (padded - length) / 2, true);
}

/* ---------- Layout: rows without overlaps ---------- */

const ROW = 34, VIDEO_ROW = 16, VIDEO_LABEL = 180, TOP = 14, LANE_H = 28, RULER = 52;
const DOT = { 1: 10, 2: 14, 3: 18 };
const FONTS = { 1: "400 12px", 2: "500 13px", 3: "600 14px" };
const measure = document.createElement("canvas").getContext("2d");
const widths = new Map();
function textW(text, imp) {
  const key = `${imp}|${text}`;
  if (!widths.has(key)) {
    measure.font = `${FONTS[imp]} ${getComputedStyle(document.body).fontFamily}`;
    widths.set(key, Math.ceil(measure.measureText(text).width) + 1);
  }
  return widths.get(key);
}

let G = { items: [], lanes: [], Ha: 0, Hb: 0 };

/* Video titles show once a day is at least 8 pixels wide. */
const videoTitles = () => DAY / view.scale >= 8;
const rowHeight = (g) => (g.id === "videos" && !videoTitles() ? VIDEO_ROW : ROW);

/* Where the label can go: inside the bar, or on either side of the bar or dot. */
function geom(e) {
  const isVideo = e.group === "videos";
  if (isVideo && !videoTitles()) {
    const x = xOf(e.start);
    return { e, x1: x, x2: x, d: 10, bare: true, options: [{ l: x - 4, r: x + 4, flip: false }] };
  }
  const label = titleOf(e), img = settings.photos && !isVideo ? imageOf(e) : "";
  const w = isVideo ? Math.min(textW(label, e.imp), VIDEO_LABEL) : textW(label, e.imp);
  const d = DOT[e.imp], lw = w + 16 + (img ? 28 : 0);
  const x1 = xOf(e.start);
  let x2 = x1, inside = false, cut = false, options;
  if (isPeriod(e)) {
    x2 = Math.max(xOf(endOf(e)), x1 + 6);
    inside = x2 - x1 >= lw + 6;
    options = inside ? [{ l: x1, r: x2, flip: false }] : [{ l: x1, r: x2 + 8 + lw, flip: false }, { l: x1 - 8 - lw, r: x2, flip: true }];
  } else {
    options = [{ l: x1 - d / 2, r: x1 + d / 2 + 6 + lw, flip: false }, { l: x1 - d / 2 - 6 - lw, r: x1 + d / 2, flip: true }];
  }
  if (options.length > 1) {
    const onScreen = x1 >= 0 && x2 <= W;
    const usable = options.filter((o) => o.l >= 4 && (!onScreen || o.r <= W - 4));
    if (!usable.length && isPeriod(e) && x2 - x1 > 80) {   // no room on either side: shorten it inside the bar
      inside = cut = true;
      options = [{ l: x1, r: x2, flip: false }];
    } else options = usable.length ? usable : options.slice(0, 1);
  }
  return { e, x1, x2, w, d, inside, cut, img, label, options };
}

function packRows(list) {
  const rows = [];
  const fits = (row, o) => !rows[row] || rows[row].every(([l, r]) => o.r + 8 <= l || o.l >= r + 8);
  // Of two free sides, prefer the one that covers fewer bars and dots.
  const crowd = (o, self) => list.filter((p) => p !== self && o.l < p.x2 + 6 && o.r + 6 > p.x1).length;
  for (const p of [...list].sort((a, b) => a.e.start - b.e.start || endOf(b.e) - endOf(a.e))) {
    let best = null;
    for (const o of p.options) {
      let row = 0;
      while (!fits(row, o)) row++;
      const c = p.options.length > 1 ? crowd(o, p) : 0;
      if (!best || row < best.row || (row === best.row && c < best.c)) best = { row, o, c };
    }
    Object.assign(p, best.o, { row: best.row });
    (rows[best.row] ??= []).push([best.o.l, best.o.r]);
  }
  return rows.length;
}

function layout(evs) {
  const items = evs.map(geom);
  G = { items, lanes: [], Ha: 0, Hb: 0 };
  if (settings.layout === "lanes") {
    let y = TOP;
    for (const g of ordered) {
      const list = items.filter((p) => p.e.group === g.id);
      if (!list.length) continue;
      const n = packRows(list);
      G.lanes.push({ g, y: y - 6 });
      const row = rowHeight(g);
      for (const p of list) { p.side = "below"; p.y = y + LANE_H + p.row * row; }
      y += LANE_H + n * row + 14;
    }
    G.Hb = y + 24;
    return;
  }
  const below = items.filter((p) => groupOf(p.e).side === "below"), nBelow = packRows(below);
  // Above the line, each group has its own rows.
  let up = 0;
  for (const g of GROUPS.filter(({ side }) => side === "above")) {
    const list = items.filter((p) => p.e.group === g.id), row = rowHeight(g);
    const n = packRows(list);
    for (const p of list) { p.side = "above"; p.y = -up - (p.row + 1) * row - (p.bare ? 4 : 0); }
    if (n) up += n * row + (row === ROW ? 0 : 10);
  }
  G.Ha = up ? up + 18 : 0;
  for (const p of items) if (p.side === "above") p.y += G.Ha;
  for (const p of below) { p.side = "below"; p.y = TOP + p.row * ROW; }
  G.Hb = TOP + nBelow * ROW + 24;
}

/* ---------- Drawing ---------- */

let frame = 0, lastHa = 0;
/* Scroll position where the rows above the year line fill at most half the height. */
const restTop = (above) => Math.max(0, above - stage.clientHeight * 0.5);
function schedule() { frame ||= requestAnimationFrame(() => { frame = 0; draw(); }); }

/* Redrawing replaces the buttons, so the focused one is found again. */
function keepFocus(container, redraw) {
  const id = container.contains(document.activeElement) ? document.activeElement.dataset.id : null;
  redraw();
  if (id) container.querySelector(`[data-id="${id}"]`)?.focus({ preventScroll: true });
}

function draw() {
  const width = (viewMode === "list" ? listEl : stage).clientWidth || W;
  if (width !== W) { view.scale *= W / width; W = width; }   // same stretch of time in a resized window
  if (pendingRange) {
    const { from, to, animate, room } = pendingRange;
    pendingRange = null;
    const left = room ? 24 : 0, right = room ? (W > 520 ? 60 : 24) : 0;
    const scale = (to - from) / Math.max(W - left - right, 120);
    const t0 = from - left * scale;
    if (animate && !reducedMotion.matches) {
      tween = {
        from: { centre: view.t0 + (W * view.scale) / 2, scale: view.scale },
        to: { centre: t0 + (W * scale) / 2, scale },
        start: performance.now(),
      };
    } else { Object.assign(view, { t0, scale }); tween = null; }
  }
  if (tween) {
    const k = Math.min(1, (performance.now() - tween.start) / 520);
    const ease = k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2;
    view.scale = Math.exp(Math.log(tween.from.scale) + Math.log(tween.to.scale / tween.from.scale) * ease);
    view.t0 = tween.from.centre + (tween.to.centre - tween.from.centre) * ease - (W * view.scale) / 2;
    if (k >= 1) tween = null; else schedule();
  }
  clampView();
  const evs = visibleEvents();
  if (viewMode === "list") keepFocus(listEl, () => drawList(evs));
  else {
    layout(evs);
    drawRuler();
    const top = stage.scrollTop;
    keepFocus(stage, drawEvents);
    if (G.Ha !== lastHa) {   // rows came or went above the year line: keep the line in view, or where it was if the visitor scrolled
      const next = Math.abs(top - restTop(lastHa)) < 2 ? restTop(G.Ha) : Math.max(0, top + G.Ha - lastHa);
      stage.scrollTop = next;
      if (drag?.type === "pan") drag.top += next - top;
      lastHa = G.Ha;
    }
    if (!tween) settleScroll();
  }
  drawOverview(evs);
  const months = Math.round((W * view.scale) / MONTH);
  $("readout").textContent = viewMode === "list" ? t("events", evs.length) : t("span", months >= 24 ? Math.round(months / 12) : 0, months);
}

function settleScroll() {
  const item = scrollToSelected && G.items.find((p) => p.e.id === selected);
  if (item) {
    const y = item.y + (item.side === "below" ? G.Ha + RULER : 0);
    const top = stage.scrollTop + RULER, bottom = stage.scrollTop + stage.clientHeight - RULER;
    if (y < top || y + ROW > bottom) stage.scrollTop = y - stage.clientHeight / 2;
  } else if (scrollToAxis) stage.scrollTop = restTop(G.Ha);
  scrollToSelected = scrollToAxis = false;
}

/* Ticks every 1, 2, 5... years or every 1, 3, 6 months. */
function drawRuler() {
  const steps = [[1, MONTH, 44], [3, 3 * MONTH, 44], [6, 6 * MONTH, 44], ...[1, 2, 5, 10, 20].map((n) => [n * 12, n * YEAR, 62])];
  const [step] = steps.find(([, ms, px]) => ms / view.scale >= px) ?? steps.at(-1);
  const byYear = step >= 12, last = tAt(W);
  const firstYear = new Date(view.t0).getUTCFullYear(), lastYear = new Date(last).getUTCFullYear();
  const today = xOf(now()), chip = textW(t("today"), 1) / 2 + 8;
  let ruler = "", grid = "";
  if (byYear) ruler += `<span class="maj" style="left:12px">${esc(t("period", firstYear, lastYear))}</span>`;
  const begin = byYear ? Math.floor(firstYear / (step / 12)) * step : firstYear * 12;
  for (let m = begin; time(Math.floor(m / 12), m % 12) <= last; m += step) {
    const year = Math.floor(m / 12), month = m % 12, x = xOf(time(year, month));
    const strong = byYear ? year % ((step / 12) * 10) === 0 : month === 0;
    if (!byYear && month === 0) {
      const next = xOf(time(year + 1));
      let lx = Math.min(Math.max(x, 0) + 10, next - 44);
      if (lx < today + chip && lx + 36 > today - chip) lx = today < lx + 18 ? today + chip + 4 : today - chip - 40;
      if (next > 30) ruler += `<span class="maj" style="left:${lx}px">${year}</span>`;
    }
    if (x < -80) continue;
    ruler += `<span class="tk${strong ? " strong" : ""}" style="left:${x}px"></span><span class="min${strong && byYear ? " strong" : ""}" style="left:${x}px">${byYear ? year : esc(TEXT[lang].months[month])}</span>`;
    grid += `<i${strong ? ' class="strong"' : ""} style="left:${x}px"></i>`;
  }
  if (today > -2 && today < W + 2) {
    ruler += `<span class="now-chip" style="left:${Math.min(today, W - chip)}px">${esc(t("today"))}</span>`;
    grid += `<i class="now" style="left:${today - 1}px"></i>`;
  }
  $("ruler").innerHTML = ruler;
  $("grid-a").innerHTML = grid;
  $("grid").innerHTML = grid + G.lanes.map((lane) => `<b class="lane-sep" style="top:${lane.y}px"></b>`).join("");
}

function matches(e, q) {
  return [titleOf(e), localized(e.role) ?? "", noteOf(e), localized(groupOf(e).name), localized(e.type) ?? ""].some((s) => s.toLowerCase().includes(q));
}

function drawEvents() {
  $("canvas-a").style.height = `${G.Ha}px`;
  $("canvas").style.height = `${Math.max(G.Hb, stage.clientHeight - RULER - G.Ha)}px`;
  const q = filterText.trim().toLowerCase();
  const out = { above: "", below: "" };
  for (const { g, y } of G.lanes) out.below += `<div class="lane-h" style="--c:var(--${g.color});top:${y + 4}px"><i></i>${esc(localized(g.name))}</div>`;
  for (const p of [...G.items].sort((a, b) => a.e.start - b.e.start)) {
    if (p.r < -40 || p.l > W + 40) continue;
    const { e } = p;
    const state = `imp${e.imp}${e.id === selected ? " sel" : ""}${q && !/^\d+$/.test(q) && !matches(e, q) ? " faded" : ""}`;
    const attributes = `data-id="${e.id}" aria-label="${esc(`${titleOf(e)}, ${dates(e)}`)}"`;
    const color = groupOf(e).color;
    const style = `--c:var(--${color});--on:var(--${color === "muted" ? "bg" : "on-tier"});--d:${p.d}px;top:${p.y}px;`;
    const label = `${p.img ? `<img class="thumb" src="${esc(p.img)}" alt="" draggable="false">` : ""}<span>${esc(p.label)}</span>`;
    if (p.bare) {
      out[p.side] += `<button type="button" class="ev vid ${state}" ${attributes} style="${style}left:${p.x1 - 8}px"><span class="dot"></span></button>`;
      continue;
    }
    if (!isPeriod(e)) {
      out[p.side] += `<button type="button" class="ev pt${p.flip ? " flip" : ""}${e.group === "videos" ? " vid-long" : ""} ${state}" ${attributes} style="${style}left:${p.flip ? p.x1 + p.d / 2 : p.x1 - p.d / 2}px"><span class="dot"></span><span class="lb">${label}</span></button>`;
      continue;
    }
    const left = Math.max(p.x1, -40), width = Math.max(Math.min(p.x2, W + 40) - left, 6);
    const labelW = p.w + (p.img ? 28 : 0);
    const place = p.cut ? `left:10px;max-width:${width - 20}px` : p.inside ? `left:${Math.min(Math.max(10, 10 - left), p.x2 - left - labelW - 10)}px` : p.flip ? "right:calc(100% + 8px)" : `left:${p.x2 - left + 8}px`;
    out[p.side] += `<button type="button" class="ev pd${p.inside ? "" : " out"}${e.ongoing ? " ongoing" : ""}${e.approx ? " approx" : ""} ${state}" ${attributes} style="${style}left:${left}px;width:${width}px"><span class="bar"></span><span class="lb${p.cut ? " cut" : ""}" style="${place}">${label}</span></button>`;
  }
  $("events-a").innerHTML = out.above;
  $("events").innerHTML = out.below;
}

/* Newest first, grouped by year. */
function drawList(all) {
  const q = filterText.trim().toLowerCase();
  const evs = all.filter((e) => !q || e.year.includes(q) || matches(e, q)).sort((a, b) => b.start - a.start || endOf(b) - endOf(a));
  if (!evs.length) { listEl.innerHTML = `<p class="none">${esc(q ? t("noMatch", filterText.trim()) : t("none"))}</p>`; return; }
  let html = "", lastYear = "";
  for (const e of evs) {
    const year = e.year.slice(0, 4), g = groupOf(e), img = imageOf(e), note = noteOf(e);
    if (year !== lastYear) html += `<div class="yr"><h2>${year}</h2></div>`;
    lastYear = year;
    const meta = [localized(g.name), e.kind ? t("kind")[e.kind] : typeOf(e), durationOf(e)].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i);
    html += `<button type="button" class="row${e.id === selected ? " sel" : ""}" data-id="${e.id}" style="--c:var(--${g.color})"><span class="when">${esc(dates(e))}</span><span class="sw"></span>`
      + `<span><span class="t imp${e.imp}">${esc(titleOf(e))}${e.role ? `<br>${esc(localized(e.role))}` : ""}</span><br><span class="m">${esc(meta.join(" · "))}</span>${note ? `<span class="n">${esc(note)}</span>` : ""}</span>`
      + `${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ""}</button>`;
  }
  listEl.innerHTML = html;
}

function overviewRange(evs = visibleEvents()) {
  let [a, b] = evs.length ? extent(evs) : [view.t0, tAt(W)];
  if (viewMode !== "list") { a = Math.min(a, view.t0); b = Math.max(b, tAt(W)); }
  const pad = (b - a) * 0.03;
  return [a - pad, b + pad];
}
function drawOverview(evs) {
  const [a, b] = overviewRange(evs), k = (overview.clientWidth || W) / (b - a);
  const year = (ms) => new Date(ms).getUTCFullYear();
  let html = "";
  for (const e of evs) {
    const g = groupOf(e), x = (e.start - a) * k, lane = GROUPS.indexOf(g) * 3.6;
    html += isPeriod(e)
      ? `<span class="o-ev" style="--c:var(--${g.color});left:${x}px;width:${Math.max((endOf(e) - e.start) * k, 2)}px;top:${6 + lane}px"></span>`
      : `<span class="o-pt" style="--c:var(--${g.color});left:${x}px;top:${3 + lane}px"></span>`;
  }
  html += `<span class="o-lab" style="left:8px">${year(a)}</span><span class="o-lab" style="right:8px">${year(b)}</span>`;
  if (viewMode !== "list") html += `<span class="win" style="left:${(view.t0 - a) * k}px;width:${Math.max(W * view.scale * k, 4)}px"></span>`;
  overview.innerHTML = html;
  overview.setAttribute("aria-valuenow", String(Math.round(((view.t0 + (W * view.scale) / 2 - a) / (b - a)) * 100)));
  overview.setAttribute("aria-valuetext", t("period", year(view.t0), year(tAt(W))));
}

function drawChips() {
  $("chips").innerHTML = ordered.map((g) => {
    const on = !hidden.has(g.id), name = localized(g.name);
    return `<button type="button" class="chip" data-g="${g.id}" aria-pressed="${on}" style="--c:var(--${g.color})" title="${esc(t(on ? "hide" : "showGroup", name))}"><i></i>${esc(name)} <span class="n">${EVENTS.filter((e) => e.group === g.id).length}</span></button>`;
  }).join("");
}

/* ---------- Details pop-up. The URL hash says what is open. ---------- */

function go(id) {
  if (location.hash === `#${id}`) route(); else location.hash = id;
}
function closePanel() {
  const from = selected ?? location.hash.slice(1);
  if (location.hash) history.pushState(null, "", location.pathname + location.search);
  route();
  (document.querySelector(`[data-go="${from}"]`) ?? document.querySelector(`.ev[data-id="${from}"], .row[data-id="${from}"]`) ?? stage).focus({ preventScroll: true });
}

function route(event) {
  const id = location.hash.slice(1), e = byId.get(id);
  const open = e || VIEWS.includes(id) ? id : null;
  const changed = open !== panel.dataset.open;
  selected = e?.id ?? null;
  if (e && storyEl.hidden === false) closeStory();
  hideTip();
  panel.dataset.open = open ?? "";
  if (!open && panel.open) panel.close();
  if (open) {
    $("panel-title").innerHTML = e ? esc(titleOf(e)) + (e.role ? `<br>${esc(localized(e.role))}` : "") : esc(t(open));
    $("panel-body").innerHTML = e ? eventBody(e) : viewBody[open]();
    if (!panel.open) panel.showModal();
    else if (changed) $("panel-title").focus({ preventScroll: true });
    if (changed) panel.scrollTop = 0;
  }
  if (e) {
    hidden.delete(e.group);
    if (e.imp < settings.minImp) settings.minImp = 1;
    drawChips(); syncDisplay();
    const x1 = xOf(e.start), x2 = xOf(endOf(e));
    if (!event || x1 < 0 || x2 > W) focusEvent(e); else scrollToSelected = true;
  }
  document.title = open && id ? `${e ? titleOf(e) : t(open)} | ${mainName(lang)}` : mainName(lang);
  schedule();
}

const isEmail = (key) => key.startsWith("email");
const contactButtons = (keys) => `<div class="links">${keys.map((key) => {
  const value = contactValue(key, lang), label = TEXT[lang].contact[key];
  return value ? `<a class="btn${key === "emailWork" ? " primary" : ""}" href="${esc(isEmail(key) ? `mailto:${value}` : fromMain(value))}">${esc(label)}</a>` : todo(label);
}).join("")}</div>`;
const availability = () => `<h3>${esc(TEXT[lang].availableHeading)}</h3><p>${TEXT[lang].available.map((line) => orTodo(line, "item")).join("<br>")}</p>`;
const highlighted = (text) => esc(text).split("**").map((part, i) => (i % 2 ? `<b>${part}</b>` : part)).join("");
const skillList = (rows) => rows.map(({ title, items }) => `<p class="skill"><b>${esc(title)}</b><span>${esc(items)}</span></p>`).join("");

const viewBody = {
  about: () => `<div>${TEXT[lang].bio.map((line) => `<p>${highlighted(line)}</p>`).join("")}</div>
    <h3>${esc(TEXT[lang].servicesHeading)}</h3>${skillList(TEXT[lang].services)}
    ${availability()}${contactButtons(["emailWork", "cv", "github"])}`,
  skills: () => skillList(TEXT[lang].skills),
  contact: () => `<p>${Object.keys(CONTACT).filter(isEmail).map((key) => `<b>${esc(TEXT[lang].contact[key])}</b><br>${esc(CONTACT[key])}`).join("<br>")}</p>${contactButtons(Object.keys(CONTACT))}${availability()}`,
};

function eventBody(e) {
  const g = groupOf(e), duration = durationOf(e), type = e.kind ? t("kind")[e.kind] : typeOf(e);
  let html = `<div class="meta" style="--c:var(--${g.color})"><span class="g"><i></i>${esc([localized(g.name), type].filter(Boolean).filter((v, i, a) => a.indexOf(v) === i).join(" · "))}</span><span class="d">${esc(dates(e))}</span>${duration ? `<span>${esc(duration)}</span>` : ""}</div>`;
  if (e.school !== undefined) return html + (noteOf(e) ? `<p>${esc(noteOf(e))}</p>` : "");
  if (e.group === "places") return html;
  if (e.thumbnail) {
    return `${html}<div class="links"><a class="btn primary" href="${esc(e.link)}">${esc(t("watch"))}</a></div>
      <div class="pics${e.kind === "short" ? " tall" : ""}"><button type="button" data-pic="0"><img src="${esc(e.thumbnail)}" alt="${esc(t("thumbnail", e.title))}"></button></div>
      <h3>${esc(t("partOf"))}</h3>${eventLines([byId.get(e.channel)])}`;
  }
  if (e.result !== undefined) return `${html}<p>${esc(noteOf(e))}</p><h3>${esc(t("partOf"))}</h3>${eventLines([byId.get(e.parent)])}`;
  if (e.logo) html += `<div class="event-logo"><img src="${esc(e.logo.src)}" alt="${esc(localized(e.logo.alt) ?? "")}"></div>`;
  html += `<p>${orTodo(localized(e.description), "description")}</p>`;
  if (e.link) html += `<div class="links"><a class="btn primary" href="${esc(e.link)}">${esc(TEXT[lang].openProject)}</a></div>`;
  else if (e.link === null) html += `<p>${todo("link")}</p>`;
  if (e.images?.length) html += `<div class="pics${e.images.length > 1 ? " two" : ""}">${e.images.map(({ src, alt }, i) => `<button type="button" data-pic="${i}"><img src="${esc(src)}" alt="${esc(localized(alt) ?? "")}"></button>`).join("")}</div>`;
  if (e.results) html += `<h3>${esc(t("results"))}</h3>${eventLines(EVENTS.filter((x) => x.parent === e.id))}`;
  return html;
}
const eventLines = (evs) => `<ul class="lines">${evs.map((e) => `<li><a href="#${e.id}"><span class="w">${esc(dates(e))}</span><span>${esc(titleOf(e))}</span></a></li>`).join("")}</ul>`;

function lightbox({ src, alt }) {
  $("lb-img").src = src;
  $("lb-img").alt = $("lb-cap").textContent = localized(alt) ?? "";
  $("dlg-image").showModal();
}
$("panel-close").addEventListener("click", closePanel);
panel.addEventListener("cancel", (event) => { event.preventDefault(); closePanel(); });
$("panel-body").addEventListener("click", (event) => {
  const pic = event.target.closest("[data-pic]");
  if (!pic) return;
  const e = byId.get(selected);
  lightbox(e.thumbnail ? { src: e.thumbnail, alt: t("thumbnail", e.title) } : e.images[pic.dataset.pic]);
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-go]");
  if (button) go(button.dataset.go);
  const dialog = event.target.closest("dialog");
  if (!dialog) return;
  const box = dialog.getBoundingClientRect();
  const outside = event.target === dialog && event.detail > 0 && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom);
  if (!outside && !event.target.closest("[data-close]")) return;
  if (dialog === panel) closePanel(); else dialog.close();
});
addEventListener("hashchange", route);
addEventListener("popstate", () => { if (!location.hash) route(); });

/* ---------- Toolbar ---------- */

function setViewMode(mode) {
  viewMode = mode;
  $("v-tl").setAttribute("aria-pressed", String(mode === "timeline"));
  $("v-list").setAttribute("aria-pressed", String(mode === "list"));
  stage.hidden = mode === "list";
  listEl.hidden = mode !== "list";
  if (mode === "list") closeStory();
  hideTip();
  schedule();
}
function syncDisplay() {
  for (const b of document.querySelectorAll("[data-layout]")) b.setAttribute("aria-pressed", String(b.dataset.layout === settings.layout));
  for (const b of document.querySelectorAll("[data-imp]")) b.setAttribute("aria-pressed", String(Number(b.dataset.imp) === settings.minImp));
}
function togglePop(open = $("view-pop").hidden) {
  $("view-pop").hidden = !open;
  $("open-view").setAttribute("aria-expanded", String(open));
  if (!open) return;
  $("view-pop").style.left = "0";
  const over = $("view-pop").getBoundingClientRect().right - (innerWidth - 12);
  if (over > 0) $("view-pop").style.left = `${-over}px`;
}
$("v-tl").addEventListener("click", () => setViewMode("timeline"));
$("v-list").addEventListener("click", () => setViewMode("list"));
$("zoom-in").addEventListener("click", () => zoomAt(1 / 1.6, W / 2));
$("zoom-out").addEventListener("click", () => zoomAt(1.6, W / 2));
$("fit").addEventListener("click", () => { setViewMode("timeline"); fitAll(true); });
$("today").addEventListener("click", () => { setViewMode("timeline"); const half = (W * view.scale) / 2; showRange(now() - half, now() + half, true); });
$("open-view").addEventListener("click", () => togglePop());
$("view-pop").addEventListener("click", (event) => {
  const button = event.target.closest("[data-layout], [data-imp]");
  if (!button) return;
  if (button.dataset.layout) { settings.layout = button.dataset.layout; scrollToAxis = true; } else settings.minImp = Number(button.dataset.imp);
  syncDisplay(); schedule();
});
$("opt-photos").addEventListener("change", () => { settings.photos = $("opt-photos").checked; schedule(); });
$("chips").addEventListener("click", (event) => {
  const id = event.target.closest(".chip")?.dataset.g;
  if (!id) return;
  if (!hidden.delete(id)) hidden.add(id);
  scrollToAxis = true;
  drawChips(); schedule();
  document.querySelector(`.chip[data-g="${id}"]`).focus();
});
$("open-help").addEventListener("click", () => $("dlg-help").showModal());
document.addEventListener("pointerdown", (event) => {
  if (!event.target.closest(".pop-anchor")) togglePop(false);
  if (!event.target.closest(".search")) closeResults();
});
listEl.addEventListener("click", (event) => { const row = event.target.closest(".row"); if (row) go(row.dataset.id); });

/* ---------- Mouse, touch and wheel ---------- */

let tipId = null;
function showTip(e, cx, cy) {
  if (tipId !== e.id) {
    const g = groupOf(e), img = imageOf(e), note = noteOf(e), duration = durationOf(e);
    tip.innerHTML = `${img ? `<img src="${esc(img)}" alt="">` : ""}<h3>${esc(titleOf(e))}${e.role ? `<br>${esc(localized(e.role))}` : ""}</h3><div class="g" style="--c:var(--${g.color})"><i></i>${esc(localized(g.name))}</div>`
      + `<div class="d">${esc(dates(e))}</div>${duration ? `<div class="du">${esc(duration)}</div>` : ""}${note ? `<p>${esc(note.length > 180 ? `${note.slice(0, 177)}…` : note)}</p>` : ""}`;
    tipId = e.id;
  }
  tip.hidden = false;
  const box = tip.getBoundingClientRect();
  const x = cx + 14 + box.width > innerWidth - 8 ? cx - box.width - 14 : cx + 14;
  const y = cy + 16 + box.height > innerHeight - 8 ? cy - box.height - 12 : cy + 16;
  tip.style.left = `${Math.max(8, x)}px`;
  tip.style.top = `${Math.max(8, y)}px`;
}
function hideTip() { tip.hidden = true; tipId = null; }

const pointers = new Map();
let drag = null, pressed = null;
const pinch = () => {
  const [a, b] = [...pointers.values()];
  return { middle: (a.x + b.x) / 2 - stage.getBoundingClientRect().left, distance: Math.hypot(a.x - b.x, a.y - b.y) || 1 };
};
function startPan(x, y, id) { drag = { type: "pan", x, y, id, t0: view.t0, top: stage.scrollTop, moved: false }; }

stage.addEventListener("pointerdown", (event) => {
  if (event.pointerType === "mouse" && event.button !== 0) return;
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  hideTip(); tween = null; pressed = null;
  if (pointers.size === 2) {
    const { middle, distance } = pinch();
    drag = { type: "pinch", distance, scale: view.scale, at: tAt(middle) };
  } else if (pointers.size === 1) startPan(event.clientX, event.clientY, event.target.closest(".ev")?.dataset.id);
});
stage.addEventListener("pointermove", (event) => {
  if (!pointers.has(event.pointerId)) {
    const e = event.pointerType === "mouse" && byId.get(event.target.closest(".ev")?.dataset.id);
    if (e) showTip(e, event.clientX, event.clientY); else hideTip();
    return;
  }
  pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (drag?.type === "pinch" && pointers.size === 2) {
    const { middle, distance } = pinch();
    view.scale = drag.scale * (drag.distance / distance); clampView();
    view.t0 = drag.at - middle * view.scale; clampView(); schedule();
  } else if (drag?.type === "pan") {
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    if (!drag.moved) { drag.moved = true; stage.setPointerCapture(event.pointerId); stage.classList.add("panning"); }
    view.t0 = drag.t0 - dx * view.scale;
    stage.scrollTop = drag.top - dy;
    clampView(); schedule();
  }
});
function endPointer(event) {
  if (!pointers.delete(event.pointerId)) return;
  stage.classList.remove("panning");
  const done = drag;
  drag = null;
  if (done?.type === "pinch") { const [rest] = pointers.values(); if (rest) { startPan(rest.x, rest.y); drag.moved = true; } return; }
  if (done?.type === "pan" && !done.moved && event.type === "pointerup") pressed = done.id;
}
/* On window: a pointer released outside the timeline still ends the drag. */
addEventListener("pointerup", endPointer);
addEventListener("pointercancel", endPointer);
stage.addEventListener("pointerleave", hideTip);
/* Opens on click, not pointerup, or a tap would also press what the pop-up puts under the finger.
   Keyboards and screen readers click without a pointer. */
stage.addEventListener("click", (event) => {
  const id = pressed ?? (event.detail === 0 ? event.target.closest(".ev")?.dataset.id : null);
  pressed = null;
  if (id) go(id);
});
stage.addEventListener("wheel", (event) => {
  event.preventDefault();
  hideTip();
  const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? 400 : 1;
  const dx = event.deltaX * unit, dy = event.deltaY * unit;
  if (event.shiftKey && !event.ctrlKey) panBy(dy || dx);
  else if (Math.abs(dx) > Math.abs(dy) && !event.ctrlKey) panBy(dx);
  else zoomAt(Math.exp(dy * (event.ctrlKey ? 0.01 : 0.0018)), event.clientX - stage.getBoundingClientRect().left);
}, { passive: false });

let overviewDrag = null;
function moveOverview(event) {
  const [a, b] = overviewDrag, box = overview.getBoundingClientRect();
  tween = null;
  view.t0 = a + ((event.clientX - box.left) / box.width) * (b - a) - (W * view.scale) / 2;
  clampView();
  if (viewMode === "list") setViewMode("timeline"); else schedule();
}
overview.addEventListener("pointerdown", (event) => { overviewDrag = overviewRange(); overview.setPointerCapture(event.pointerId); moveOverview(event); });
overview.addEventListener("pointermove", (event) => { if (overviewDrag) moveOverview(event); });
overview.addEventListener("lostpointercapture", () => { overviewDrag = null; });

/* ---------- Search ---------- */

let found = [], foundIndex = 0;
function closeResults() { $("results").hidden = true; $("q").setAttribute("aria-expanded", "false"); }
function runSearch() {
  filterText = $("q").value;
  schedule();
  const q = filterText.trim().toLowerCase();
  if (!q) { closeResults(); return; }
  found = /^(19|20)\d\d$/.test(q) ? [{ year: Number(q) }] : [];
  found.push(...EVENTS.filter((e) => e.year.includes(q) || matches(e, q)).sort((a, b) => b.start - a.start).slice(0, 14));
  foundIndex = 0;
  $("results").innerHTML = found.map((e, i) => `<li><button type="button" data-i="${i}"${i ? "" : ' class="on"'}>${e.id
    ? `<span class="r-t">${esc(titleOf(e))}</span><span class="r-d tabular">${esc(dates(e))}</span>`
    : `<span class="r-t">${esc(t("goTo", e.year))}</span>`}</button></li>`).join("") || `<li class="empty">${esc(t("noMatch", filterText.trim()))}</li>`;
  $("results").hidden = false;
  $("q").setAttribute("aria-expanded", "true");
}
function pick(i) {
  const e = found[i];
  if (!e) return;
  closeResults();
  $("q").value = filterText = "";
  if (e.id) { go(e.id); return; }
  setViewMode("timeline");
  showRange(time(e.year) - 60 * DAY, time(e.year + 1) + 60 * DAY, true);
}
$("q").addEventListener("input", runSearch);
$("q").addEventListener("focus", () => { if ($("q").value.trim()) runSearch(); });
$("q").addEventListener("keydown", (event) => {
  if ((event.key === "ArrowDown" || event.key === "ArrowUp") && found.length) {
    event.preventDefault();
    foundIndex = (foundIndex + (event.key === "ArrowDown" ? 1 : -1) + found.length) % found.length;
    $("results").querySelectorAll("button").forEach((b, i) => b.classList.toggle("on", i === foundIndex));
  } else if (event.key === "Enter" && !event.isComposing) { event.preventDefault(); pick(foundIndex); }
});
$("results").addEventListener("click", (event) => { const b = event.target.closest("button"); if (b) pick(Number(b.dataset.i)); });

/* ---------- Story: one event after the other ---------- */

let story = [], storyIndex = 0, storyTimer = 0;
function openStory() {
  story = visibleEvents().filter((e) => e.group !== "videos").sort((a, b) => a.start - b.start || endOf(b) - endOf(a));
  if (!story.length) return;
  setViewMode("timeline");
  storyIndex = Math.max(0, story.findIndex((e) => e.id === selected));
  if (location.hash) history.pushState(null, "", location.pathname + location.search);
  route();
  storyEl.hidden = false;
  showStory();
  focusEvent(story[storyIndex]);
  $("st-next").focus();
}
function showStory() {
  const e = story[storyIndex], g = groupOf(e), image = e.images?.[0];
  selected = e.id;
  $("st-count").innerHTML = `<i style="--c:var(--${g.color})"></i>${esc(localized(g.name))} · ${esc(t("position", storyIndex + 1, story.length))}`;
  $("st-title").innerHTML = esc(titleOf(e)) + (e.role ? `<br>${esc(localized(e.role))}` : "");
  $("st-when").textContent = [dates(e), durationOf(e)].filter(Boolean).join(" · ");
  $("st-note").textContent = noteOf(e);
  $("st-note").hidden = !noteOf(e);
  $("st-shot").hidden = !image;
  if (image) { $("st-img").src = image.src; $("st-img").alt = localized(image.alt) ?? ""; }
  $("st-prev").disabled = storyIndex === 0;
  $("st-next").textContent = t(storyIndex === story.length - 1 ? "finish" : "next");
  $("st-play").textContent = t(storyTimer ? "pause" : "autoplay");
  storyEl.scrollTop = 0;
}
function storyStep(d) {
  if (storyIndex + d >= story.length) { closeStory(); fitAll(true); return; }
  storyIndex = Math.max(0, storyIndex + d);
  showStory();
  focusEvent(story[storyIndex]);
}
function setAutoplay(on) {
  clearInterval(storyTimer);
  storyTimer = on ? setInterval(() => { if (storyIndex >= story.length - 1) setAutoplay(false); else storyStep(1); }, 5500) : 0;
  $("st-play").setAttribute("aria-pressed", String(on));
  $("st-play").textContent = t(on ? "pause" : "autoplay");
}
function closeStory() {
  if (storyEl.hidden) return;
  setAutoplay(false);
  storyEl.hidden = true;
  selected = byId.has(location.hash.slice(1)) ? location.hash.slice(1) : null;
  schedule();
  if (!document.activeElement || storyEl.contains(document.activeElement) || document.activeElement === document.body) $("story").focus();
}
$("story").addEventListener("click", openStory);
$("st-prev").addEventListener("click", () => { setAutoplay(false); storyStep(-1); });
$("st-next").addEventListener("click", () => { setAutoplay(false); storyStep(1); });
$("st-play").addEventListener("click", () => setAutoplay(!storyTimer));
$("st-close").addEventListener("click", closeStory);
$("st-more").addEventListener("click", () => go(story[storyIndex].id));
$("st-shot").addEventListener("click", () => { setAutoplay(false); lightbox(story[storyIndex].images[0]); });

/* ---------- Keyboard ---------- */

document.addEventListener("keydown", (event) => {
  if (document.querySelector("dialog[open]")) return;
  const typing = event.target.matches("input:not([type=checkbox]), select");
  if (event.key === "Escape") {
    if (!$("results").hidden) closeResults();
    else if (!$("view-pop").hidden) { togglePop(false); $("open-view").focus(); }
    else if (!storyEl.hidden) closeStory();
    return;
  }
  if (typing || event.ctrlKey || event.metaKey || event.altKey) return;
  const arrow = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
  const key = event.key.toLowerCase();
  if (arrow && !storyEl.hidden) { setAutoplay(false); storyStep(arrow); }
  else if (arrow && viewMode === "timeline") panBy(arrow * 0.15 * W);
  else if (key === "+" || key === "=") zoomAt(1 / 1.6, W / 2);
  else if (key === "-" || key === "_") zoomAt(1.6, W / 2);
  else if (key === "f") { setViewMode("timeline"); fitAll(true); }
  else if (key === "l") setViewMode(viewMode === "list" ? "timeline" : "list");
  else if (key === "p") openStory();
  else if (key === "/") $("q").focus();
  else return;
  event.preventDefault();
});

/* ---------- Words on the page ---------- */

let currentIndex = 0, currentTimer = 0;
function showCurrently() {
  const items = TEXT[lang].currentlyItems;
  $("currently").textContent = items[currentIndex % items.length];
}
function rotateCurrently() {
  clearInterval(currentTimer);
  if (!reducedMotion.matches) currentTimer = setInterval(() => { currentIndex += 1; showCurrently(); }, 3500);
}
reducedMotion.addEventListener("change", rotateCurrently);

function writePage() {
  document.documentElement.lang = lang;
  document.querySelector('meta[name="description"]').content = TEXT[lang].metaDescription;
  $("name").textContent = !JAPANESE_NAME ? NAME : lang === "ja" ? `${JAPANESE_NAME}（${NAME}）` : `${NAME} (${JAPANESE_NAME})`;
  $("sub").textContent = `${TEXT[lang].aka} · ${TEXT[lang].roles}`;
  for (const node of document.querySelectorAll("[data-t]")) node.textContent = t(node.dataset.t);
  for (const node of document.querySelectorAll("[data-l]")) node.setAttribute("aria-label", t(node.dataset.l));
  for (const node of document.querySelectorAll("[data-go]")) node.textContent = t(node.dataset.go);
  for (const node of document.querySelectorAll("[data-lang]")) node.setAttribute("aria-pressed", String(node.dataset.lang === lang));
  $("q").placeholder = t("searchHint");
  $("keys").innerHTML = t("keys").map(([key, what]) => `<dt>${key.split(" ").map((k) => `<kbd>${esc(k)}</kbd>`).join(" ")}</dt><dd>${esc(what)}</dd>`).join("");
  showCurrently();
  drawChips();
}
$("languages").addEventListener("click", (event) => {
  const next = event.target.closest("[data-lang]")?.dataset.lang;
  if (!next) return;
  lang = next;
  store.set("language", next);
  writePage();
  if (!storyEl.hidden) { showStory(); schedule(); return; }
  const { scrollTop } = panel;
  route({});
  panel.scrollTop = scrollTop;
});

placePalette();
applyPalette();
writePage();
/* Start on the last two years; "Fit all" shows everything. */
showRange(now() - 2 * YEAR, now(), false, true);
route();
rotateCurrently();
new ResizeObserver(schedule).observe($("stage").parentElement);
document.fonts.ready.then(() => { widths.clear(); schedule(); });
