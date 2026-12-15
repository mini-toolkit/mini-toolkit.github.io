import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = process.cwd();
const SITE_URL = "https://mini-toolkit.github.io";

function loadTools() {
  const code = fs.readFileSync(path.join(ROOT, "shared", "tools-registry.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  return ctx.window.MINI_TOOLKIT_TOOLS;
}

function stripTags(html) {
  return html.replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<style[\s\S]*?<\/style>/gi, " ").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function resolveHref(fromFile, href) {
  if (!href || href.startsWith("#") || /^https?:\/\//i.test(href) || href.startsWith("mailto:") || href.startsWith("javascript:")) {
    return null;
  }
  const clean = href.split("#")[0].split("?")[0];
  if (!clean) return null;
  if (clean.startsWith("/")) {
    const rel = clean.slice(1);
    const full = path.join(ROOT, rel);
    if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
    if (fs.existsSync(path.join(full, "index.html"))) return path.join(full, "index.html");
    return { broken: clean };
  }
  const dir = path.dirname(path.join(ROOT, fromFile));
  const full = path.resolve(dir, clean);
  if (fs.existsSync(full) && fs.statSync(full).isFile()) return full;
  if (fs.existsSync(path.join(full, "index.html"))) return path.join(full, "index.html");
  return { broken: clean };
}

function main() {
  const tools = loadTools();
  const posts = JSON.parse(fs.readFileSync(path.join(ROOT, "posts.json"), "utf8"));
  const errors = [];

  const publicFiles = [
    "index.html",
    "blog/index.html",
    "comments/index.html",
    ...tools.map((t) => `${t.folder}/index.html`),
    ...posts.map((p) => `blog/${p.slug}/index.html`)
  ];
  const allHtmlFiles = [...publicFiles, "coupang/index.html", "404.html"];

  const seenTitles = new Map();
  const seenDescs = new Map();
  const seenCanonicals = new Map();
  const pageCanonicals = new Set();

  for (const rel of allHtmlFiles) {
    const full = path.join(ROOT, rel);
    if (!fs.existsSync(full)) {
      errors.push(`Missing file: ${rel}`);
      continue;
    }
    const html = fs.readFileSync(full, "utf8");
    const isPrivateOrError = rel === "coupang/index.html" || rel === "404.html";

    const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1]?.trim();
    const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1]?.trim();
    const robots = (html.match(/<meta\s+name="robots"\s+content="([^"]*)"/i) || [])[1]?.trim();
    const canonical = (html.match(/<link\s+rel="canonical"\s+href="([^"]*)"/i) || [])[1]?.trim();
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => stripTags(m[1]));

    if (!title) errors.push(`${rel}: missing <title>`);
    if (h1s.length !== 1) errors.push(`${rel}: expected 1 <h1>, found ${h1s.length}`);

    if (seenTitles.has(title)) errors.push(`${rel}: duplicate <title> with ${seenTitles.get(title)}: "${title}"`);
    else if (title) seenTitles.set(title, rel);

    if (isPrivateOrError) {
      if (!robots || !robots.includes("noindex")) {
        errors.push(`${rel}: expected noindex robots meta, got "${robots}"`);
      }
      continue;
    }

    if (!desc) errors.push(`${rel}: missing meta description`);
    if (seenDescs.has(desc)) errors.push(`${rel}: duplicate meta description with ${seenDescs.get(desc)}`);
    else if (desc) seenDescs.set(desc, rel);

    if (!robots || !robots.includes("index")) errors.push(`${rel}: robots should allow indexing, got "${robots}"`);
    if (!canonical || !canonical.startsWith(SITE_URL + "/")) errors.push(`${rel}: invalid canonical "${canonical}"`);
    if (seenCanonicals.has(canonical)) errors.push(`${rel}: duplicate canonical with ${seenCanonicals.get(canonical)}`);
    else if (canonical) {
      seenCanonicals.set(canonical, rel);
      pageCanonicals.add(canonical);
    }

    const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
    const ldTypes = [];
    for (const m of ldMatches) {
      try {
        const obj = JSON.parse(m[1]);
        ldTypes.push(obj["@type"]);
      } catch (e) {
        errors.push(`${rel}: invalid JSON-LD (${e.message})`);
      }
    }

    if (rel === "index.html") {
      if (!ldTypes.includes("WebSite") || !ldTypes.includes("ItemList")) {
        errors.push(`${rel}: expected WebSite and ItemList JSON-LD, got ${ldTypes.join(", ")}`);
      }
      const mainHtml = (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i) || [])[1] || "";
      const mainText = stripTags(mainHtml);
      if (mainText.length < 500) errors.push(`${rel}: main static text too short (${mainText.length})`);
      for (const t of tools) {
        if (!mainHtml.includes(`href="./${t.folder}/"`)) errors.push(`${rel}: missing static link to ./${t.folder}/`);
      }
      for (const p of posts) {
        if (!mainHtml.includes(`href="./blog/${p.slug}/"`)) errors.push(`${rel}: missing static link to ./blog/${p.slug}/`);
      }
    } else if (rel === "blog/index.html") {
      if (!ldTypes.includes("Blog") || !ldTypes.includes("BreadcrumbList")) {
        errors.push(`${rel}: expected Blog and BreadcrumbList JSON-LD`);
      }
    } else if (rel === "comments/index.html") {
      if (!ldTypes.includes("CollectionPage") || !ldTypes.includes("BreadcrumbList")) {
        errors.push(`${rel}: expected CollectionPage and BreadcrumbList JSON-LD`);
      }
    } else if (rel.startsWith("blog/")) {
      if (!ldTypes.includes("Article") || !ldTypes.includes("BreadcrumbList")) {
        errors.push(`${rel}: expected Article and BreadcrumbList JSON-LD`);
      }
      const bodyMatch = html.match(/<div class="markdown-body" id="post-body">([\s\S]*?)<\/div>\s*<div class="blog-cta-box">/i);
      const bodyText = stripTags(bodyMatch ? bodyMatch[1] : "");
      if (bodyText.length < 600) errors.push(`${rel}: blog post body too short (${bodyText.length} chars)`);
    } else {
      if (!ldTypes.includes("WebApplication") || !ldTypes.includes("BreadcrumbList")) {
        errors.push(`${rel}: expected WebApplication and BreadcrumbList JSON-LD`);
      }
      if (html.includes("index.html#blog")) errors.push(`${rel}: still contains legacy #blog link`);
    }

    // Verify all internal href links resolve (outside inline <script> blocks)
    const htmlNoScripts = html.replace(/<script[\s\S]*?<\/script>/gi, "");
    const hrefs = [...htmlNoScripts.matchAll(/\bhref="([^"]+)"/gi)].map((m) => m[1]);
    for (const h of hrefs) {
      const res = resolveHref(rel, h);
      if (res && res.broken) {
        errors.push(`${rel}: broken href="${h}" (resolved missing: ${res.broken})`);
      }
    }
  }

  // Verify sitemap.xml
  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const lastmods = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  const expectedUrls = 3 + tools.length + posts.length;
  if (locs.length !== expectedUrls) errors.push(`sitemap.xml: expected ${expectedUrls} URLs, got ${locs.length}`);
  if (lastmods.some((d) => !/^\d{4}-\d{2}-\d{2}$/.test(d))) errors.push("sitemap.xml: invalid lastmod format");
  for (const loc of locs) {
    if (!pageCanonicals.has(loc)) errors.push(`sitemap.xml: URL ${loc} does not match any page canonical`);
    if (loc.includes("coupang") || loc.includes("404")) errors.push(`sitemap.xml: forbidden URL ${loc}`);
  }
  for (const canon of pageCanonicals) {
    if (!locs.includes(canon)) errors.push(`sitemap.xml: missing canonical ${canon}`);
  }

  // Verify robots.txt
  const robotsTxt = fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8");
  if (!robotsTxt.includes("Disallow: /coupang/") || !robotsTxt.includes("Sitemap: https://mini-toolkit.github.io/sitemap.xml")) {
    errors.push("robots.txt: unexpected directives");
  }

  // Verify uniqueness across 30 blog posts
  const wordSets = posts.map((p) => {
    const words = new Set(p.i18n.en.content.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter((w) => w.length > 3));
    return { slug: p.slug, words };
  });
  let maxOverlap = 0;
  let maxPair = "";
  for (let i = 0; i < wordSets.length; i++) {
    for (let j = i + 1; j < wordSets.length; j++) {
      const a = wordSets[i].words;
      const b = wordSets[j].words;
      let inter = 0;
      for (const w of a) if (b.has(w)) inter++;
      const jaccard = inter / (a.size + b.size - inter);
      if (jaccard > maxOverlap) {
        maxOverlap = jaccard;
        maxPair = `${wordSets[i].slug} vs ${wordSets[j].slug}`;
      }
    }
  }

  console.log(`Checked ${allHtmlFiles.length} HTML files, ${locs.length} sitemap URLs, max blog post Jaccard similarity: ${(maxOverlap * 100).toFixed(1)}% (${maxPair})`);
  if (errors.length > 0) {
    console.error("VERIFICATION FAILED:\n" + errors.join("\n"));
    process.exit(1);
  }
  console.log("ALL SEO VERIFICATION CHECKS PASSED.");
}

main();
