// Generates the static HTML that sits behind the JavaScript app: one small page per route,
// with its own title, description, canonical and share tags and real text, so link previews,
// crawlers and no-JS visitors get something meaningful. The app replaces the text on load.
//
//   node scripts/build-static.mjs           write the pages (commit the result)
//   node scripts/build-static.mjs --check   exit 1 if the committed pages are out of date
//
// Source of truth: site/data.js (copy) and site/index.html (shell, between the marker comments).
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const site = join(dirname(fileURLToPath(import.meta.url)), '..', 'site');
const D = createRequire(import.meta.url)(join(site, 'data.js'));
const check = process.argv.includes('--check');
const LINKEDIN = 'https://www.linkedin.com/in/maria-keleki/';

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const has = (a) => Array.isArray(a) && a.length > 0;
const paras = (list, cls) => list.map((t) => `<p class="${cls}">${D.rich(t)}</p>`).join('');

function metaBlock(m) {
  const og = m.ogDescription || m.description;
  return [
    '<!--meta:start-->',
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}">`,
    `<link rel="canonical" href="${m.url}">`,
    '<meta property="og:site_name" content="Maria Keleki">',
    `<meta property="og:title" content="${esc(m.title)}">`,
    `<meta property="og:description" content="${esc(og)}">`,
    `<meta property="og:type" content="${m.type}">`,
    `<meta property="og:url" content="${m.url}">`,
    `<meta property="og:image" content="${m.image}">`,
    `<meta property="og:image:width" content="${m.size[0]}">`,
    `<meta property="og:image:height" content="${m.size[1]}">`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${esc(m.title)}">`,
    `<meta name="twitter:description" content="${esc(og)}">`,
    `<meta name="twitter:image" content="${m.image}">`,
    `<meta name="twitter:image:alt" content="${esc(m.imageAlt)}">`,
    '<!--meta:end-->'
  ].join('\n');
}

const projectList = () => '<ul class="static-list">' + D.PROJECTS.map((p) =>
  `<li><a href="/work/${p.slug}"><b>${esc(p.name)}</b></a><span>${esc(p.headline)}</span></li>`).join('') + '</ul>';

function section(id, title, body) {
  return `<section class="sec" aria-labelledby="s-${id}"><h2 id="s-${id}">${esc(title)}</h2><div class="sec-body">${body}</div></section>`;
}

function article(p) {
  const i = D.PROJECTS.indexOf(p);
  const next = D.PROJECTS[(i + 1) % D.PROJECTS.length];
  const meta = [['year', p.year], ['timeframe', p.tl], ['role', p.role], ['company size', p.companySize]]
    .filter((m) => m[1]).map((m) => `<div><span class="label">${m[0]}</span><span>${esc(m[1])}</span></div>`).join('');
  const stats = has(p.stats) ? '<ul class="stats" aria-label="Key numbers">' + p.stats.map((s) =>
    `<li class="stat${s[2] ? ' stat-ctx' : ''}"><b>${esc(s[0])}</b><span>${esc(s[1])}</span>${s[2] ? `<small>${esc(s[2])}</small>` : ''}</li>`).join('') + '</ul>' + (p.statsNote ? `<p class="stats-note">${esc(p.statsNote)}</p>` : '') : '';
  const text = (p.approach || []).filter((t) => typeof t === 'string');
  const steps = (p.approach || []).filter((t) => typeof t !== 'string');
  const approach = (has(p.approach) || has(p.states)) ? section('approach', 'Approach',
    paras(text, 't-body') +
    (steps.length ? '<ol class="steps">' + steps.map((s) => `<li><b>${esc(s[0])}</b><span>${D.rich(s[1])}</span></li>`).join('') + '</ol>' : '') +
    (has(p.states) ? '<ol class="states" aria-label="Stay states">' + p.states.map((s) => `<li>${esc(s)}</li>`).join('') + '</ol>' : '')) : '';
  const ctx = has(p.context) ? `<div class="ctx"><p class="label">${esc(p.contextLabel || 'company context')}</p>${paras(p.context, 't-soft')}</div>` : '';
  const results = has(p.results) ? section('results', p.resultsTitle || 'Results & impact', D.richList(p.results, 't-lead') + ctx)
    : (has(p.context) ? section('context', 'Company context', paras(p.context, 't-soft')) : '');
  const solution = has(p.solution) ? section('solution', 'Solution', paras(p.solution, 't-body') +
    (has(p.shots) ? p.shots.map((s) => `<figure><div class="frame"><img src="${s[0].startsWith('/') ? s[0] : '/assets/' + s[0]}" alt="${esc(s[1])}" loading="lazy"></div><figcaption>${esc(s[1])}</figcaption></figure>`).join('') : '')) : '';
  const d = D.SIZES[p.img];
  return '<a class="back" href="/projects">← projects</a>' +
    `<header class="d-head"><p class="label eyebrow-up">${esc(p.type)} — ${esc(p.name)} · ${esc(p.year)}</p><h1>${esc(p.headline)}</h1><p>${esc(p.summary)}</p>${stats}</header>` +
    `<div class="meta">${meta}</div>` +
    `<div class="frame"><img src="${p.img.startsWith('/') ? p.img : '/assets/' + p.img}" alt="${esc(p.name)} screens" width="${d[0]}" height="${d[1]}"></div>` +
    (has(p.problem) ? section('problem', 'Problem', paras(p.problem, 't-body')) : '') +
    (has(p.roleText) ? section('role', 'Role & team', paras(p.roleText, 't-body')) : '') +
    approach +
    (has(p.challenge) ? section('challenge', 'Challenge', paras(p.challenge, 't-body')) : '') +
    solution +
    (has(p.decisions) ? section('decisions', 'Key decisions', p.decisions.map((d) => `<div class="decision"><h3>${esc(d[0])}</h3>${paras(d[1], 't-body')}</div>`).join('')) : '') +
    (has(p.workflow) && !has(p.workflowImages) ? section('workflow', p.workflowTitle || 'Workflow highlights', paras(p.workflow, 't-body')) : has(p.workflow) ? `<section class="sec-solution${has(p.workflowImages) ? '' : ' solo'}" aria-labelledby="s-workflow"><div class="sol-text"><h2 id="s-workflow">${esc(p.workflowTitle || 'Workflow highlights')}</h2>${paras(p.workflow, 't-body')}</div>${has(p.workflowImages) ? `<div class="sol-shots">${p.workflowImages.map((w) => `<figure><div class="frame"><img src="${w[0].startsWith('/') ? w[0] : '/assets/' + w[0]}" alt="${esc(w[2] || w[1])}" loading="lazy"></div><figcaption>${esc(w[1])}</figcaption></figure>`).join('')}</div>` : ''}</section>` : '') +
    results +
    (has(p.nextSteps) ? section('next-steps', p.nextStepsTitle || 'Next steps', paras(p.nextSteps, 't-body')) : '') +
    `<section class="next"><p class="label">next project</p><p class="t-lead"><a href="/work/${next.slug}">${esc(next.name)}</a>: ${esc(next.headline)}</p></section>`;
}

const mains = {
  home: () => `<section class="static"><h1>${esc(D.PAGES.home.ogDescription)}</h1><p class="t-lead">${esc(D.PAGES.home.description)}</p></section>` +
    `<section class="static"><h2>Case studies</h2>${projectList()}</section>`,
  projects: () => `<section class="static"><h1>projects</h1><p class="t-lead">${esc(D.PAGES.projects.description)}</p>${projectList()}</section>`,
  about: () => `<section class="static"><h1>about</h1><p class="t-lead">I design products, think in systems, and do my best work at the intersection of product thinking and design craft.</p>` +
    `<p class="t-body">${esc(D.PAGES.about.description)}</p><p class="t-body"><a href="/projects">See the projects</a> or find me on <a href="${LINKEDIN}">LinkedIn</a>.</p></section>`,
  contact: () => `<section class="static"><h1>say hello</h1><p class="t-lead">I’m always curious to hear new ideas. The contact form needs JavaScript, so until it loads you can reach me on <a href="${LINKEDIN}">LinkedIn</a>.</p></section>`
};

const noscript = '<!--noscript:start-->\n<noscript><div class="wrap noscript"><p>JavaScript is off, so the animations and the contact form are unavailable. Every project is still readable:</p>' +
  '<ul>' + D.PROJECTS.map((p) => `<li><a href="/work/${p.slug}">${esc(p.name)}</a></li>`).join('') + '</ul>' +
  `<p>To get in touch, find Maria on <a href="${LINKEDIN}">LinkedIn</a>.</p></div></noscript>\n<!--noscript:end-->`;

const swap = (html, name, body) => html.replace(new RegExp(`<!--${name}:start-->[\\s\\S]*?<!--${name}:end-->`), () => body);
const shell = readFileSync(join(site, 'index.html'), 'utf8').replace(/\r\n/g, '\n');
if (!shell.includes('<!--meta:start-->')) throw new Error('site/index.html is missing its marker comments');

function page(route, project, main) {
  let html = swap(shell, 'meta', metaBlock(D.pageMeta(route, project)));
  html = swap(html, 'main', `<!--main:start-->${main}<!--main:end-->`);
  return swap(html, 'noscript', noscript);
}

const out = [['index.html', page('home', null, mains.home())]];
['projects', 'about', 'contact'].forEach((r) => out.push([join(r, 'index.html'), page(r, null, mains[r]())]));
D.PROJECTS.forEach((p) => out.push([join('work', p.slug, 'index.html'), page('detail', p, article(p))]));

const urls = [D.PAGES.home, D.PAGES.projects, D.PAGES.about, D.PAGES.contact].map((pg) => D.SITE.url + pg.path)
  .concat(D.PROJECTS.map((p) => `${D.SITE.url}/work/${p.slug}`));
out.push(['sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => `  <url><loc>${u}</loc></url>`).join('\n') + '\n</urlset>\n']);

let stale = 0;
for (const [rel, html] of out) {
  const file = join(site, rel);
  const current = existsSync(file) ? readFileSync(file, 'utf8').replace(/\r\n/g, '\n') : null;
  if (current === html) continue;
  stale++;
  if (check) { console.error('out of date: site/' + rel.replace(/\\/g, '/')); continue; }
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  console.log('wrote site/' + rel.replace(/\\/g, '/'));
}
if (check && stale) { console.error('Run: node scripts/build-static.mjs'); process.exit(1); }
if (!stale) console.log('static pages up to date');
