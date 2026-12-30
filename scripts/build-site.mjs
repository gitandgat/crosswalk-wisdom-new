// Builds the personal site's static pages from scripts/site-content.mjs:
//   index.html (home, Vite entry), public/poems/*, public/articles/*, public/404.html, public/sitemap.xml
// Runs before every build (see "prebuild" in package.json).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { POEMS, ARTICLES, PROJECTS, WINTER_TALK, DATA_REPORT } from "./site-content.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://www.crosswalkwisdom.com";
const NAME = "Sahawat Nilwatcharamanee";
const LINKEDIN = "https://www.linkedin.com/in/sahawatcrosswalkwisdom/";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmtDate = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
};

// Night-to-morning sky used by poem pages (same steps as the LinkedIn slides).
const DARK = [["#14171f", "#1d222e"], ["#161a24", "#232838"], ["#191e2b", "#2b3046"], ["#1f2436", "#3a3852"], ["#272b42", "#50415a"], ["#30314b", "#6b4b5b"], ["#30314b", "#6b4b5b"], ["#30314b", "#6b4b5b"]];
const LIGHT = [["#f3d4b3", "#f3c48f"], ["#f0d9c0", "#f7d98f"], ["#FAF7F2", "#f7e3b8"]];

function page({ title, description, pathname, body, ogImage = "/og.png", type = "website", lang = "en" }) {
  const full = title === NAME ? NAME : `${title} · ${NAME}`;
  return `<!doctype html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}${pathname}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE}${pathname}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,700;1,500&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/site.css">
<script src="https://tag.grainql.com/v4/crosswalkwisdom-31vywn.js" async></script>
</head>
<body>
<nav aria-label="Main">
  <a class="brand" href="/">Sahawat N.</a>
  <div><a href="/#about">About</a><a href="/#projects">Projects</a><a href="/poems">Poems</a><a href="/articles">Articles</a><a href="/#contact">Contact</a></div>
</nav>
${body}
<footer><i></i><p>Good morning. I’m glad you’re here.</p>
<p><a href="/poems">Poems</a> · <a href="/articles">Articles</a> · <a href="${LINKEDIN}" rel="noopener">LinkedIn</a></p>
<p>© 2026 ${NAME}</p></footer>
</body>
</html>
`;
}

const HERO_SVG = `<svg class="sky" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="1" y2="0.35"><stop offset="0" stop-color="#14171f"/><stop offset=".38" stop-color="#2b3046"/><stop offset=".6" stop-color="#6b4b5b"/><stop offset=".78" stop-color="#f3c48f"/><stop offset="1" stop-color="#f7e3b8"/></linearGradient>
<radialGradient id="sun" cx="1180" cy="520" r="260" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#fff3d1"/><stop offset=".35" stop-color="#f7d98f" stop-opacity=".8"/><stop offset="1" stop-color="#f7d98f" stop-opacity="0"/></radialGradient>
<linearGradient id="road" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a2d38"/><stop offset="1" stop-color="#15171d"/></linearGradient>
</defs>
<rect width="1440" height="760" fill="url(#sky)"/><circle cx="1180" cy="520" r="260" fill="url(#sun)"/>
<g fill="#FAF7F2" opacity=".7"><circle cx="120" cy="90" r="1.6"/><circle cx="260" cy="150" r="1.2"/><circle cx="380" cy="70" r="1.4"/><circle cx="520" cy="130" r="1"/><circle cx="70" cy="230" r="1.1"/><circle cx="610" cy="60" r="1.2"/></g>
<path d="M0 560 V470 h70 v-40 h60 v60 h50 v-110 h80 v120 h40 v-70 h90 v90 h60 v-50 h70 v60 h80 v-90 h60 v100 h90 v-40 h70 v50 h90 v-80 h70 v90 h80 v-60 h70 v70 h90 v-40 h100 v130 Z" fill="#1d2231" opacity=".85"/>
<path d="M0 560 V500 h110 v-30 h90 v50 h120 v-40 h80 v40 h140 v-20 h110 v30 h130 v-40 h100 v40 h160 v-30 h120 v30 h130 v-20 h150 v60 Z" fill="#171a24"/>
<rect y="560" width="1440" height="200" fill="url(#road)"/><rect y="556" width="1440" height="8" fill="#3a3d48"/>
<g fill="#D4A843"><path d="M150 760 L230 590 H290 L220 760Z"/><path d="M330 760 L390 590 H450 L400 760Z"/><path d="M510 760 L550 590 H610 L580 760Z"/><path d="M690 760 L710 590 H770 L760 760Z"/><path d="M870 760 L870 590 H930 L940 760Z" fill="#e6c36d"/><path d="M1050 760 L1030 590 H1090 L1120 760Z" fill="#f1ddb0" opacity=".9"/><path d="M1230 760 L1190 590 H1250 L1300 760Z" fill="#f6ead0" opacity=".85"/></g>
<g transform="translate(1300 360)"><rect x="-5" y="40" width="10" height="200" fill="#2a2d38"/><path d="M-34 -14 L-14 -34 H14 L34 -14 V14 L14 34 H-14 L-34 14Z" fill="#b8322a"/><path d="M-34 -14 L-14 -34 H14 L34 -14 V0 H-34Z" fill="#cf4a3f"/><text y="6" text-anchor="middle" font-family="Inter,sans-serif" font-weight="700" font-size="15" fill="#fff">STOP</text></g>
</svg>`;

const LIVE_LABEL = { "winter-talk": "See the talk", "ottawa-mental-health": "Read the report", "belong-in-ottawa": "Read the plan", "food-insecurity-ottawa": "Read the brief", "food-money-help": "See the handout" };
const projectCard = (p) => `<article class="project"><span>${esc(p.topic)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
<ul>${p.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<div class="links"><a class="btn" href="${esc(p.live)}">${LIVE_LABEL[p.slug] || "Try it"}</a>${p.fr ? `<a class="btn ghost" href="${esc(p.fr)}" lang="fr">En français</a>` : ""}${p.code ? `<a class="btn ghost" href="${esc(p.code)}" rel="noopener">${p.slug === "winter-talk" ? "Files on GitHub" : "Code on GitHub"}</a>` : ""}</div></article>`;

const poemFirstLines = (p) => p.stanzas[0].slice(0, 2).join(" ");
const articleCard = (a) => `<a class="card" href="/articles/${a.slug}"><span>${esc(a.topic)}</span><h3>${esc(a.title)}</h3><p>${esc(a.dek)}</p></a>`;
const poemRow = (p) => `<li><a href="/poems/${p.slug}"><b>${esc(p.title)}</b><span>${esc(poemFirstLines(p))}</span></a></li>`;

function home() {
  const body = `<header class="hero">${HERO_SVG}
<div class="wrap">
  <h1>${NAME}</h1>
  <p>Health promotion and community health in Ottawa. Trained in medicine in Thailand. I want to reach people earlier, before illness.</p>
  <div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">Connect on LinkedIn</a><a class="btn ghost" href="#about">Read my story</a></div>
</div></header>
<main>
<section id="about" class="band"><div class="wrap two">
  <div>
    <h2>From the hospital to the corner</h2>
    <p>I studied medicine in Thailand for six years and practised for two, including a lot of time in the emergency department on rotation. I saw what happens when help arrives late.</p>
    <p>When I came to Canada, I spent a year and a half as a crossing guard in Toronto, saying good morning to hundreds of people. That corner taught me how much a small, daily kindness can do for someone’s health.</p>
    <p>Now I’m in Ottawa, working toward a career in health promotion and community health: helping people stay well, not only treating them once they’re sick.</p>
  </div>
  <ol class="path" aria-label="My path">
    <li><b>Medical training</b><span>Six years of study and two of practice in Thailand</span></li>
    <li><b>Emergency department</b><span>Rotations that showed me the cost of late care</span></li>
    <li><b>Crossing guard</b><span>A year and a half on a Toronto corner</span></li>
    <li><b>Personal trainer and health coach</b><span>NASM Certified Personal Trainer and IIN Health Coach</span></li>
    <li><b>Health promotion</b><span>Health promotion bridge program, starting January 2027</span></li>
  </ol>
</div></section>
<section id="focus" class="band dark"><div class="wrap">
  <h2>What I bring</h2>
  <div class="grid">
    <div><h3>Clinical understanding</h3><p>Medical training means I understand illness, risk and how people move through the health system.</p></div>
    <div><h3>Community health</h3><p>Prevention, health education and meeting people where they already are.</p></div>
    <div><h3>Health informatics</h3><p>Using data and simple digital tools to make health work clearer and easier.</p></div>
    <div><h3>Movement and exercise</h3><p>NASM Certified Personal Trainer and IIN Health Coach. Exercise is one of the strongest tools for staying well.</p></div>
  </div>
</div></section>
<section id="projects" class="band"><div class="wrap">
  <h2>Projects</h2>
  <p>Small tools and resources I’ve made to help people stay well and find their way through the health system.</p>
  <div class="projects">${PROJECTS.map(projectCard).join("")}</div>
</div></section>
<section id="articles" class="band dawn-soft"><div class="wrap">
  <h2>Articles</h2>
  <p>Short, practical pieces on community health, movement and wellbeing.</p>
  <div class="cards">${ARTICLES.map(articleCard).join("")}</div>
</div></section>
<section id="learn-with-me" class="band"><div class="wrap two">
  <div>
    <h2>Learn anatomy with me</h2>
    <p>I trained and worked as a doctor. Now I’m learning massage, and I’m sharing what I learn every week, free. Join and I’ll send you the neck muscle cheat sheet right away: seven neck muscles on one page, with real 3D anatomy pictures.</p>
    <p><a href="/learn-with-me">More about learning with me</a> · <a href="/guides/neck-muscle-cheat-sheet.pdf">Or download the cheat sheet now (PDF)</a></p>
    <p><small>Anatomy study support, not treatment advice. You can unsubscribe any time.</small></p>
  </div>
  <div>
    <script type="text/javascript" class="encharge-form-embed-script" src="https://resources-app.encharge.io/embed-production.min.js"></script>
    <div class="encharge-form-embed" data-encharge-form-id="5fbb807a-8bee-4237-b9bd-228aff6484fd"></div>
  </div>
</div></section>
<section id="desk-reset" class="band dawn-soft"><div class="wrap two">
  <div>
    <h2>Free guide: The 3-Minute Desk Reset</h2>
    <p>Six simple moves you can do in your chair, in your work clothes, between emails. No mat, no sweat. It also has a few quick desk setup tips and a small card to keep by your screen.</p>
    <p>Leave your email and I’ll send it to you right away, plus one idea for moving and feeling better at work from time to time. You can unsubscribe any time.</p>
    <p><a href="/guides/the-3-minute-desk-reset.pdf">Or download the guide now (PDF)</a></p>
    <p><small>General movement information, not personal medical advice. Stop if anything hurts.</small></p>
  </div>
  <div>
    <script type="text/javascript" class="encharge-form-embed-script" src="https://resources-app.encharge.io/embed-production.min.js"></script>
    <div class="encharge-form-embed" data-encharge-form-id="78668027-b6ca-47a1-acde-694844bf5fd3"></div>
  </div>
</div></section>
<section id="free-guide" class="band"><div class="wrap two">
  <div>
    <h2>Free guide: Get more from your next massage</h2>
    <p>Four short pages on what to ask before you book, what to do during and after, a one-week movement tracker, and the sources behind every tip.</p>
    <p>I trained in medicine, and now I’m learning massage. Leave your email and I’ll send you the guide, plus one health idea in plain words from time to time. You can unsubscribe any time.</p>
    <p><a href="/guides/get-more-from-your-next-massage.pdf">Or download the guide now (PDF)</a></p>
    <p><small>General information, not personal medical advice.</small></p>
  </div>
  <div>
    <script type="text/javascript" class="encharge-form-embed-script" src="https://resources-app.encharge.io/embed-production.min.js"></script>
    <div class="encharge-form-embed" data-encharge-form-id="81f1c66b-aba7-4467-86d4-d3428c2fe60c"></div>
  </div>
</div></section>
<section id="poems" class="band dawn"><div class="wrap two">
  <div>
    <h2>Poems</h2>
    <blockquote>Here, my degree is a piece of paper.<br>Nobody asks to see it.<br>At the corner, no one asked<br>what I knew.<cite>From “What the Title Weighed”</cite></blockquote>
  </div>
  <div>
    <p>Short poems about leaving medicine, starting over and the people I met on the corner.</p>
    <ul class="list">${POEMS.map(poemRow).join("")}</ul>
  </div>
</div></section>
<section id="contact" class="band center"><div class="wrap">
  <h2>Let’s talk</h2>
  <p>If you work in public health, health promotion or community health in Ottawa, I’d love to hear about your work. I’m always glad to have a coffee.</p>
  <div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">Message me on LinkedIn</a></div>
</div></section>
</main>`;
  return page({
    title: NAME,
    description: "Health promotion and community health in Ottawa. Trained in medicine in Thailand. Articles on community health, movement and wellbeing, and poems about starting over.",
    pathname: "/",
    body,
  });
}

function poemsIndex() {
  const body = `<header class="top"><div class="wrap"><h1>Poems</h1><p>Short poems about leaving medicine, starting over and the people I met on the corner.</p></div></header>
<main class="band"><div class="wrap narrow"><ul class="list big">${POEMS.map(poemRow).join("")}</ul></div></main>`;
  return page({ title: "Poems", description: "Poems by Sahawat Nilwatcharamanee about leaving medicine, starting over and human connection.", pathname: "/poems", body });
}

function poemPage(p, i) {
  const n = p.stanzas.length;
  const sky = [...DARK.slice(0, n - p.light), ...LIGHT.slice(LIGHT.length - p.light)];
  const bands = p.stanzas.map((s, k) => {
    const [a, b] = sky[k];
    const light = k >= n - p.light;
    return `<section class="stanza${light ? " day" : ""}" style="background:linear-gradient(${a},${b})"><p>${s.map(esc).join("<br>")}</p></section>`;
  }).join("");
  const next = POEMS[(i + 1) % POEMS.length];
  const body = `<main class="poem">
<header class="stanza title" style="background:linear-gradient(#14171f,#1d222e)"><div><h1>${esc(p.title)}</h1><p class="by">${NAME}</p><p class="note">${esc(p.note)}</p></div></header>
${bands}
<section class="band center"><div class="wrap">
  <p>Next poem</p>
  <h2><a href="/poems/${next.slug}">${esc(next.title)}</a></h2>
  <div class="btns"><a class="btn ghost dark-ink" href="/poems">All poems</a><a class="btn" href="${LINKEDIN}" rel="noopener">Say hello on LinkedIn</a></div>
</div></section>
</main>`;
  return page({ title: p.title, description: `${p.title}, a poem by ${NAME}. ${p.note}`, pathname: `/poems/${p.slug}`, body, type: "article" });
}

function articlesIndex() {
  const body = `<header class="top"><div class="wrap"><h1>Articles</h1><p>Short, practical pieces on community health, movement and wellbeing.</p></div></header>
<main class="band"><div class="wrap"><div class="cards">${ARTICLES.map(articleCard).join("")}</div></div></main>`;
  return page({ title: "Articles", description: "Articles by Sahawat Nilwatcharamanee on community health, movement and exercise, and wellbeing.", pathname: "/articles", body });
}

function block([kind, v]) {
  if (kind === "h") return `<h2>${esc(v)}</h2>`;
  if (kind === "ul") return `<ul>${v.map((li) => `<li>${li}</li>`).join("")}</ul>`;
  return `<p>${v}</p>`;
}

function articlePage(a) {
  const others = ARTICLES.filter((x) => x.slug !== a.slug);
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">${esc(a.topic)}</span><h1>${esc(a.title)}</h1><p>${esc(a.dek)}</p><p class="meta">${NAME} · ${fmtDate(a.date)}</p></div></header>
<main class="band"><article class="wrap narrow prose">
${a.blocks.map(block).join("\n")}
<aside class="sources"><h2>Sources</h2><ul>${a.sources.map(([t, u]) => `<li><a href="${esc(u)}" rel="noopener">${esc(t)}</a></li>`).join("")}</ul>
<p>This article is general information, not personal medical advice.</p></aside>
</article></main>
<section class="band dark"><div class="wrap"><h2>More articles</h2><div class="cards">${others.map(articleCard).join("")}</div></div></section>`;
  return page({ title: a.title, description: a.dek, pathname: `/articles/${a.slug}`, body, type: "article" });
}

function winterTalk() {
  const t = WINTER_TALK;
  const p = PROJECTS.find((x) => x.slug === "winter-talk");
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">Project · Health education</span><h1>Staying active through an Ottawa winter</h1><p>A free 45-minute talk for beginners.</p><p class="meta">${NAME}</p></div></header>
<main class="band"><article class="wrap narrow prose">
<p>${esc(t.intro)}</p>
<h2>Who it’s for</h2>
<p>${esc(t.who)}</p>
<h2>How it runs</h2>
<ul>${t.schedule.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join("")}</ul>
<h2>Five ideas people take home</h2>
<ol>${t.ideas.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ol>
<p>The talk ends with each person choosing one small idea and making a plan for the week: “After lunch, I will walk outside for 10 minutes.”</p>
<aside class="sources"><h2>Files</h2><p>The one-page outline and the full slide-by-slide script with speaker notes are on <a href="${esc(p.code)}" rel="noopener">GitHub</a>.</p>
<p>${esc(t.safety)}</p></aside>
</article></main>
<section class="band dark"><div class="wrap"><h2>Want this talk for your group?</h2><p>I’d be glad to give it at a community centre, library, newcomer group or workplace in Ottawa.</p><div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">Message me on LinkedIn</a></div></div></section>`;
  return page({ title: "Staying active through an Ottawa winter", description: "A free 45-minute talk for beginners on simple, safe ways to keep moving through an Ottawa winter.", pathname: "/projects/winter-talk", body, type: "article" });
}

function dataReport() {
  const r = DATA_REPORT;
  const fig = ([src, alt]) => `<figure style="margin:28px 0"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" style="width:100%;height:auto;border-radius:8px;background:#fff"></figure>`;
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">Project · Public health data</span><h1>How are Ottawa adults feeling?</h1><p>A short report on adult mental health in Ottawa, 2015 to 2024.</p><p class="meta">${NAME}</p></div></header>
<main class="band"><article class="wrap narrow prose">
<h2>The question</h2>
<p>${esc(r.question)}</p>
<h2>The data</h2>
<p>${esc(r.data)}</p>
<h2>What the data shows</h2>
<ol>${r.findings.map(([a, b]) => `<li><b>${esc(a)}.</b> ${esc(b)}</li>`).join("")}</ol>
${r.charts.map(fig).join("\n")}
<h2>What it could mean for a program</h2>
<ul>${r.program.map(([a, b]) => `<li><b>${esc(a)}:</b> ${esc(b)}</li>`).join("")}</ul>
<h2>Limits</h2>
<ul>${r.limits.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<aside class="sources"><h2>Source</h2><p>Statistics Canada. <a href="${esc(r.source)}" rel="noopener">Table 13-10-0972-01, Health characteristics, two-year period estimates</a>. Released May 6, 2026. Used under the Statistics Canada Open Licence.</p>
<p>Analysis and charts made in Python. The code and data are available on request.</p></aside>
</article></main>
<section class="band dark"><div class="wrap"><h2>Working on community health in Ottawa?</h2><p>I’d be glad to talk about this report or help plan a program that responds to it.</p><div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">Message me on LinkedIn</a></div></div></section>`;
  return page({ title: "How are Ottawa adults feeling? A health data report", description: "Adult mental health in Ottawa from 2015 to 2024, from Statistics Canada survey data: who is most affected and what it could mean for health promotion.", pathname: "/projects/ottawa-mental-health", body, type: "article" });
}

// Long project pages (program plan, food brief). Their bodies are HTML made from the
// project documents and kept in scripts/project-pages/<name>.<lang>.html.
const fragment = (name) => readFileSync(path.join(root, "scripts/project-pages", name), "utf8");
const DOC_PAGES = [
  {
    slug: "belong-in-ottawa", file: "belong",
    en: { topic: "Project · Program planning and evaluation", title: "Belong in Ottawa", sub: "A program plan for young adults, with a logic model and an evaluation plan.", description: "A health promotion program plan for Ottawa adults aged 18 to 34: an 8-week group program on belonging, with objectives, a logic model, an evaluation plan and a budget." },
    fr: { topic: "Projet · Planification et évaluation de programme", title: "Bien ici, à Ottawa", sub: "Un plan de programme pour les jeunes adultes, avec modèle logique et plan d’évaluation.", description: "Un plan de programme de promotion de la santé pour les adultes de 18 à 34 ans à Ottawa : un programme de groupe de 8 semaines sur le sentiment d’appartenance, avec objectifs, modèle logique, plan d’évaluation et budget." },
  },
  {
    slug: "food-insecurity-ottawa", file: "food",
    en: { topic: "Project · Situational assessment and policy", title: "Food insecurity in Ottawa", sub: "A situational assessment and policy brief.", description: "About 1 in 5 Ottawa households were food insecure in 2025. Who is affected, why income is the root cause, and what health promotion can do." },
    fr: { topic: "Projet · Analyse de situation et politiques", title: "L’insécurité alimentaire à Ottawa", sub: "Analyse de situation et note d’orientation.", description: "Environ 1 ménage sur 5 à Ottawa vivait de l’insécurité alimentaire en 2025. Qui est touché, pourquoi le revenu est la cause profonde, et ce que la promotion de la santé peut faire." },
  },
];
const CTA = {
  en: `<section class="band dark"><div class="wrap"><h2>Working on community health in Ottawa?</h2><p>I’d be glad to talk about this work.</p><div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">Message me on LinkedIn</a></div></div></section>`,
  fr: `<section class="band dark"><div class="wrap"><h2>Vous travaillez en santé communautaire à Ottawa?</h2><p>Je serais heureux d’en parler avec vous.</p><div class="btns"><a class="btn" href="${LINKEDIN}" rel="noopener">M’écrire sur LinkedIn</a></div></div></section>`,
};
function docPage(d, lang) {
  const t = d[lang];
  const other = lang === "en" ? `<a class="lang" href="/projects/${d.slug}-fr" lang="fr">Lire en français</a>` : `<a class="lang" href="/projects/${d.slug}" lang="en">Read in English</a>`;
  const meta = lang === "en" ? `${NAME} · December 2026` : `${NAME} · décembre 2026`;
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">${esc(t.topic)}</span><h1>${esc(t.title)}</h1><p>${esc(t.sub)}</p><p class="meta">${meta}</p>${other}</div></header>
<main class="band"><article class="wrap narrow prose">
${fragment(`${d.file}.${lang}.html`)}
</article></main>
${CTA[lang]}`;
  return page({ title: t.title, description: t.description, pathname: lang === "en" ? `/projects/${d.slug}` : `/projects/${d.slug}-fr`, body, type: "article", lang });
}

function handoutPage() {
  const pdf = "/projects/food-money-help/Food_and_money_help_Ottawa_EN_FR.pdf";
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">Project · Plain-language health materials · Projet · Documents en langage clair</span><h1>Short on money for food?</h1><p lang="fr">Il vous manque de l’argent pour manger?</p><p class="meta">${NAME} · December 2026</p></div></header>
<main class="band"><article class="wrap narrow prose">
<p>A one-page handout for Ottawa residents, with one page in English and one in French. It covers three steps people can act on: where to get food this week, why filing taxes every year keeps benefit payments coming, and how to get free help with taxes.</p>
<div class="btns"><a class="btn" href="${pdf}">Download the handout (PDF, English and French)</a></div>
<h2>How I made it</h2>
<ul>
<li><b>Plain language:</b> short sentences and one action per line. The English text scores about grade 5.5 on the Flesch-Kincaid scale.</li>
<li><b>Low stigma:</b> the closing line says that asking for help is normal.</li>
<li><b>Written for French readers:</b> the French page uses the official French names of programs, such as the Allocation canadienne pour l’épicerie et les besoins essentiels and the Comptoirs d’impôts gratuits.</li>
<li><b>Checked and dated:</b> every service, phone number and income guide was checked on official websites on December 29, 2026: the Ottawa Food Bank, 211 Canada and the Canada Revenue Agency.</li>
<li><b>Linked to evidence:</b> it puts two recommendations from my <a href="/projects/food-insecurity-ottawa">food insecurity brief</a> into practice.</li>
</ul>
<h2 lang="fr">En français</h2>
<div lang="fr">
<p>Un feuillet d’une page pour les résidents d’Ottawa, avec une page en anglais et une page en français. Il présente trois étapes concrètes : où trouver de la nourriture cette semaine, pourquoi faire sa déclaration de revenus chaque année permet de continuer à recevoir des prestations, et comment obtenir de l’aide gratuite pour ses impôts.</p>
<p>Langage clair, une action par ligne, noms officiels des programmes en français, et toutes les coordonnées vérifiées sur des sites officiels le 29 décembre 2026. <a href="${pdf}">Télécharger le feuillet (PDF, français et anglais)</a>.</p>
</div>
<aside class="sources"><p>A health promotion work sample. Not an official publication of any organization. Services and phone numbers change, so check them before printing.</p></aside>
</article></main>
${CTA.en}`;
  return page({ title: "Short on money for food? A one-page handout", description: "A plain-language handout in English and French: where to get food in Ottawa this week, and how to get the benefits you may be owed by filing taxes for free.", pathname: "/projects/food-money-help", body, type: "article" });
}

function aiSprint() {
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">Small group · Ottawa</span><h1>Get 5 hours a week back with AI, without losing your voice.</h1><p class="meta">${NAME}</p></div></header>
<main class="band"><div class="wrap two">
  <div class="prose">
    <p>A small group for Ottawa trainers, massage therapists, Pilates studios and clinics. In 14 days, you’ll hand three of your most draining tasks to AI: client emails, social posts and booking replies. The first group starts in late January, with 6 seats at a founding price.</p>
  </div>
  <div>
    <script type="text/javascript" class="encharge-form-embed-script" src="https://resources-app.encharge.io/embed-production.min.js"></script>
    <div class="encharge-form-embed" data-encharge-form-id="fbf868de-c477-4dc2-bc2f-9f91ff437174"></div>
    <p><small>I’ll email you about the AI Sprint and send short AI tips for wellness businesses. You can unsubscribe anytime.</small></p>
  </div>
</div></main>`;
  return page({ title: "AI Sprint for Ottawa wellness pros", description: "A small group for Ottawa trainers, massage therapists, Pilates studios and clinics: hand three draining tasks to AI in 14 days, without losing your voice.", pathname: "/ai-sprint", body });
}

function learnWithMe() {
  const body = `<header class="top"><div class="wrap narrow"><span class="topic">Free · For massage students</span><h1>Learn anatomy with me while I learn massage.</h1><p class="meta">${NAME}</p></div></header>
<main class="band"><div class="wrap two">
  <div class="prose">
    <p>I trained and worked as a doctor. Now I’m learning massage, and I’m sharing what I learn every week, free.</p>
    <p>Anatomy can be the most overwhelming part of learning massage. Too many muscles, textbooks that don’t match what you feel under your hands, and it all slips away a week later.</p>
    <p>Each week I’ll send you one muscle explained simply, with real 3D anatomy pictures, plus one study tip and an honest note about how learning massage is going for me.</p>
    <h2>When you join, you get</h2>
    <ul>
      <li><b>The neck muscle cheat sheet:</b> seven neck muscles on one page, where they attach, what they do, where their pain can spread and how to find them.</li>
      <li><b>One short email a week</b> with one muscle and one study tip.</li>
      <li><b>First word</b> if I build a small anatomy course for massage students.</li>
    </ul>
    <p><a href="/guides/neck-muscle-cheat-sheet.pdf">Or download the cheat sheet now (PDF)</a></p>
    <p><small>This is study support. It doesn’t replace your school’s training or your instructors, and it isn’t treatment advice. You can unsubscribe any time. Anatomy pictures are renders of a real 3D anatomy model, credited on the sheet.</small></p>
  </div>
  <div>
    <script type="text/javascript" class="encharge-form-embed-script" src="https://resources-app.encharge.io/embed-production.min.js"></script>
    <div class="encharge-form-embed" data-encharge-form-id="5fbb807a-8bee-4237-b9bd-228aff6484fd"></div>
  </div>
</div></main>`;
  return page({ title: "Learn anatomy with me", description: "Free weekly anatomy notes for massage students from a former physician who is learning massage, plus a free neck muscle cheat sheet.", pathname: "/learn-with-me", body });
}

function notFound() {
  const body = `<header class="top"><div class="wrap"><h1>This page has moved</h1><p>The page you were looking for isn’t here any more.</p><div class="btns"><a class="btn" href="/">Go to the home page</a></div></div></header>`;
  return page({ title: "Page not found", description: "Page not found.", pathname: "/404", body });
}

function sitemap() {
  const urls = ["/", "/projects/newcomer-care-finder", "/projects/winter-talk", "/projects/gym-rapport", "/projects/ottawa-mental-health", "/projects/belong-in-ottawa", "/projects/belong-in-ottawa-fr", "/projects/food-insecurity-ottawa", "/projects/food-insecurity-ottawa-fr", "/projects/food-money-help", "/ai-sprint", "/learn-with-me", "/poems", "/articles", ...POEMS.map((p) => `/poems/${p.slug}`), ...ARTICLES.map((a) => `/articles/${a.slug}`), "/glute", "/glute/program"];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${SITE}${u}</loc></url>`).join("\n")}
</urlset>
`;
}

const out = (rel, html) => {
  const file = path.join(root, rel);
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, html);
};
out("index.html", home());
out("public/poems/index.html", poemsIndex());
POEMS.forEach((p, i) => out(`public/poems/${p.slug}.html`, poemPage(p, i)));
out("public/articles/index.html", articlesIndex());
ARTICLES.forEach((a) => out(`public/articles/${a.slug}.html`, articlePage(a)));
out("public/projects/winter-talk.html", winterTalk());
out("public/projects/ottawa-mental-health.html", dataReport());
DOC_PAGES.forEach((d) => {
  out(`public/projects/${d.slug}.html`, docPage(d, "en"));
  out(`public/projects/${d.slug}-fr.html`, docPage(d, "fr"));
});
out("public/projects/food-money-help.html", handoutPage());
out("public/ai-sprint.html", aiSprint());
out("public/learn-with-me.html", learnWithMe());
out("public/404.html", notFound());
out("public/sitemap.xml", sitemap());
console.log(`Built site: home, ${POEMS.length} poems, ${ARTICLES.length} articles.`);
