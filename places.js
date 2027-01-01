/*
  The places I lived in, used by the map under the chronology (map/map.js) and by the timeline.
  To add one: add a line to PLACES, oldest first, and its city to CITIES if it is new.
  The first line starts at the month of birth; the ages on the map are counted from it.
*/

/*
  lat, lon     where the dot goes
  label        side of the dot its name goes on: left, beside-left, right, below, above-left, below-right
  close        also shown on the close-up map of the UK and northern France, and labelled there
  sharesDot    too close to another city for a dot of its own: uses that one's
  area         name on the map of a dot shared by several cities
  school       how "place" in text.js names the city, if not by its English name
*/
const CITIES = {
  "paris": { lat: 48.8566, lon: 2.3522, label: "left", close: true, area: { en: "Paris area", fr: "Région parisienne", ja: "パリ周辺" }, name: { en: "Paris", fr: "Paris", ja: "パリ" }, country: { en: "France", fr: "France", ja: "フランス" } },
  "saint-germain": { sharesDot: "paris", name: { en: "Saint-Germain-en-Laye", fr: "Saint-Germain-en-Laye", ja: "サン＝ジェルマン＝アン＝レー" }, country: { en: "France", fr: "France", ja: "フランス" } },
  "london": { lat: 51.5072, lon: -0.1276, label: "left", close: true, name: { en: "London", fr: "Londres", ja: "ロンドン" }, country: { en: "United Kingdom", fr: "Royaume-Uni", ja: "イギリス" } },
  "aberdeen": { lat: 57.1497, lon: -2.0943, label: "beside-left", close: true, name: { en: "Aberdeen", fr: "Aberdeen", ja: "アバディーン" }, country: { en: "United Kingdom", fr: "Royaume-Uni", ja: "イギリス" } },
  "tokyo": { lat: 35.68, lon: 139.69, label: "below", name: { en: "Tokyo", fr: "Tokyo", ja: "東京" }, country: { en: "Japan", fr: "Japon", ja: "日本" } },
  "new-york": { lat: 40.713, lon: -74.006, label: "above-left", school: "NYC", name: { en: "New York", fr: "New York", ja: "ニューヨーク" }, country: { en: "United States", fr: "États-Unis", ja: "アメリカ" } },
  "bethesda": { lat: 38.9847, lon: -77.0947, label: "below-right", name: { en: "Bethesda", fr: "Bethesda", ja: "ベセスダ" }, country: { en: "United States", fr: "États-Unis", ja: "アメリカ" } },
};

/* until: true means the last month is the month it stopped, not a full month. */
const PLACES = [
  { id: "france-1999", city: "paris", year: "1999-08/2001-07", title: { en: "France (Paris)", fr: "France (Paris)", ja: "フランス（パリ）" } },
  { id: "japan", city: "tokyo", year: "2001-07/2005-07", title: { en: "Japan (Tokyo)", fr: "Japon (Tokyo)", ja: "日本（東京）" } },
  { id: "usa-new-york", city: "new-york", year: "2005-07/2009-07", title: { en: "United States (New York)", fr: "États-Unis (New York)", ja: "アメリカ（ニューヨーク）" } },
  { id: "france-2009", city: "saint-germain", year: "2009-07/2012-07", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "usa-maryland", city: "bethesda", year: "2012-07/2015-07", title: { en: "United States (Bethesda, Maryland)", fr: "États-Unis (Bethesda, Maryland)", ja: "アメリカ（メリーランド州ベセスダ）" } },
  { id: "france-2015", city: "saint-germain", year: "2015-07/2017-09", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "uk-london", city: "london", year: "2017-09/2020-03", title: { en: "United Kingdom (London)", fr: "Royaume-Uni (Londres)", ja: "イギリス（ロンドン）" } },
  { id: "france-2020", city: "saint-germain", year: "2020-03/2021-09", title: { en: "France (Saint-Germain-en-Laye)", fr: "France (Saint-Germain-en-Laye)", ja: "フランス（サン＝ジェルマン＝アン＝レー）" } },
  { id: "uk-aberdeen", city: "aberdeen", year: "2021-09/2023-11", title: { en: "United Kingdom (Aberdeen)", fr: "Royaume-Uni (Aberdeen)", ja: "イギリス（アバディーン）" } },
  { id: "france-2023", city: "paris", year: "2023-11/", title: { en: "France (Paris)", fr: "France (Paris)", ja: "フランス（パリ）" } },
].map((place) => ({ ...place, until: true }));
