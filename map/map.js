/*
  The map of the places I lived in, under the chronology. Places and cities are in ../places.js.
  Uses el(), dates() and lang from ../script.js, which calls renderPlacesMap() on every render.
*/

const MAP_TEXT = {
  en: {
    heading: "Places I've lived", previous: "Previous", next: "Next", play: "Play", pause: "Pause", all: "Show all",
    summary: (cities, countries) => `${cities} cities in ${countries} countries`, hint: "Pick a period or a city.",
    ages: (a, b) => `age ${a} to ${b}`, agesNow: (a, b) => `from age ${a}, now ${b}`, place: (city, country) => `${city}, ${country}`,
  },
  fr: {
    heading: "Les lieux où j'ai vécu", previous: "Précédent", next: "Suivant", play: "Lecture", pause: "Pause", all: "Tout voir",
    summary: (cities, countries) => `${cities} villes dans ${countries} pays`, hint: "Choisissez une période ou une ville.",
    ages: (a, b) => `de ${a} à ${b} ${b > 1 ? "ans" : "an"}`, agesNow: (a, b) => `depuis mes ${a} ans, ${b} ans aujourd'hui`, place: (city, country) => `${city}, ${country}`,
  },
  ja: {
    heading: "住んだ場所", previous: "前へ", next: "次へ", play: "再生", pause: "停止", all: "すべて表示",
    summary: (cities, countries) => `${countries}か国・${cities}都市`, hint: "時期か都市を選んでください。",
    ages: (a, b) => `${a}歳～${b}歳`, agesNow: (a, b) => `${a}歳から、現在${b}歳`, place: (city, country) => `${country}・${city}`,
  },
};

const MAP_STEP_MS = 1800;
const MAP_RADIANS = Math.PI / 180;

/* Longitude and latitude -> position on each map. */
const MAP_PROJECTIONS = {
  /* Natural Earth, centred on 32° E */
  world({ lat, lon }) {
    const x = (lon - 32) * MAP_RADIANS, y = lat * MAP_RADIANS, y2 = y * y, y4 = y2 * y2;
    return [
      470 + 214 * x * (0.8707 - 0.131979 * y2 + y4 * (-0.013791 + y4 * (0.003971 * y2 - 0.001529 * y4))),
      352 - 214 * y * (1.007226 + y2 * (0.015085 + y4 * (-0.044475 + 0.028874 * y2 - 0.005916 * y4))),
    ];
  },
  /* Mercator, centred on 52.6° N 2.6° W */
  close({ lat, lon }) {
    const north = (degrees) => Math.log(Math.tan(Math.PI / 4 + (degrees * MAP_RADIANS) / 2));
    return [190 + 1250 * (lon + 2.6) * MAP_RADIANS, 210 - 1250 * (north(lat) - north(52.6))];
  },
};

/* How much the line of a move bends, and which way, so that lines stay apart and clear of the names. */
const MAP_BENDS = {
  "paris>tokyo": 0.28, "tokyo>new-york": -0.42, "new-york>paris": 0.32, "paris>bethesda": 0.22, "bethesda>paris": 0.3,
  "paris>london": -0.3, "london>paris": 0.6, "paris>aberdeen": -0.06, "aberdeen>paris": 0.16,
};

let pickedPlace = -1;
let mapTimer = null;

/* The city whose dot stands for this one on the map. */
const dotOf = (id) => CITIES[id].sharesDot ?? id;

const placeMonths = (date) => { const [year, month] = date.split("-").map(Number); return year * 12 + (month || 1) - 1; };
const placeStart = (place) => placeMonths(place.year.split("/")[0]);
const placeEnd = (place) => {
  const end = place.year.split("/")[1], now = new Date();
  return end ? placeMonths(end) : now.getFullYear() * 12 + now.getMonth();
};
const placeOngoing = (place) => place.year.endsWith("/");
/* Only the month of birth is known here, so a birthday counts from the month after it. */
const ageAt = (months) => Math.max(0, Math.floor((months - placeStart(PLACES[0]) - 1) / 12));

function schoolsDuring(place) {
  const city = CITIES[place.city], word = city.school ?? city.name.en;
  return TEXT.en.education
    .map((entry, i) => ({ entry, i }))
    .filter(({ entry }) => {
      const [from, to] = entry.years.split("/");
      return entry.place.includes(word) && placeMonths(from) < placeEnd(place) && (!to || placeMonths(to) > placeStart(place));
    })
    .map(({ i }) => TEXT[lang].education[i].school)
    .reverse();
}

function mapSvg(name) {
  const { width, height, land, lived, borders } = MAP_OUTLINES[name];
  const project = MAP_PROJECTIONS[name];
  const isClose = (id) => Boolean(CITIES[id].close);
  const lines = PLACES.slice(1).map((place, i) => {
    const from = dotOf(PLACES[i].city), to = dotOf(place.city);
    if (from === to) return "";
    if ((isClose(from) && isClose(to)) !== (name === "close")) return "";
    const [x1, y1] = project(CITIES[from]), [x2, y2] = project(CITIES[to]);
    const bend = MAP_BENDS[`${from}>${to}`] ?? 0.25;
    const middle = [(x1 + x2) / 2 + (y2 - y1) * bend, (y1 + y2) / 2 - (x2 - x1) * bend];
    return `<path class="map-move" data-place="${i + 1}" d="M${x1},${y1}Q${middle} ${x2},${y2}"/>`;
  });
  const dots = (id, paper, ink, r, opacity) =>
    `<pattern id="${id}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="5" height="5" fill="${paper}"/><circle cx="2.5" cy="2.5" r="${r}" fill="${ink}" opacity="${opacity}"/></pattern>`;
  /* The frame on the world map is the area of the close-up. */
  const frame = name === "world" ? '<rect class="map-frame" x="344" y="135" width="56" height="42"/>' : "";
  return `<svg viewBox="0 0 ${width} ${height}" aria-hidden="true"><defs>${dots(`map-land-${name}`, "#eae3d2", "#191816", 1, 0.28)}${dots(`map-lived-${name}`, "#d3d8ef", "#1a35d8", 1.3, 0.5)}</defs>`
    + `<path fill="url(#map-land-${name})" d="${land}"/><path fill="url(#map-lived-${name})" d="${lived}"/><path class="map-borders" d="${borders}"/>${frame}${lines.join("")}</svg>`;
}

function mapPanel(name) {
  const panel = el("div", `map-panel map-${name}`);
  panel.innerHTML = mapSvg(name);
  const { width, height } = MAP_OUTLINES[name];
  for (const [id, city] of Object.entries(CITIES)) {
    if (city.sharesDot || Boolean(city.close) !== (name === "close")) continue;
    const [x, y] = MAP_PROJECTIONS[name](city);
    const stays = PLACES.flatMap((place, i) => (dotOf(place.city) === id ? [i] : []));
    const years = stays.map((i) => PLACES[i].year.split("/").map((date) => date.slice(0, 4)).join("–"));
    const label = el("button", `map-label is-${city.label}`, el("b", "", (city.area ?? city.name)[lang]));
    for (let i = 0; i < years.length; i += 2) label.append(el("span", "", years.slice(i, i + 2).join(", ")));
    label.type = "button";
    /* Clicking again goes to the next time I lived there. */
    label.addEventListener("click", () => { stopMap(); pickPlace(stays[(stays.indexOf(pickedPlace) + 1) % stays.length]); });
    for (const node of [el("i", "map-dot"), label]) {
      node.dataset.city = id;
      node.style.left = `${(x / width) * 100}%`;
      node.style.top = `${(y / height) * 100}%`;
      panel.append(node);
    }
  }
  return panel;
}

function renderPlacesMap() {
  const t = MAP_TEXT[lang];
  const first = placeStart(PLACES[0]), total = placeEnd(PLACES.at(-1)) - first;

  const periods = el("div", "map-periods", ...PLACES.map((place, i) => {
    const name = CITIES[place.city].name[lang];
    const button = el("button", "", String(i + 1), el("span", "", ` ${name}`));
    button.type = "button";
    button.title = name;
    button.setAttribute("aria-label", `${name}, ${dates(place.year)}`);
    button.style.flexGrow = placeEnd(place) - placeStart(place);
    button.addEventListener("click", () => { stopMap(); pickPlace(i === pickedPlace ? -1 : i); });
    return button;
  }));

  const firstYear = Math.floor(first / 12), years = el("div", "map-years");
  years.setAttribute("aria-hidden", "true");
  for (let year = firstYear; (year * 12 - first) / total < 0.97; year += 5 - (year % 5)) {
    if (year !== firstYear && year - firstYear < 3) continue;
    const mark = el("span", "", String(year));
    mark.style.left = `${Math.max(0, (year * 12 - first) / total) * 100}%`;
    years.append(mark);
  }

  const control = (id, label, action) => {
    const button = el("button", "action-btn", label);
    button.type = "button";
    button.id = id;
    button.addEventListener("click", action);
    return button;
  };
  const details = el("div", "map-details");
  details.id = "map-details";
  details.setAttribute("aria-live", "polite");

  $("#places-map").replaceChildren(
    el("h3", "sub-kicker", t.heading),
    el("div", "map-panels", mapPanel("world"), mapPanel("close")),
    periods,
    years,
    el("div", "map-foot", details, el("div", "map-controls",
      control("map-previous", t.previous, () => stepPlace(-1)),
      control("map-play", t.play, playMap),
      control("map-next", t.next, () => stepPlace(1)),
      control("map-all", t.all, () => { stopMap(); pickPlace(-1); })))
  );
  pickPlace(pickedPlace);
}

function pickPlace(index) {
  pickedPlace = index;
  const t = MAP_TEXT[lang], place = PLACES[index], root = $("#places-map");
  root.classList.toggle("has-pick", Boolean(place));
  for (const line of root.querySelectorAll(".map-move")) line.classList.toggle("is-on", Number(line.dataset.place) === index);
  for (const node of root.querySelectorAll("[data-city]")) node.classList.toggle("is-on", Boolean(place) && node.dataset.city === dotOf(place.city));
  root.querySelectorAll(".map-periods button").forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
  $("#map-play").textContent = mapTimer ? t.pause : t.play;

  if (!place) {
    const cities = Object.values(CITIES);
    $("#map-details").replaceChildren(
      el("p", "map-place", t.summary(cities.length, new Set(cities.map((city) => city.country.en)).size)),
      el("p", "", t.hint)
    );
    return;
  }
  const { name, country } = CITIES[place.city];
  const ages = (placeOngoing(place) ? t.agesNow : t.ages)(ageAt(placeStart(place)), ageAt(placeEnd(place)));
  $("#map-details").replaceChildren(
    el("p", "map-place", t.place(name[lang], country[lang])),
    el("p", "", `${dates(place.year)} · ${ages}`),
    el("p", "", schoolsDuring(place).join(" · "))
  );
}

function stopMap() {
  clearInterval(mapTimer);
  mapTimer = null;
}

function stepPlace(step) {
  stopMap();
  const from = pickedPlace < 0 && step < 0 ? 0 : pickedPlace;
  pickPlace((from + step + PLACES.length) % PLACES.length);
}

function playMap() {
  if (mapTimer) {
    stopMap();
    pickPlace(pickedPlace);
    return;
  }
  mapTimer = setInterval(() => {
    if (pickedPlace + 1 >= PLACES.length - 1) stopMap();
    pickPlace(Math.min(pickedPlace + 1, PLACES.length - 1));
  }, MAP_STEP_MS);
  pickPlace(pickedPlace === PLACES.length - 1 ? 0 : Math.max(pickedPlace, 0));
}
