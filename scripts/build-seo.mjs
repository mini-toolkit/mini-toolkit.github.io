import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { execSync } from "node:child_process";
import { POST_SLUGS, GUIDES_CONTENT } from "./guides-content.mjs";

const ROOT = process.cwd();
const SITE_URL = "https://mini-toolkit.github.io";
const TODAY = new Date().toISOString().slice(0, 10);

function stripInlineMarkdown(text) {
  return String(text || "")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function extractKoSeoCard(guide, tool) {
  const koMd = String((guide && guide.ko) || "").replace(/\r\n/g, "\n");
  const fallbackSummary = (tool.i18n.ko && tool.i18n.ko.desc) || tool.i18n.en.desc;

  let summary = "";
  const overviewMatch = koMd.match(/##\s+개요\s*\n+([\s\S]*?)(?=\n##\s|$)/);
  if (overviewMatch) {
    const firstPara = overviewMatch[1]
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .find((p) => p && !p.startsWith("#"));
    if (firstPara) summary = stripInlineMarkdown(firstPara);
  }
  if (!summary) summary = fallbackSummary;

  let highlights = [];
  const bulletMatches = [...koMd.matchAll(/^- (.+)$/gm)].map((m) => stripInlineMarkdown(m[1]));
  if (bulletMatches.length > 0) {
    highlights = bulletMatches.slice(0, 4);
  } else {
    const sections = koMd.split(/\n(?=##\s+)/);
    for (const sec of sections) {
      if (/^##\s+(?:개요|사용\s*방법|자주\s*묻는\s*질문|보안)/.test(sec.trim())) continue;
      const numItems = [...sec.matchAll(/^\d+\.\s+(.+)$/gm)].map((m) => stripInlineMarkdown(m[1]));
      if (numItems.length > 0) {
        highlights = numItems.slice(0, 4);
        break;
      }
    }
  }

  return { summary, highlights };
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function truncateDesc(str, maxLen = 158) {
  const clean = String(str || "").replace(/\s+/g, " ").trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(" ");
  return (lastSpace > 80 ? sliced.slice(0, lastSpace) : sliced).trim() + "…";
}

function sanitizeUrl(url, rootPrefix = "./") {
  const trimmed = String(url || "").trim();
  if (trimmed.startsWith("./")) {
    return rootPrefix + trimmed.slice(2);
  }
  if (/^(https?:\/\/|\/|#|\.\.\/)/i.test(trimmed)) return trimmed;
  return "#";
}

function formatInlineMarkdown(text, rootPrefix) {
  let out = escapeHtml(text);
  out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
  out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  out = out.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
    return `<a href="${escapeHtml(sanitizeUrl(href, rootPrefix))}">${label}</a>`;
  });
  return out;
}

function renderMarkdown(md, rootPrefix = "./") {
  const lines = String(md || "").replace(/\r\n/g, "\n").split("\n");
  const html = [];
  let listType = null;

  function closeList() {
    if (listType) {
      html.push(`</${listType}>`);
      listType = null;
    }
  }

  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed) {
      closeList();
      continue;
    }

    const h = trimmed.match(/^(#{1,3})\s+(.+)$/);
    if (h) {
      closeList();
      const level = h[1].length;
      html.push(`<h${level}>${formatInlineMarkdown(h[2], rootPrefix)}</h${level}>`);
      continue;
    }

    const ol = trimmed.match(/^\d+\.\s+(.+)$/);
    if (ol) {
      if (listType !== "ol") {
        closeList();
        listType = "ol";
        html.push("<ol>");
      }
      html.push(`<li>${formatInlineMarkdown(ol[1], rootPrefix)}</li>`);
      continue;
    }

    const ul = trimmed.match(/^[-*]\s+(.+)$/);
    if (ul) {
      if (listType !== "ul") {
        closeList();
        listType = "ul";
        html.push("<ul>");
      }
      html.push(`<li>${formatInlineMarkdown(ul[1], rootPrefix)}</li>`);
      continue;
    }

    closeList();
    html.push(`<p>${formatInlineMarkdown(trimmed, rootPrefix)}</p>`);
  }
  closeList();
  return html.join("\n");
}

function loadTools() {
  const code = fs.readFileSync(path.join(ROOT, "shared", "tools-registry.js"), "utf8");
  const ctx = { window: {} };
  vm.runInNewContext(code, ctx);
  const tools = ctx.window.MINI_TOOLKIT_TOOLS;
  if (!Array.isArray(tools) || tools.length === 0) {
    throw new Error("Failed to load MINI_TOOLKIT_TOOLS from shared/tools-registry.js");
  }
  return tools;
}

function syncPostsJson(tools) {
  const postsPath = path.join(ROOT, "posts.json");
  const posts = JSON.parse(fs.readFileSync(postsPath, "utf8"));
  const toolByFolder = new Map(tools.map((t) => [t.folder, t]));

  const updated = posts.map((post) => {
    const slug = POST_SLUGS[post.folder];
    const guide = GUIDES_CONTENT[post.folder];
    const tool = toolByFolder.get(post.folder);
    if (!slug || !guide || !tool) {
      throw new Error(`Missing slug, guide, or tool mapping for folder: ${post.folder}`);
    }
    const next = {
      id: post.id,
      slug,
      date: post.date,
      tag: post.tag,
      folder: post.folder,
      i18n: { ...post.i18n }
    };
    next.i18n.en = {
      title: tool.i18n.en.name,
      summary: guide.toolSummary,
      content: guide.en
    };
    if (next.i18n.ko) {
      next.i18n.ko = {
        title: tool.i18n.ko.name,
        summary: tool.i18n.ko.desc,
        content: guide.ko
      };
    }
    return next;
  });

  fs.writeFileSync(postsPath, JSON.stringify(updated, null, 2) + "\n", "utf8");
  return updated;
}

function getRelatedTools(tool, allTools, count = 4) {
  const sameTag = allTools.filter((t) => t.folder !== tool.folder && t.tag === tool.tag);
  if (sameTag.length >= count) return sameTag.slice(0, count);
  const fallbackOrder = ["Developer", "Converter", "Encoding", "Text", "Generator", "Calculator", "Design", "Security", "Productivity"];
  const picked = [...sameTag];
  for (const tag of fallbackOrder) {
    if (picked.length >= count) break;
    for (const candidate of allTools) {
      if (candidate.folder === tool.folder) continue;
      if (candidate.tag === tag && !picked.some((p) => p.folder === candidate.folder)) {
        picked.push(candidate);
        if (picked.length >= count) break;
      }
    }
  }
  return picked.slice(0, count);
}

function replaceBlock(source, startMarker, endMarker, replacement) {
  const startIdx = source.indexOf(startMarker);
  const endIdx = source.indexOf(endMarker);
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    return source.slice(0, startIdx) + replacement + source.slice(endIdx + endMarker.length);
  }
  return null;
}

function buildHomeHtml(tools, posts) {
  const indexPath = path.join(ROOT, "index.html");
  let html = fs.readFileSync(indexPath, "utf8");

  const categories = ["ALL", ...Array.from(new Set(tools.map((t) => t.tag)))];
  const postByFolder = new Map(posts.map((p) => [p.folder, p]));
  const slugMap = {};
  for (const p of posts) {
    slugMap[p.id] = p.slug;
    slugMap[p.slug] = p.slug;
  }

  const homeTitle = `Mini Toolkit — ${tools.length} Free Online Web Utilities &amp; Guides`;
  const homeDesc = `${tools.length} free browser-based web utilities including Barcode & QR Generator, Image to PDF, JSON Formatter, Base64, Unit & Finance Calculators — fast and local.`;

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Mini Toolkit",
    url: `${SITE_URL}/`,
    description: homeDesc
  };
  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Mini Toolkit Web Utilities",
    numberOfItems: tools.length,
    itemListElement: tools.map((t, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: t.i18n.en.name,
      url: `${SITE_URL}/${t.folder}/`
    }))
  };

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${homeTitle}</title>`);

  const seoBlock = `<!-- SEO Meta -->
  <meta name="description" content="${escapeHtml(homeDesc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${SITE_URL}/" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Mini Toolkit" />
  <meta property="og:title" content="${homeTitle}" />
  <meta property="og:description" content="${escapeHtml(homeDesc)}" />
  <meta property="og:url" content="${SITE_URL}/" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${homeTitle}" />
  <meta name="twitter:description" content="${escapeHtml(homeDesc)}" />
  <script type="application/ld+json">${JSON.stringify(websiteSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(itemListSchema)}</script>
  <!-- /SEO Meta -->`;

  html = replaceBlock(html, "<!-- SEO Meta -->", "<!-- /SEO Meta -->", seoBlock);
  if (!html) throw new Error("Missing SEO Meta markers in index.html");

  html = html.replace(
    /<nav class="nav-tabs"[^>]*>[\s\S]*?<\/nav>/i,
    `<nav class="nav-tabs" aria-label="Main Menu">
        <a class="nav-tab active" data-tab="tools" href="./" data-i18n="nav.tools">Tools</a>
        <a class="nav-tab" data-tab="blog" href="./blog/" data-i18n="nav.blog">Blog</a>
        <a class="nav-tab" data-tab="comments" href="./comments/" data-i18n="nav.comments">Comments</a>
      </nav>`
  );

  const pillsHtml = categories
    .map((cat) => {
      const label = cat === "ALL" ? "All" : cat;
      const activeCls = cat === "ALL" ? " active" : "";
      const i18nAttr = cat === "ALL" ? ' data-i18n="dash.all"' : "";
      return `          <button class="cat-pill${activeCls}" type="button" data-cat="${escapeHtml(cat)}"${i18nAttr}>${escapeHtml(label)}</button>`;
    })
    .join("\n");

  const cardsHtml = tools
    .map((tool) => {
      const en = tool.i18n.en;
      return `        <a class="tool-card" href="./${escapeHtml(tool.folder)}/" data-tool-id="${escapeHtml(tool.id)}">
          <div class="tool-card-top">
            <span class="tool-icon">${escapeHtml(tool.icon)}</span>
            <span class="tool-tag">${escapeHtml(tool.tag)}</span>
          </div>
          <h3>${escapeHtml(en.name)}</h3>
          <p>${escapeHtml(en.desc)}</p>
        </a>`;
    })
    .join("\n");

  const guidesHtml = tools
    .map((tool) => {
      const post = postByFolder.get(tool.folder);
      return `        <a class="home-guide-link" href="./blog/${escapeHtml(post.slug)}/" data-folder="${escapeHtml(tool.folder)}">${escapeHtml(tool.i18n.en.name)} Guide</a>`;
    })
    .join("\n");

  const staticMain = `<!-- SSG:HOME-START -->
    <section class="view" id="tools-view">
      <div class="page-header">
        <h1 class="page-title" data-i18n="dash.title">Tools Dashboard</h1>
        <p class="page-desc" data-i18n="dash.intro">${tools.length} free, fast web utilities that run 100% locally in your browser — no sign-up or server uploads.</p>
      </div>
      <div class="dash-controls">
        <input id="dash-search" class="dash-search" type="search" value="" placeholder="Search ${tools.length} tools..." data-i18n-placeholder="dash.search" aria-label="Search ${tools.length} tools" />
        <div class="cat-pills" id="cat-pills">
${pillsHtml}
        </div>
      </div>
      <div class="tools-grid" id="tools-grid">
${cardsHtml}
      </div>
    </section>

    <section class="home-guides" id="home-guides" aria-labelledby="home-guides-title">
      <div class="home-guides-head">
        <h2 id="home-guides-title" data-i18n="dash.guidesTitle">Tool Usage Guides</h2>
        <a class="home-guides-all" href="./blog/" data-i18n="dash.guidesAll">View all ${tools.length} guides →</a>
      </div>
      <div class="home-guides-grid" id="home-guides-grid">
${guidesHtml}
      </div>
    </section>
    <!-- SSG:HOME-END -->`;

  html = html.replace(
    /<main class="container" id="app" aria-live="polite">[\s\S]*?<\/main>/i,
    `<main class="container" id="app" aria-live="polite">\n    ${staticMain}\n  </main>`
  );

  html = html.replace(
    /<footer id="site-footer">[\s\S]*?<\/footer>/i,
    `<footer id="site-footer">\n    <div class="container footer-inner">\n      <span data-i18n="footer.copy">© 2026 Mini Toolkit</span>\n    </div>\n  </footer>`
  );

  const clientScript = `<script>
    (function () {
      "use strict";

      const TOOLS = window.MINI_TOOLKIT_TOOLS || [];
      const i18n = window.MiniToolkitI18n;
      const appEl = document.getElementById("app");
      const POST_SLUG_MAP = ${JSON.stringify(slugMap)};

      let activeCategory = "ALL";
      let searchQuery = "";
      let isHydrated = false;

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function getToolHref(tool) {
        return window.location.protocol === "file:"
          ? "./" + tool.folder + "/index.html"
          : "./" + tool.folder + "/";
      }

      function getBlogHref(slug) {
        if (window.location.protocol === "file:") {
          return slug ? "./blog/" + slug + "/index.html" : "./blog/index.html";
        }
        return slug ? "./blog/" + slug + "/" : "./blog/";
      }

      function bindStaticControls() {
        const pillsEl = document.getElementById("cat-pills");
        if (pillsEl) {
          pillsEl.querySelectorAll(".cat-pill").forEach((btn) => {
            btn.addEventListener("click", () => {
              activeCategory = btn.dataset.cat || "ALL";
              pillsEl.querySelectorAll(".cat-pill").forEach((pill) => {
                pill.classList.toggle("active", pill.dataset.cat === activeCategory);
              });
              renderToolCards(i18n.getLang());
            });
          });
        }

        const searchEl = document.getElementById("dash-search");
        if (searchEl) {
          searchEl.addEventListener("input", () => {
            searchQuery = searchEl.value;
            renderToolCards(i18n.getLang());
          });
        }
      }

      function updateGuideLinks(lang) {
        const grid = document.getElementById("home-guides-grid");
        if (!grid) return;
        const suffix = lang === "ko" ? " 가이드" : "";
        TOOLS.forEach((tool) => {
          const link = grid.querySelector('[data-folder="' + tool.folder + '"]');
          if (!link) return;
          const loc = tool.i18n[lang] || tool.i18n.en;
          const slug = POST_SLUG_MAP["guide-" + tool.id] || tool.folder;
          link.href = getBlogHref(slug);
          link.textContent = lang === "ko" ? loc.name + suffix : loc.name + " Guide";
        });
        const allLink = document.querySelector(".home-guides-all");
        if (allLink) allLink.href = getBlogHref("");
      }

      function renderToolCards(lang) {
        const grid = document.getElementById("tools-grid");
        if (!grid) return;
        grid.innerHTML = "";
        const q = searchQuery.trim().toLowerCase();

        const filtered = TOOLS.filter((tool) => {
          if (activeCategory !== "ALL" && tool.tag !== activeCategory) return false;
          if (!q) return true;
          const loc = tool.i18n[lang] || tool.i18n.en;
          return (
            loc.name.toLowerCase().includes(q) ||
            loc.desc.toLowerCase().includes(q) ||
            tool.tag.toLowerCase().includes(q) ||
            tool.folder.toLowerCase().includes(q)
          );
        });

        if (filtered.length === 0) {
          grid.innerHTML = '<p class="page-desc">' + escapeHtml(i18n.t("dash.empty")) + "</p>";
          return;
        }

        filtered.forEach((tool) => {
          const loc = tool.i18n[lang] || tool.i18n.en;
          const card = document.createElement("a");
          card.href = getToolHref(tool);
          card.className = "tool-card";
          card.setAttribute("data-tool-id", tool.id);
          card.innerHTML = \`
            <div class="tool-card-top">
              <span class="tool-icon">\${escapeHtml(tool.icon)}</span>
              <span class="tool-tag">\${escapeHtml(tool.tag)}</span>
            </div>
            <h3>\${escapeHtml(loc.name)}</h3>
            <p>\${escapeHtml(loc.desc)}</p>
          \`;
          grid.appendChild(card);
        });
      }

      function renderToolsDashboard() {
        const lang = i18n.getLang();
        document.title = "Mini Toolkit — ${tools.length} Free Online Web Utilities & Guides";

        if (!isHydrated && document.getElementById("tools-grid")) {
          bindStaticControls();
          isHydrated = true;
          if (lang === "en" && activeCategory === "ALL" && !searchQuery) {
            if (window.location.protocol === "file:") {
              document.querySelectorAll("#tools-grid .tool-card").forEach((card, idx) => {
                if (TOOLS[idx]) card.href = getToolHref(TOOLS[idx]);
              });
              updateGuideLinks(lang);
            }
            return;
          }
        }

        if (!document.getElementById("tools-grid")) return;
        const searchEl = document.getElementById("dash-search");
        if (searchEl) searchEl.placeholder = i18n.t("dash.search");
        renderToolCards(lang);
        updateGuideLinks(lang);
      }

      function redirectToTool(toolId) {
        const tool = TOOLS.find((t) => t.id === toolId || t.folder === toolId);
        if (tool) {
          window.location.replace(getToolHref(tool));
          return;
        }
        renderToolsDashboard();
      }

      function redirectToBlog(rawId) {
        if (!rawId) {
          window.location.replace(getBlogHref(""));
          return;
        }
        const slug = POST_SLUG_MAP[rawId];
        if (slug) {
          window.location.replace(getBlogHref(slug));
          return;
        }
        window.location.replace(getBlogHref(""));
      }

      function handleRoute() {
        const params = new URLSearchParams(window.location.search);
        const queryTool = params.get("tool");
        const queryPost = params.get("post");
        const queryTab = params.get("tab");

        if (queryTool) { redirectToTool(queryTool); return; }
        if (queryPost) { redirectToBlog(queryPost); return; }
        if (queryTab === "blog") { redirectToBlog(""); return; }

        const hash = window.location.hash || "";
        if (hash === "#blog") {
          redirectToBlog("");
        } else if (hash.startsWith("#blog/")) {
          redirectToBlog(hash.slice(6));
        } else if (hash.startsWith("#tool/")) {
          redirectToTool(hash.slice(6));
        } else {
          renderToolsDashboard();
        }
      }

      document.getElementById("brand-link").addEventListener("click", (e) => {
        if (window.location.hash || window.location.search) {
          e.preventDefault();
          activeCategory = "ALL";
          searchQuery = "";
          const searchEl = document.getElementById("dash-search");
          if (searchEl) searchEl.value = "";
          document.querySelectorAll(".cat-pill").forEach((pill) => {
            pill.classList.toggle("active", pill.dataset.cat === "ALL");
          });
          window.history.pushState(null, "", window.location.pathname);
          renderToolsDashboard();
        }
      });

      window.addEventListener("hashchange", handleRoute);
      window.addEventListener("popstate", handleRoute);
      window.addEventListener("mini-toolkit-lang-change", handleRoute);
      handleRoute();
    })();
  </script>`;

  html = html.replace(/<script>\s*\(function \(\) \{[\s\S]*?\}\)\(\);\s*<\/script>/i, clientScript);
  html = html.replace(
    /<script\s+src="\.\/shared\/tools-registry\.js(?:\?[^"]*)?"\s*><\/script>/i,
    '<script src="./shared/tools-registry.js?v=20261217-1"></script>'
  );
  html = html.replace(
    /<script\s+src="\.\/shared\/i18n\.js(?:\?[^"]*)?"\s*><\/script>/i,
    '<script src="./shared/i18n.js?v=20261217-1"></script>'
  );
  fs.writeFileSync(indexPath, html, "utf8");
}

function buildBlogIndex(tools, posts) {
  const blogDir = path.join(ROOT, "blog");
  fs.mkdirSync(blogDir, { recursive: true });

  const title = "Blog &amp; Tool Guides — Mini Toolkit";
  const desc = `Step-by-step usage guides, format tips, and FAQs for all ${tools.length} browser-based utilities on Mini Toolkit.`;
  const canonical = `${SITE_URL}/blog/`;
  const categories = ["ALL", ...Array.from(new Set(posts.map((p) => p.tag || "Guide")))];

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Mini Toolkit Blog",
    url: canonical,
    description: desc,
    publisher: { "@type": "Organization", name: "Mini Toolkit", url: `${SITE_URL}/` },
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      headline: p.i18n.en.title,
      url: `${SITE_URL}/blog/${p.slug}/`,
      datePublished: p.date
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Blog", item: canonical }
    ]
  };

  const pillsHtml = categories
    .map((cat) => {
      const label = cat === "ALL" ? "All" : cat;
      const activeCls = cat === "ALL" ? " active" : "";
      const i18nAttr = cat === "ALL" ? ' data-i18n="dash.all"' : "";
      return `        <button class="cat-pill${activeCls}" type="button" data-cat="${escapeHtml(cat)}"${i18nAttr}>${escapeHtml(label)}</button>`;
    })
    .join("\n");

  const itemsHtml = posts
    .map((p) => {
      const en = p.i18n.en;
      return `      <a class="blog-item" href="./${escapeHtml(p.slug)}/" data-post-id="${escapeHtml(p.id)}" data-tag="${escapeHtml(p.tag || "Guide")}">
        <div class="blog-meta">
          <time datetime="${escapeHtml(p.date)}">${escapeHtml(p.date)}</time>
          <span>·</span>
          <span>${escapeHtml(p.tag || "Guide")}</span>
        </div>
        <h2>${escapeHtml(en.title)}</h2>
        <p>${escapeHtml(en.summary)}</p>
      </a>`;
    })
    .join("\n");

  const out = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title}</title>
  <meta name="description" content="${escapeHtml(desc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Mini Toolkit" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${escapeHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${escapeHtml(desc)}" />
  <script type="application/ld+json">${JSON.stringify(blogSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  <link rel="stylesheet" href="../shared/tool-common.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="../">
        <span class="brand-badge">MT</span>
        <span>Mini Toolkit</span>
      </a>
      <nav class="nav-tabs" aria-label="Main Menu">
        <a class="nav-tab" href="../" data-i18n="nav.tools">Tools</a>
        <a class="nav-tab active" href="./" data-i18n="nav.blog">Blog</a>
        <a class="nav-tab" href="../comments/" data-i18n="nav.comments">Comments</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <nav class="blog-breadcrumb" aria-label="Breadcrumb">
      <a href="../" data-i18n="nav.tools">Tools</a>
      <span>/</span>
      <span data-i18n="nav.blog">Blog</span>
    </nav>
    <div class="page-header">
      <h1 class="page-title" data-i18n="blog.title">Blog &amp; Tool Guides</h1>
      <p class="page-desc" data-i18n="blog.desc">Tool introductions, usage guides, and practical tips.</p>
    </div>

    <div class="cat-pills" id="blog-cat-pills" style="margin-bottom:18px;">
${pillsHtml}
    </div>

    <div class="blog-list" id="blog-list">
${itemsHtml}
    </div>
  </main>

  <footer id="site-footer">
    <div class="container footer-inner">
      <span data-i18n="footer.copy">© 2026 Mini Toolkit</span>
    </div>
  </footer>

  <script src="../shared/tools-registry.js?v=20261217-1"></script>
  <script src="../shared/i18n.js?v=20261217-1"></script>
  <script>
    (function () {
      "use strict";
      const i18n = window.MiniToolkitI18n;
      const listEl = document.getElementById("blog-list");
      const pillsEl = document.getElementById("blog-cat-pills");
      let activeCategory = "ALL";
      let postsCache = null;

      function getItemHref(slug) {
        return window.location.protocol === "file:"
          ? "./" + slug + "/index.html"
          : "./" + slug + "/";
      }

      function filterCards() {
        listEl.querySelectorAll(".blog-item").forEach((item) => {
          const tag = item.getAttribute("data-tag");
          item.style.display = activeCategory === "ALL" || tag === activeCategory ? "" : "none";
        });
      }

      if (pillsEl) {
        pillsEl.querySelectorAll(".cat-pill").forEach((btn) => {
          btn.addEventListener("click", () => {
            activeCategory = btn.dataset.cat || "ALL";
            pillsEl.querySelectorAll(".cat-pill").forEach((p) => {
              p.classList.toggle("active", p.dataset.cat === activeCategory);
            });
            filterCards();
          });
        });
      }

      async function translatePosts() {
        const lang = i18n.getLang();
        if (window.location.protocol === "file:") {
          listEl.querySelectorAll(".blog-item").forEach((item) => {
            const href = item.getAttribute("href");
            if (href && !href.endsWith("index.html")) item.href = href + "index.html";
          });
        }
        if (lang === "en" && !postsCache) return;
        try {
          if (!postsCache) {
            const res = await fetch("../posts.json");
            if (!res.ok) return;
            postsCache = await res.json();
          }
          const byId = new Map(postsCache.map((p) => [p.id, p]));
          listEl.querySelectorAll(".blog-item").forEach((item) => {
            const post = byId.get(item.getAttribute("data-post-id"));
            if (!post || !post.i18n) return;
            const loc = post.i18n[lang] || post.i18n.en;
            const h2 = item.querySelector("h2");
            const p = item.querySelector("p");
            if (h2 && loc.title) h2.textContent = loc.title;
            if (p && loc.summary) p.textContent = loc.summary;
            item.href = getItemHref(post.slug);
          });
          document.title = i18n.t("blog.title") + " — Mini Toolkit";
        } catch {}
      }

      window.addEventListener("mini-toolkit-lang-change", translatePosts);
      if (i18n.getLang() !== "en" || window.location.protocol === "file:") {
        translatePosts();
      }
    })();
  </script>
</body>
</html>
`;

  fs.writeFileSync(path.join(blogDir, "index.html"), out, "utf8");
}

function buildBlogPostPages(tools, posts) {
  const toolByFolder = new Map(tools.map((t) => [t.folder, t]));
  const postByFolder = new Map(posts.map((p) => [p.folder, p]));

  for (const post of posts) {
    const tool = toolByFolder.get(post.folder);
    const dir = path.join(ROOT, "blog", post.slug);
    fs.mkdirSync(dir, { recursive: true });

    const en = post.i18n.en;
    const title = `${en.title} Guide — Mini Toolkit Blog`;
    const desc = truncateDesc(en.summary);
    const canonical = `${SITE_URL}/blog/${post.slug}/`;
    const toolUrl = `${SITE_URL}/${post.folder}/`;

    const articleSchema = {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: `${en.title} Guide`,
      description: desc,
      datePublished: post.date,
      dateModified: TODAY,
      inLanguage: "en",
      articleSection: post.tag || "Guide",
      mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
      author: { "@type": "Organization", name: "Mini Toolkit", url: `${SITE_URL}/` },
      publisher: { "@type": "Organization", name: "Mini Toolkit", url: `${SITE_URL}/` },
      about: { "@type": "WebApplication", name: tool.i18n.en.name, url: toolUrl }
    };

    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
        { "@type": "ListItem", position: 3, name: `${en.title} Guide`, item: canonical }
      ]
    };

    const bodyHtml = renderMarkdown(en.content, "../../");
    const relatedTools = getRelatedTools(tool, tools, 4);
    const relatedHtml = relatedTools
      .map((rt) => {
        const rp = postByFolder.get(rt.folder);
        return `        <a class="related-chip" href="../${escapeHtml(rp.slug)}/" data-related-folder="${escapeHtml(rt.folder)}" data-chip-type="guide">${escapeHtml(rt.i18n.en.name)} Guide</a>
        <a class="related-chip" href="../../${escapeHtml(rt.folder)}/" data-related-folder="${escapeHtml(rt.folder)}" data-chip-type="tool">Open ${escapeHtml(rt.i18n.en.name)}</a>`;
      })
      .join("\n");

    const out = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(desc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="article" />
  <meta property="og:site_name" content="Mini Toolkit" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(desc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta property="article:published_time" content="${escapeHtml(post.date)}" />
  <meta property="article:section" content="${escapeHtml(post.tag || "Guide")}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(desc)}" />
  <script type="application/ld+json">${JSON.stringify(articleSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  <link rel="stylesheet" href="../../shared/tool-common.css" />
</head>
<body data-post-id="${escapeHtml(post.id)}" data-post-slug="${escapeHtml(post.slug)}" data-tool-folder="${escapeHtml(post.folder)}">
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="../../">
        <span class="brand-badge">MT</span>
        <span>Mini Toolkit</span>
      </a>
      <nav class="nav-tabs" aria-label="Main Menu">
        <a class="nav-tab" href="../../" data-i18n="nav.tools">Tools</a>
        <a class="nav-tab active" href="../" data-i18n="nav.blog">Blog</a>
        <a class="nav-tab" href="../../comments/" data-i18n="nav.comments">Comments</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <nav class="blog-breadcrumb" aria-label="Breadcrumb">
      <a href="../../" data-i18n="nav.tools">Tools</a>
      <span>/</span>
      <a href="../" data-i18n="nav.blog">Blog</a>
      <span>/</span>
      <span id="crumb-title">${escapeHtml(en.title)}</span>
    </nav>

    <a class="back-btn" href="../" data-i18n="blog.back">← Back to Posts</a>

    <article class="panel">
      <div class="blog-meta">
        <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
        <span>·</span>
        <span>${escapeHtml(post.tag || "Guide")}</span>
      </div>
      <div class="markdown-body" id="post-body">
${bodyHtml}
      </div>
      <div class="blog-cta-box">
        <span class="blog-cta-text" id="cta-label">Ready to try ${escapeHtml(tool.i18n.en.name)}?</span>
        <a class="btn btn-primary" id="cta-link" href="../../${escapeHtml(post.folder)}/">Open ${escapeHtml(tool.i18n.en.name)} →</a>
      </div>
    </article>

    <section class="panel tool-seo-card" aria-labelledby="related-guides-heading">
      <h2 id="related-guides-heading">Related Tools &amp; Guides</h2>
      <div class="related-links">
${relatedHtml}
      </div>
    </section>
  </main>

  <footer id="site-footer">
    <div class="container footer-inner">
      <span data-i18n="footer.copy">© 2026 Mini Toolkit</span>
    </div>
  </footer>

  <script src="../../shared/tools-registry.js?v=20261217-1"></script>
  <script src="../../shared/i18n.js?v=20261217-1"></script>
  <script>
    (function () {
      "use strict";
      const i18n = window.MiniToolkitI18n;
      const postId = document.body.getAttribute("data-post-id");
      const folder = ${JSON.stringify(post.folder)};
      let postsCache = null;

      function escapeHtml(str) {
        return String(str)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }

      function sanitizeUrl(url) {
        const trimmed = url.trim();
        if (trimmed.startsWith("./")) {
          const rest = trimmed.slice(2);
          return window.location.protocol === "file:" && rest.endsWith("/")
            ? "../../" + rest + "index.html"
            : "../../" + rest;
        }
        if (/^(https?:\\/\\/|\\/|#|\\.\\.\\/)/i.test(trimmed)) return trimmed;
        return "#";
      }

      function formatInlineMarkdown(text) {
        let out = escapeHtml(text);
        out = out.replace(/\`([^\`]+)\`/g, "<code>$1</code>");
        out = out.replace(/\\*\\*([^*]+)\\*\\*/g, "<strong>$1</strong>");
        out = out.replace(/\\*([^*]+)\\*/g, "<em>$1</em>");
        out = out.replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g, function (_, label, href) {
          return '<a href="' + escapeHtml(sanitizeUrl(href)) + '">' + label + "</a>";
        });
        return out;
      }

      function renderMarkdown(md) {
        const lines = String(md || "").replace(/\\r\\n/g, "\\n").split("\\n");
        const html = [];
        let listType = null;
        function closeList() {
          if (listType) { html.push("</" + listType + ">"); listType = null; }
        }
        for (let i = 0; i < lines.length; i++) {
          const trimmed = lines[i].trim();
          if (!trimmed) { closeList(); continue; }
          const h = trimmed.match(/^(#{1,3})\\s+(.+)$/);
          if (h) { closeList(); html.push("<h" + h[1].length + ">" + formatInlineMarkdown(h[2]) + "</h" + h[1].length + ">"); continue; }
          const ol = trimmed.match(/^\\d+\\.\\s+(.+)$/);
          if (ol) { if (listType !== "ol") { closeList(); listType = "ol"; html.push("<ol>"); } html.push("<li>" + formatInlineMarkdown(ol[1]) + "</li>"); continue; }
          const ul = trimmed.match(/^[-*]\\s+(.+)$/);
          if (ul) { if (listType !== "ul") { closeList(); listType = "ul"; html.push("<ul>"); } html.push("<li>" + formatInlineMarkdown(ul[1]) + "</li>"); continue; }
          closeList();
          html.push("<p>" + formatInlineMarkdown(trimmed) + "</p>");
        }
        closeList();
        return html.join("\\n");
      }

      async function updatePostLanguage() {
        const lang = i18n.getLang();
        if (window.location.protocol === "file:") {
          const cta = document.getElementById("cta-link");
          if (cta) cta.href = "../../" + folder + "/index.html";
        }
        if (lang === "en" && !postsCache) return;
        try {
          if (!postsCache) {
            const res = await fetch("../../posts.json");
            if (!res.ok) return;
            postsCache = await res.json();
          }
          const post = postsCache.find((p) => p.id === postId);
          if (!post || !post.i18n) return;
          const loc = post.i18n[lang] || post.i18n.en;
          const bodyEl = document.getElementById("post-body");
          const crumbEl = document.getElementById("crumb-title");
          if (bodyEl && loc.content) bodyEl.innerHTML = renderMarkdown(loc.content);
          if (crumbEl && loc.title) crumbEl.textContent = loc.title;
          if (loc.title) document.title = loc.title + " — Mini Toolkit Blog";
        } catch {}
      }

      window.addEventListener("mini-toolkit-lang-change", updatePostLanguage);
      if (i18n.getLang() !== "en" || window.location.protocol === "file:") {
        updatePostLanguage();
      }
    })();
  </script>
</body>
</html>
`;

    fs.writeFileSync(path.join(dir, "index.html"), out, "utf8");
  }
}

function enhanceToolPages(tools, posts) {
  const postByFolder = new Map(posts.map((p) => [p.folder, p]));

  for (const tool of tools) {
    const filePath = path.join(ROOT, tool.folder, "index.html");
    let html = fs.readFileSync(filePath, "utf8");

    const enName = tool.i18n.en.name;
    const koName = tool.i18n.ko ? tool.i18n.ko.name : enName;
    const enDesc = truncateDesc(tool.i18n.en.desc, 158);
    const canonical = `${SITE_URL}/${tool.folder}/`;
    const post = postByFolder.get(tool.folder);
    const guide = GUIDES_CONTENT[tool.folder];
    const related = getRelatedTools(tool, tools, 4);

    // 1. Normalize html lang="en" and <title>
    html = html.replace(/<html\b[^>]*>/i, '<html lang="en">');
    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(enName)} — Mini Toolkit</title>`);

    // 2. Replace SEO Meta block with WebApplication + BreadcrumbList schemas
    const webAppSchema = {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: enName,
      alternateName: koName,
      url: canonical,
      description: tool.i18n.en.desc,
      applicationCategory: "UtilitiesApplication",
      operatingSystem: "All",
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
    };
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: enName, item: canonical }
      ]
    };
    const ogTitle = `${escapeHtml(enName)} — Mini Toolkit`;
    const seoMeta = `<!-- SEO Meta -->
  <meta name="description" content="${escapeHtml(enDesc)}" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href="${canonical}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Mini Toolkit" />
  <meta property="og:title" content="${ogTitle}" />
  <meta property="og:description" content="${escapeHtml(enDesc)}" />
  <meta property="og:url" content="${canonical}" />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${ogTitle}" />
  <meta name="twitter:description" content="${escapeHtml(enDesc)}" />
  <script type="application/ld+json">${JSON.stringify(webAppSchema)}</script>
  <script type="application/ld+json">${JSON.stringify(breadcrumbSchema)}</script>
  <!-- /SEO Meta -->`;

    const updatedMeta = replaceBlock(html, "<!-- SEO Meta -->", "<!-- /SEO Meta -->", seoMeta);
    if (!updatedMeta) throw new Error(`Missing SEO Meta markers in ${tool.folder}/index.html`);
    html = updatedMeta;

    // 3. Fix header Blog/Comments links & normalize initial EN H1/desc for previously KO-initial pages
    html = html.replace(/href="\.\.\/index\.html#blog"/g, 'href="../blog/"');
    if (tool.folder === "barcodeGen") {
      html = html.replace(
        /<nav class="site-nav-tabs"[^>]*>[\s\S]*?<\/nav>/i,
        `<nav class="site-nav-tabs" aria-label="Main Menu">
        <a class="site-nav-tab active" href="../" data-i18n="nav.tools">Tools</a>
        <a class="site-nav-tab" href="../blog/" data-i18n="nav.blog">Blog</a>
        <a class="site-nav-tab" href="../comments/" data-i18n="nav.comments">Comments</a>
      </nav>`
      );
    } else {
      html = html.replace(
        /<nav class="nav-tabs"[^>]*>[\s\S]*?<\/nav>/i,
        `<nav class="nav-tabs" aria-label="Main Menu">
        <a class="nav-tab active" href="../" data-i18n="nav.tools">Tools</a>
        <a class="nav-tab" href="../blog/" data-i18n="nav.blog">Blog</a>
        <a class="nav-tab" href="../comments/" data-i18n="nav.comments">Comments</a>
      </nav>`
      );
    }
    html = html.replace(/<h1 class="page-title">[\s\S]*?<\/h1>/i, `<h1 class="page-title">${escapeHtml(enName)}</h1>`);
    html = html.replace(/<p class="page-desc">[\s\S]*?<\/p>/i, `<p class="page-desc">${escapeHtml(tool.i18n.en.desc)}</p>`);
    if (tool.folder === "barcodeGen") {
      html = html.replace(
        /<p class="subtitle" data-i18n="bg\.sub">[\s\S]*?<\/p>/i,
        '<p class="subtitle" data-i18n="bg.sub">Generate barcodes and QR codes directly in your browser and save as PNG or SVG.</p>'
      );
    }

    // 4. Static footer fallback for tools using #site-footer
    html = html.replace(
      /<footer id="site-footer">[\s\S]*?<\/footer>/i,
      `<footer id="site-footer">\n    <div class="container footer-inner">\n      <span data-i18n="footer.copy">© 2026 Mini Toolkit</span>\n    </div>\n  </footer>`
    );

    // 5. Inject/replace static SEO Guide & Related Tools card right before comments-card
    const cardClass = tool.folder === "barcodeGen" ? "card tool-seo-card" : "panel tool-seo-card";
    const highlightsHtml = guide.highlights
      .map((item) => `        <li>${escapeHtml(item)}</li>`)
      .join("\n");
    const relatedHtml = related
      .map((rt) => `        <a class="related-chip" href="../${escapeHtml(rt.folder)}/" data-related-folder="${escapeHtml(rt.folder)}">${escapeHtml(rt.i18n.en.name)}</a>`)
      .join("\n");
    const koSeoData = extractKoSeoCard(guide, tool);
    const seoI18nJson = JSON.stringify({ ...(guide.seoI18n || {}), ko: koSeoData }).replace(/</g, "\\u003c");

    const seoSection = `<!-- SEO-GUIDE-START -->
    <section class="${cardClass}" aria-labelledby="tool-guide-title" data-tool-folder="${escapeHtml(tool.folder)}" data-tool-tag="${escapeHtml(tool.tag)}">
      <h2 id="tool-guide-title">About ${escapeHtml(enName)}</h2>
      <p class="tool-seo-summary">${escapeHtml(guide.toolSummary)}</p>
      <ul class="tool-seo-list">
${highlightsHtml}
      </ul>
      <a class="tool-guide-link" href="../blog/${escapeHtml(post.slug)}/">Read the full ${escapeHtml(enName)} guide →</a>
      <h3 class="tool-related-title">Related ${escapeHtml(tool.tag)} &amp; Utility Tools</h3>
      <div class="related-links">
${relatedHtml}
      </div>
      <script type="application/json" class="tool-seo-i18n">${seoI18nJson}</script>
    </section>
    <!-- SEO-GUIDE-END -->`;

    const replacedGuide = replaceBlock(html, "<!-- SEO-GUIDE-START -->", "<!-- SEO-GUIDE-END -->", seoSection);
    if (replacedGuide) {
      html = replacedGuide;
    } else {
      const commentsRegex = /(\s*)<section class="(?:panel|card) comments-card"/i;
      if (!commentsRegex.test(html)) {
        throw new Error(`Could not find comments-card insertion point in ${tool.folder}/index.html`);
      }
      html = html.replace(commentsRegex, `\n    ${seoSection}$1<section class="${tool.folder === "barcodeGen" ? "card" : "panel"} comments-card"`);
    }

    html = html.replace(
      /<script\s+src="\.\.\/shared\/tools-registry\.js(?:\?[^"]*)?"\s*><\/script>/i,
      '<script src="../shared/tools-registry.js?v=20261217-1"></script>'
    );
    html = html.replace(
      /<script\s+src="\.\.\/shared\/i18n\.js(?:\?[^"]*)?"\s*><\/script>/i,
      '<script src="../shared/i18n.js?v=20261217-1"></script>'
    );

    fs.writeFileSync(filePath, html, "utf8");
  }
}

function enhanceCommentsPage() {
  const filePath = path.join(ROOT, "comments", "index.html");
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, "utf8");
  html = html.replace(
    /<script\s+src="\.\.\/shared\/tools-registry\.js(?:\?[^"]*)?"\s*><\/script>/i,
    '<script src="../shared/tools-registry.js?v=20261217-1"></script>'
  );
  html = html.replace(
    /<script\s+src="\.\.\/shared\/i18n\.js(?:\?[^"]*)?"\s*><\/script>/i,
    '<script src="../shared/i18n.js?v=20261217-1"></script>'
  );
  html = html.replace(
    /<script\s+type="module"\s+src="\.\/app\.js(?:\?[^"]*)?"\s*><\/script>/i,
    '<script type="module" src="./app.js?v=20261216-3"></script>'
  );
  fs.writeFileSync(filePath, html, "utf8");
}

function updateCoupangRobotsMeta() {
  const filePath = path.join(ROOT, "coupang", "index.html");
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, "utf8");
  if (!/<meta\s+name="robots"/i.test(html)) {
    html = html.replace(
      /<meta\s+name="viewport"[^>]*>/i,
      (m) => `${m}\n  <meta name="robots" content="noindex, nofollow" />`
    );
    fs.writeFileSync(filePath, html, "utf8");
  }
}

function build404Html(tools) {
  const out = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Page Not Found (404) — Mini Toolkit</title>
  <meta name="robots" content="noindex, follow" />
  <link rel="stylesheet" href="/shared/tool-common.css" />
</head>
<body>
  <header class="site-header">
    <div class="container nav-inner">
      <a class="brand" href="/">
        <span class="brand-badge">MT</span>
        <span>Mini Toolkit</span>
      </a>
      <nav class="nav-tabs" aria-label="Main Menu">
        <a class="nav-tab" href="/">Tools</a>
        <a class="nav-tab" href="/blog/">Blog</a>
        <a class="nav-tab" href="/comments/">Comments</a>
      </nav>
    </div>
  </header>

  <main class="container">
    <section class="panel" style="text-align:center;padding:42px 24px;">
      <h1 class="page-title">404 — Page Not Found</h1>
      <p class="page-desc" style="margin:10px auto 22px;max-width:480px;">The page or tool URL you requested could not be found. Browse all ${tools.length} utilities or read our usage guides below.</p>
      <div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">
        <a class="btn btn-primary" href="/" style="text-decoration:none;">Browse All ${tools.length} Tools</a>
        <a class="btn" href="/blog/" style="text-decoration:none;">Read Tool Guides</a>
      </div>
    </section>
  </main>

  <footer id="site-footer">
    <div class="container footer-inner">
      <span>© 2026 Mini Toolkit</span>
    </div>
  </footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, "404.html"), out, "utf8");
}

function getLastMod(relPath) {
  try {
    const status = execSync(`git status --porcelain -- "${relPath}"`, { cwd: ROOT, encoding: "utf8" }).trim();
    if (status) return TODAY;
    const gitDate = execSync(`git log -1 --format=%cs -- "${relPath}"`, { cwd: ROOT, encoding: "utf8" }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(gitDate) ? gitDate : TODAY;
  } catch {
    return TODAY;
  }
}

function buildSitemapXml(tools, posts) {
  const urls = [
    { loc: `${SITE_URL}/`, file: "index.html", changefreq: "weekly", priority: "1.0" },
    { loc: `${SITE_URL}/blog/`, file: "blog/index.html", changefreq: "weekly", priority: "0.9" },
    { loc: `${SITE_URL}/comments/`, file: "comments/index.html", changefreq: "weekly", priority: "0.7" },
    ...tools.map((t) => ({
      loc: `${SITE_URL}/${t.folder}/`,
      file: `${t.folder}/index.html`,
      changefreq: "monthly",
      priority: "0.8"
    })),
    ...posts.map((p) => ({
      loc: `${SITE_URL}/blog/${p.slug}/`,
      file: `blog/${p.slug}/index.html`,
      changefreq: "monthly",
      priority: "0.7"
    }))
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeHtml(u.loc)}</loc>
    <lastmod>${getLastMod(u.file)}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), xml, "utf8");
  return urls.length;
}

function main() {
  const tools = loadTools();
  const posts = syncPostsJson(tools);
  buildHomeHtml(tools, posts);
  buildBlogIndex(tools, posts);
  buildBlogPostPages(tools, posts);
  enhanceToolPages(tools, posts);
  enhanceCommentsPage();
  updateCoupangRobotsMeta();
  build404Html(tools);
  const urlCount = buildSitemapXml(tools, posts);
  console.log(`SEO static build complete: ${tools.length} tools, ${posts.length} blog posts, ${urlCount} sitemap URLs.`);
}

main();
