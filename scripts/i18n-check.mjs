// Checks that every locale file matches en.json: same keys, same array lengths, same placeholders and
// HTML tags; that watcherText/<locale>.json matches watcherText/en.json key for key; and that every
// English Markdown article has a translation in src/l10n/<locale>/<section>/ with the same front-matter
// keys, FAQ count, headings, tables, code spans and internal link targets (apart from the locale prefix).
// Usage: node scripts/i18n-check.mjs [locale ...]
import { readFileSync, existsSync, readdirSync } from "node:fs";
import site from "../src/_data/site.js";

const read = (p) => JSON.parse(readFileSync(new URL("../" + p, import.meta.url), "utf8"));
const en = read("src/_data/i18n/en.json");
const codes = process.argv.slice(2).length ? process.argv.slice(2) : site.locales.map((l) => l.code).filter((c) => c !== "en");
const tokens = (s) => [...s.matchAll(/\{\w+\}|<\/?[a-z]+[^>]*>/g)].map((m) => m[0]).sort().join(" ");
let problems = 0;
const fail = (code, path, msg) => { problems++; console.log(`${code}: ${path}: ${msg}`); };

function compare(code, a, b, path) {
  if (typeof a === "string") {
    if (typeof b !== "string") return fail(code, path, "missing or not a string");
    if (tokens(a) !== tokens(b)) fail(code, path, `placeholders/tags differ\n  en: ${tokens(a)}\n  ${code}: ${tokens(b)}`);
    if (b.trim() === "" && a.trim() !== "") fail(code, path, "empty");
    return;
  }
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return fail(code, path, `array length ${b && b.length} != ${a.length}`);
    a.forEach((x, i) => compare(code, x, b[i], `${path}[${i}]`));
    return;
  }
  if (!b || typeof b !== "object") return fail(code, path, "missing object");
  for (const k of Object.keys(a)) compare(code, a[k], b[k], path ? `${path}.${k}` : k);
  for (const k of Object.keys(b)) if (!(k in a)) fail(code, `${path}.${k}`, "extra key");
}

for (const code of codes) {
  const file = `src/_data/i18n/${code}.json`;
  if (!existsSync(new URL("../" + file, import.meta.url))) { fail(code, file, "file missing"); continue; }
  compare(code, en, read(file), "");
}

// Watcher text: same keys and list lengths as English.
const wEn = read("src/_data/watcherText/en.json");
function sameShape(code, a, b, path) {
  if (Array.isArray(a)) {
    if (!Array.isArray(b) || a.length !== b.length) return fail(code, path, `array length ${b && b.length} != ${a.length}`);
    return a.forEach((x, i) => sameShape(code, x, b[i], `${path}[${i}]`));
  }
  if (a && typeof a === "object") {
    if (!b || typeof b !== "object") return fail(code, path, "missing");
    for (const k of Object.keys(a)) sameShape(code, a[k], b[k], `${path}.${k}`);
    for (const k of Object.keys(b)) if (!(k in a)) fail(code, `${path}.${k}`, "extra key");
    return;
  }
  if (typeof b !== "string" || !b.trim()) fail(code, path, "missing or empty");
}
for (const code of codes) {
  const f = `src/_data/watcherText/${code}.json`;
  if (!existsSync(new URL("../" + f, import.meta.url))) { fail(code, f, "file missing"); continue; }
  sameShape(code, wEn, read(f), "watcherText");
}

// Markdown articles.
const SECTIONS = ["guides", "compare", "for", "glossary"];
const text = (p) => readFileSync(new URL("../" + p, import.meta.url), "utf8");
function shape(src, code) {
  const fm = (src.match(/^---\n([\s\S]*?)\n---/) || [, ""])[1];
  const body = src.slice(fm.length + 8);
  const prefix = code === "en" ? "" : "/" + code;
  const strip = (u) => (prefix && (u === prefix || u.startsWith(prefix + "/")) ? u.slice(prefix.length) || "/" : u);
  return {
    keys: [...fm.matchAll(/^([a-zA-Z]+):/gm)].map((m) => m[1]).filter((k) => k !== "order").sort().join(" "),
    faq: (fm.match(/^\s+- \[/gm) || []).length,
    h2: (body.match(/^## /gm) || []).length,
    tables: (body.match(/^\|[ :-]*-{3}/gm) || []).length,
    rows: (body.match(/^\|/gm) || []).length,
    code: [...src.matchAll(/`([^`\n]+)`|<code>([^<]+)<\/code>/g)].map((m) => (m[1] || m[2]).replace(/&lt;/g, "<").replace(/&gt;/g, ">")).sort().join(" | "),
    links: [...src.matchAll(/\]\((\/[^)\s#]*)|href="(\/[^"#]*)"/g)].map((m) => strip(m[1] || m[2])).sort().join(" "),
  };
}
for (const section of SECTIONS) {
  const dir = `src/${section}`;
  if (!existsSync(new URL("../" + dir, import.meta.url))) continue;
  for (const file of readdirSync(new URL("../" + dir, import.meta.url)).filter((f) => f.endsWith(".md"))) {
    const en = shape(text(`${dir}/${file}`), "en");
    for (const code of codes) {
      const tf = `src/l10n/${code}/${section}/${file}`;
      if (!existsSync(new URL("../" + tf, import.meta.url))) { fail(code, tf, "translation missing"); continue; }
      const tr = shape(text(tf), code);
      for (const k of Object.keys(en)) {
        if (en[k] !== tr[k]) fail(code, tf, `${k} differs\n  en: ${en[k]}\n  ${code}: ${tr[k]}`);
      }
    }
  }
}
console.log(problems ? `${problems} problem(s)` : `OK: ${codes.join(", ")}`);
process.exit(problems ? 1 : 0);
