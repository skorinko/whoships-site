// One entry per localized watcher page: each watcher in every site locale. Structure (slug, refresh)
// comes from watchers.json, text from watcherText/<locale>.json (English fills any gap).
import { readFileSync, existsSync } from "node:fs";
import site from "./site.js";

const watchers = JSON.parse(readFileSync(new URL("./watchers.json", import.meta.url), "utf8"));
const text = (code) => {
  const file = new URL(`./watcherText/${code}.json`, import.meta.url);
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
};
const en = text("en");

export default site.locales.flatMap((locale) => {
  const t = text(locale.code);
  return watchers.map((w) => ({ ...locale, w: { ...w, ...(t[w.key] || en[w.key]) }, pageKey: `watcher-${w.key}` }));
});
