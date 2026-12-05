import { mkdir, readFile, writeFile } from "node:fs/promises";

const index = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const out = new URL("../dist/", import.meta.url);
const root = "https://reneg-ai.github.io/DraQu_Website/";
const pages = {
  nexus: ["Nexus", "Hidden hands, limited clues and shared lives. Discover DraQu’s cooperative card game, available in Steam Early Access."],
  runeduel: ["RuneDuel", "Discover RuneDuel, DraQu’s upcoming solo tactical card mode. Try a 3×3 capture example and explore the first PvE release."],
  roadmap: ["Roadmap", "See what’s playable in DraQu, what’s in development for RuneDuel PvE, and what is planned for later."],
  faq: ["FAQ", "What you can play in DraQu today, what’s coming with RuneDuel, and where to find updates or report a bug."],
  contact: ["Contact", "Get in touch with the DraQu team."],
  privacy: ["Privacy Policy", "Privacy information for DraQu."],
  terms: ["Terms of Service", "Terms of service for DraQu."],
  cookies: ["Cookie Policy", "Cookie information for DraQu."],
  guidelines: ["Community Guidelines", "Community guidelines for DraQu."],
};
const esc = (s) => s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
function tags(html, url, title, description) {
  const values = {
    'name="description"': description,
    'property="og:description"': description,
    'property="og:title"': title,
    'property="og:url"': url,
    'name="twitter:title"': title,
    'name="twitter:description"': description,
  };
  if (title) html = html.replace(/<title>.*?<\/title>/, `<title>${esc(title)}</title>`);
  for (const [key, val] of Object.entries(values)) {
    if (val) html = html.replace(new RegExp(`<meta ${key} content="[^"]*"\\s*/?>`), `<meta ${key} content="${esc(val)}" />`);
  }
  return html.replace("</head>", `  <link rel="canonical" href="${url}" />\n  </head>`);
}
await writeFile(new URL("index.html", out), tags(index, root));
for (const [path, [title, description]] of Object.entries(pages)) {
  const dir = new URL(`${path}/`, out);
  await mkdir(dir, { recursive: true });
  await writeFile(new URL("index.html", dir), tags(index, `${root}${path}/`, `${title} | DraQu`, description));
}
await writeFile(new URL("404.html", out), index.replace("</head>", '  <meta name="robots" content="noindex" />\n  </head>'));
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${["", "nexus/", "runeduel/", "roadmap/", "faq/"].map(path => `  <url><loc>${root}${path}</loc></url>`).join("\n")}\n</urlset>\n`;
await writeFile(new URL("sitemap.xml", out), sitemap);
