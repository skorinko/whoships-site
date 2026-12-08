// One entry per article-section index page: each section in every site locale.
import site from "./site.js";
import { sections } from "../_lib/articles.js";

export default site.locales.flatMap((locale) => sections.map((section) => ({ ...locale, section, pageKey: `section-${section}` })));
