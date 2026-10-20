(function () {
  'use strict';

  var PROJECTS = PORTFOLIO.PROJECTS;
  var SIZES = PORTFOLIO.SIZES;

  var CLIENTS = [
    ['Dion', 1, 114, 48, 'https://dionapp.com', 42], ['Prosperty', 6, 225, 46, 'https://theprosperty.com', 30],
    ['Billys', 2, 91, 44, 'https://billys.gr', 40], ['Skroutz', 4, 158, 52, 'https://www.skroutz.gr', 38],
    ['Workable', 3, 246, 46, 'https://www.workable.com', 0], ['Mooving Doors', 5, 331, 27, 'https://movingdoors.com', 0]
  ];

  var EXPERIENCE = [
    { years: '2024 — 2026', co: 'Dion', role: 'Product & Founding Designer', lines: ['Joined Dion as a founding designer, driving both product strategy and design execution to shape the app’s growth and evolution.', 'Led the ideation and design of new features, aligning user insights with business goals to shape the roadmap.', 'Owned and refined the product backlog, prioritizing features and translating business needs and member feedback into actionable design and development tasks.', 'Mentored two junior designers, supporting their growth and reviewing their work.', 'Analyzed UXCam session recordings, uncovering friction points and validating user flows to inform product decisions.'] },
    { years: '2022 — 2024', co: 'Billys', role: 'Founding Product Designer', lines: ['Joined as founding designer, partnering with the product owner to revamp the entire platform from MVP to production-ready.', 'Led user interviews and continuous feedback sessions, ensuring product direction was grounded in real customer needs.', 'Designed and facilitated remote usability tests as part of the full platform revamp, uncovering friction points and validating new features before release.', 'Used Hotjar session recordings and heatmaps to identify usability issues and back design decisions with behavioral data.', 'Contributed actively to product strategy, shaping the roadmap and prioritizing features based on user insights and business goals.'] },
    { years: '2022', co: 'Workable', role: 'Product Designer', lines: ['Dedicated designer for Workable\'s native mobile apps on iOS and Android.', 'Led the design of a major new feature, job post creation on mobile (previously web-only), expanding functionality and improving recruiter workflows.', 'Ran unmoderated usability tests via UserTesting.com, collecting offline user insights that guided iterations and validated the job post creation flow.'] },
    { years: '2020 — 2021', co: 'Skroutz', role: 'Product Designer', lines: ['Designed the manual product upload flow (in addition to XML imports), empowering small shops to join the platform more easily.', 'Participated in moderated usability tests and user interviews, uncovering barriers for smaller shops and informing design iterations.'] },
    { years: '2018 — 2019', co: 'Perfect Square Games', role: 'Co-Founder & Designer', lines: ['Co-founded a small indie game studio and designed the entire UI/UX of a 2D mobile platform puzzle game.', 'Created all game assets, illustrations, and visual elements, ensuring a cohesive look and feel.', 'Built intuitive user flows and in-game interfaces, improving playability and overall user experience.', 'Balanced creative design with technical constraints, collaborating closely with a team of 3 developers to bring the game to life.'] }
  ];

  var STACK = [['Claude', 'everything'], ['Figma', 'product design'], ['Notion', 'productivity'], ['Slack', 'communication'], ['Discord', 'communication'], ['ChatGPT', 'ux writing'], ['Mixpanel', 'data'], ['Hotjar', 'data'], ['UXCam', 'user recordings'], ['Steam', 'fun'], ['Spotify', 'music']];

  var app = document.getElementById('app');
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-btn');
  var A = '/assets/';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function paras(list, cls) { return list.map(function (t) { return '<p class="' + cls + '">' + PORTFOLIO.rich(t) + '</p>'; }).join(''); }

  function badges(p) { return '<span class="chip chip-role">' + esc(p.role) + '</span>'; }
  function kicker(p) { return '<p class="label eyebrow-up">' + esc(p.type) + ' — ' + esc(p.name) + ' · ' + esc(p.year) + '</p>'; }
  var cta = '<span class="card-cta"><span class="u">View project</span><span class="arrow" aria-hidden="true">→</span></span>';

  // the Dion card shows the same two-phone demo as its project page, playing only while hovered
  function cardMedia(p) {
    return p.slug === 'dion' ? DionDemo.html() : p.heroComp ? DionDemo.shot(p.heroComp) : '<img src="' + (p.img.charAt(0) === '/' ? '' : A) + p.img + '" alt="' + esc(p.name) + ' screens"' + dim(p.img) + ' loading="lazy" decoding="async">';
  }
  function cardWide(p) {
    return '<a class="card" href="/work/' + p.slug + '"><div class="card-body">' + kicker(p) +
      '<h3 class="card-title" style="margin:0">' + esc(p.headline) + '</h3><p class="card-blurb">' + esc(p.summary) + '</p>' +
      '<div class="chips">' + badges(p) + '</div>' + cta + '</div>' +
      '<div class="card-media">' + cardMedia(p) + '</div></a>';
  }
  function cardSmall(p) {
    return '<a class="card card-sm" href="/work/' + p.slug + '"><div class="card-media">' + cardMedia(p) + '</div>' +
      '<div class="card-body">' + kicker(p) + '<h3 class="card-title" style="margin:0">' + esc(p.headline) + '</h3>' + cta + '</div></a>';
  }

  function dim(f) { var d = SIZES[f]; return d ? ' width="' + d[0] + '" height="' + d[1] + '"' : ''; }

  function zoomImg(src, alt, lazy) {
    var u = src.charAt(0) === '/' ? src : A + src;
    return '<button class="zoom" type="button" data-src="' + esc(u) + '" data-alt="' + esc(alt) + '" aria-label="View ' + esc(alt) + ' full screen"><img src="' + esc(u) + '" alt="' + esc(alt) + '"' + dim(src) + ' decoding="async"' + (lazy ? ' loading="lazy"' : ' fetchpriority="high"') + '></button>';
  }

  var ctaBlock = function (noRule) {
    return '<section class="cta' + (noRule ? ' no-rule' : '') + '"><p class="label">say hello</p><h2>Always happy to connect, exchange ideas, or just talk design.</h2><a class="btn btn-ghost btn-sm" href="/contact">contact me</a></section>';
  };

  // case study building blocks: each one returns '' when it has nothing to show
  function has(list) { return !!(list && list.length); }
  function section(id, title, body) {
    return '<section class="sec" aria-labelledby="s-' + id + '"><h2 id="s-' + id + '">' + esc(title) + '</h2><div class="sec-body">' + body + '</div></section>';
  }
  // approach items: plain strings are paragraphs, [title, text] pairs are numbered steps
  function stepsHtml(items) {
    var text = items.filter(function (t) { return typeof t === 'string'; });
    var steps = items.filter(function (t) { return typeof t !== 'string'; });
    return paras(text, 't-body') + (steps.length ? '<ol class="steps">' + steps.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + PORTFOLIO.rich(s[1]) + '</span></li>'; }).join('') + '</ol>' : '');
  }
  function statesHtml(states) {
    return has(states) ? '<ol class="states" aria-label="Stay states">' + states.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '';
  }
  // the solution text sits beside its mockups, sticky on wide screens
  function solutionHtml(p) {
    if (!has(p.solution)) return '';
    var shots = has(p.shots) ? '<div class="sol-shots">' + p.shots.map(function (s) {
      if (s[2] && s[2].indexOf('composition') === 0) return '<figure><div class="frame"><button class="zoom" type="button" data-comp="' + s[2].split(':')[1] + '" aria-label="View ' + esc(s[1]) + ' full screen">' + DionDemo.shot(s[2].split(':')[1]) + '</button></div><figcaption>' + esc(s[1]) + '</figcaption></figure>';
      return '<figure><div class="frame">' + zoomImg(s[0], s[1], true) + '</div><figcaption>' + esc(s[1]) + '</figcaption></figure>';
    }).join('') + '</div>' : '';
    return '<section class="sec-solution' + (shots ? '' : ' solo') + '" aria-labelledby="s-solution"><div class="sol-text"><h2 id="s-solution">Solution</h2>' + paras(p.solution, 't-body') + '</div>' + shots + '</section>';
  }
  // how the work got built: same layout as the solution, notes beside an annotated image
  function workflowHtml(p) {
    if (!has(p.workflow)) return '';
    // no images: lay it out like the challenge section (heading left, text right)
    if (!has(p.workflowImages)) return section('workflow', p.workflowTitle || 'Workflow highlights', paras(p.workflow, 't-body'));
    var img = has(p.workflowImages) ? '<div class="sol-shots">' + p.workflowImages.map(function (w) { return '<figure><div class="frame' + (w[3] === 'zoom' ? ' frame-zoom' : '') + '">' + zoomImg(w[0], w[2] || w[1], true) + '</div><figcaption>' + esc(w[1]) + '</figcaption></figure>'; }).join('') + '</div>' : '';
    return '<section class="sec-solution' + (img ? '' : ' solo') + '" aria-labelledby="s-workflow"><div class="sol-text"><h2 id="s-workflow">' + esc(p.workflowTitle || 'Workflow highlights') + '</h2>' + paras(p.workflow, 't-body') + '</div>' + img + '</section>';
  }  // design results first; company figures sit in a separate, labelled context block
  function resultsHtml(p) {
    var ctx = has(p.context) ? '<div class="ctx"><p class="label">' + esc(p.contextLabel || 'company context') + '</p>' + paras(p.context, 't-soft') + '</div>' : '';
    if (has(p.results)) return section('results', p.resultsTitle || 'Results & impact', PORTFOLIO.richList(p.results, 't-lead') + ctx);
    return ctx ? section('context', 'Company context', paras(p.context, 't-soft')) : '';
  }

  var views = {
    home: function () {
      return '<section class="hero"><div class="chips"><span class="chip">mobile apps</span><span class="chip">SaaS products</span><span class="chip">user research</span><span class="chip">user testing</span><span class="chip">data-informed designs</span></div>' +
        '<h1>Product design with the structure of <em>architecture</em> and the instincts of a <em>gamer</em>.</h1>' +
        '<div class="btn-row"><a class="btn btn-primary" href="/projects">projects</a><a class="btn btn-ghost" href="/contact">contact me</a></div></section>' +
        '<div class="stack">' + cardWide(PROJECTS[0]) + '</div>' +
        '<div class="grid-2">' + PROJECTS.slice(1, 3).map(cardSmall).join('') + '</div>' +
        '<div class="center"><a class="btn btn-ghost btn-sm" href="/projects">all projects</a></div>' +
        '<hr class="rule"><section class="split"><div><p class="label">about</p>' +
        '<h2>With a background in architecture and a passion for video games, I bring a balance of structure, aesthetics, and a collaborative, playful approach to my work.</h2>' +
        '<a class="btn btn-ghost btn-sm" href="/about">about me</a></div>' +
        '<div class="frame frame-about">' + zoomImg('about.png', 'Maria Keleki', true) + '</div></section>' + ctaBlock(false);
    },
    projects: function () {
      var clients = CLIENTS.map(function (c) {
        var wide = c[0] === 'Workable' || c[0] === 'Mooving Doors';
        var w = c[0] === 'Mooving Doors' ? 205 : c[0] === 'Workable' ? 170 : Math.round((c[2] / c[3]) * c[5]);
        return '<a class="client' + (wide ? ' wide' : '') + (wide ? ' is-wide' : '') + '" href="' + c[4] + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(c[0]) + '"><img src="' + A + 'logos/client-' + c[1] + '.svg" alt="" width="' + w + '"></a>';
      }).join('');
      return '<section class="page-head"><h1>projects</h1><p>Blending architecture, video games, and 8 years of product design experience.</p></section>' +
        '<div class="stack">' + PROJECTS.map(cardWide).join('') + '</div>' +
        '<p class="label" style="margin-top:clamp(64px,9vw,120px)">clients</p><div class="clients">' + clients + '</div>' +
        '<div style="height:clamp(64px,9vw,120px)"></div>' + ctaBlock(true);
    },
    detail: function (p) {
      var i = PROJECTS.indexOf(p);
      var next = PROJECTS[(i + 1) % PROJECTS.length];
      var meta = [['year', p.year], ['timeframe', p.tl], ['role', p.role], ['company size', p.companySize]].filter(function (m) { return m[1]; }).map(function (m) { return '<div><span class="label">' + m[0] + '</span><span>' + esc(m[1]) + '</span></div>'; }).join('');
      var stats = has(p.stats) ? '<ul class="stats" aria-label="Key numbers">' + p.stats.map(function (s) {
        return '<li class="stat' + (s[2] ? ' stat-ctx' : '') + '"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span>' + (s[2] ? '<small>' + esc(s[2]) + '</small>' : '') + '</li>';
      }).join('') + '</ul>' + (p.statsNote ? '<p class="stats-note">' + esc(p.statsNote) + '</p>' : '') : '';
      var also = PROJECTS.filter(function (o) { return o !== p; }).map(function (o) { return '<a href="/work/' + o.slug + '"><b>' + esc(o.name) + '</b><span>' + esc(o.cat) + '</span></a>'; }).join('');
      var role = has(p.roleText) ? section('role', 'Role & team', paras(p.roleText, 't-body')) : '';
      var approach = has(p.approach) || has(p.states) ? section('approach', 'Approach', stepsHtml(p.approach || []) + statesHtml(p.states)) : '';
      var decisions = has(p.decisions) ? section('decisions', 'Key decisions', p.decisions.map(function (d) { return '<div class="decision"><h3>' + esc(d[0]) + '</h3>' + paras(d[1], 't-body') + '</div>'; }).join('')) : '';
      var results = resultsHtml(p);
      return '<a class="back" href="/projects">← projects</a>' +
        '<header class="d-head">' + kicker(p) + '<h1>' + esc(p.headline) + '</h1><p>' + esc(p.summary) + '</p>' + stats + '</header>' +
        '<div class="meta">' + meta + '</div>' +
        '<div class="frame">' + (p.slug === 'dion' ? '<button class="zoom" type="button" data-demo aria-label="View the Dion demo full screen">' + DionDemo.html() + '</button>' : p.heroComp ? '<button class="zoom" type="button" data-comp="' + p.heroComp + '" aria-label="View the ' + esc(p.name) + ' walkthrough full screen">' + DionDemo.shot(p.heroComp) + '</button>' : zoomImg(p.img, p.name + ' screens', false)) + '</div>' +
        (p.slug === 'dion' ? '<p class="frame-note">Both videos were created by me in Figma, using its AI agent for motion design.</p>' : '') +
        (has(p.problem) ? section('problem', 'Problem', paras(p.problem, 't-body')) : '') +
        role + approach +
        (has(p.challenge) ? section('challenge', 'Challenge', paras(p.challenge, 't-body')) : '') +
        solutionHtml(p) + decisions + workflowHtml(p) + results +
        (has(p.nextSteps) ? section('next-steps', p.nextStepsTitle || 'Next steps', paras(p.nextSteps, 't-body')) : '') +
        '<section class="next"><p class="label">next project</p><div class="stack">' + cardWide(next) + '</div></section>' +
        '<section class="also"><p class="label">see also</p><div class="also-grid">' + also + '</div></section>';
    },
    about: function () {
      var exp = EXPERIENCE.map(function (e) {
        return '<div class="exp-row"><div><div class="exp-co">' + esc(e.co) + '</div><div class="exp-role">' + esc(e.role) + '</div><span class="exp-years">' + esc(e.years) + '</span></div><div class="exp-lines">' + e.lines.map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('') + '</div></div>';
      }).join('');
      var stack = STACK.map(function (s) { return '<li><img src="' + A + 'logos/' + s[0].toLowerCase() + '.png" alt="" width="24" height="24"><span>' + esc(s[0]) + ' <small>· ' + esc(s[1]) + '</small></span></li>'; }).join('');
      return '<section class="page-head"><h1>about</h1><p>I design products, think in systems, and do my best work at the intersection of product thinking and design craft.</p></section>' +
        '<div class="facts"><div><span class="label">experience</span><span>8 years</span></div><div><span class="label">location</span><span>Athens (ATH)</span></div><div><span class="label">role</span><span>Product Designer</span></div></div>' +
        '<div class="about-grid"><div class="copy">' +
        '<p>I love working across the full product lifecycle, from figuring out the right problem to shipping the solution. I care about the ‘why’ behind design decisions, and I’m most useful in environments where design and product strategy overlap.</p>' +
        '<p>I’ve worked on a wide range of products: a social app, a proptech platform, building management software, hiring tools, a marketplace and a mobile game. Each one taught me something different, and that breadth helps me spot patterns quickly and adapt to new domains.</p>' +
        '<p>Two traits shape how I work. I’m curious, so I ask questions until the problem makes sense. I also overthink, which means I’ve usually run through the edge cases and “what if” scenarios before anything reaches production.</p>' +
        '<p>When I’m not working, you’ll find me playing video games, making candles, working out or dancing Lindy Hop.</p></div>' +
        '<div class="frame about-photo">' + zoomImg('about-page.png', 'Maria Keleki', true) + '</div></div>' +
        '<p class="label" style="margin-bottom:8px">work experience</p><div class="exp">' + exp + '</div>' +
        '<p class="label" style="margin:clamp(56px,8vw,96px) 0 20px">stack</p><ul class="tools">' + stack + '</ul>' + ctaBlock(false);
    },
    contact: function () {
      return '<section class="contact"><div class="contact-copy"><div><h1>say hello</h1><p class="contact-lede">I’m always curious to hear new ideas. Feel free to drop me a line or connect with me on LinkedIn.</p></div>' +
        '<div class="find"><span class="label">find me on</span><a href="https://www.linkedin.com/in/maria-keleki/" target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></div></div>' +
        '<div class="panel" id="panel">' + formHtml() + '</div></section>';
    }
  };

  function formHtml() {
    return '<form name="contact" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" id="contact-form" novalidate>' +
      '<input type="hidden" name="form-name" value="contact">' +
      '<p class="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>' +
      '<div class="field"><label for="f-name">Name</label><input id="f-name" name="name" type="text" required autocomplete="name" placeholder="Your name"></div>' +
      '<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" inputmode="email" required autocomplete="email" autocapitalize="off" spellcheck="false" maxlength="254" placeholder="you@example.com" aria-describedby="email-err"><p class="err" id="email-err" role="alert" hidden>Enter a valid email address, like you@example.com.</p></div>' +
      '<div class="field"><label for="f-msg">Message</label><textarea id="f-msg" name="message" required rows="6" placeholder="What would you like to talk about?"></textarea></div>' +
      '<p class="err" id="form-err" role="alert" hidden>Your message did not send. Try again, or reach out on LinkedIn.</p>' +
      '<div><button class="btn btn-primary" type="submit" id="send">Send message</button></div></form>';
  }

  function bindForm() {
    var form = document.getElementById('contact-form');
    if (!form) return;
    var btn = document.getElementById('send');
    var err = document.getElementById('form-err');
    var busy = false;
    var email = document.getElementById('f-email');
    var emailErr = document.getElementById('email-err');
    // stricter than the browser's own check: one @, no spaces, a dotted domain and a top-level domain of 2+ letters
    var EMAIL = /^[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+(\.[A-Za-z0-9!#$%&'*+\/=?^_`{|}~-]+)*@([A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?\.)+[A-Za-z]{2,}$/;
    function validEmail(v) { return v.length <= 254 && EMAIL.test(v); }
    function checkEmail(show) {
      var ok = validEmail(email.value.trim());
      email.setAttribute('aria-invalid', ok ? 'false' : 'true');
      emailErr.hidden = ok || !show;
      return ok;
    }
    email.addEventListener('blur', function () { if (email.value) { email.value = email.value.trim(); checkEmail(true); } });
    email.addEventListener('input', function () { if (!emailErr.hidden) checkEmail(true); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
      email.value = email.value.trim();
      var emailOk = checkEmail(true);
      if (!form.checkValidity()) { form.reportValidity(); return; } // name and message are required
      if (!emailOk) { email.focus(); return; }
      busy = true;
      err.hidden = true;
      btn.setAttribute('aria-busy', 'true');
      var t = setTimeout(function () { btn.textContent = 'Sending message'; }, 200);
      var body = new URLSearchParams(new FormData(form)).toString();
      fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: body })
        .then(function (r) { if (!r.ok) throw new Error('bad status'); return r; })
        .then(function () {
          document.getElementById('panel').innerHTML = '<div class="sent"><svg class="tick" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg><b>Message sent</b><span>Thanks for writing. I will get back to you soon.</span><button class="btn btn-line btn-sm" type="button" id="again">Send another message</button></div>';
          document.getElementById('again').addEventListener('click', function () { document.getElementById('panel').innerHTML = formHtml(); bindForm(); });
        })
        .catch(function () { err.hidden = false; })
        .then(function () { clearTimeout(t); busy = false; btn.removeAttribute('aria-busy'); btn.textContent = 'Send message'; });
    });
  }

  var ROUTES = ['projects', 'about', 'contact'];

  // old hash URLs (#/work/dion) are rewritten to their clean path, so links shared before the move still land on the right page
  function fromHash() {
    var m = /^#\/(.*)$/.exec(location.hash);
    if (!m) return;
    try { history.replaceState(null, '', '/' + m[1].replace(/^\/+|\/+$/g, '') + location.search); } catch (err) {}
  }

  function parse() {
    var h = location.pathname.replace(/^\/+|\/+$/g, '').split('/');
    if (h[0] === 'work' && h.length === 2) {
      var p = PROJECTS.filter(function (x) { return x.slug === h[1]; })[0];
      if (p) return { route: 'detail', project: p };
    }
    return { route: h.length === 1 && ROUTES.indexOf(h[0]) > -1 ? h[0] : 'home' };
  }
  function pathFor(r) { return r.route === 'detail' ? '/work/' + r.project.slug : r.route === 'home' ? '/' : '/' + r.route; }

  // title, description, canonical and share tags follow the page
  function setTag(sel, attr, val) { var el = document.querySelector(sel); if (el) el.setAttribute(attr, val); }
  function applyMeta(m) {
    var og = m.ogDescription || m.description;
    document.title = m.title;
    setTag('meta[name="description"]', 'content', m.description);
    setTag('link[rel="canonical"]', 'href', m.url);
    setTag('meta[property="og:title"]', 'content', m.title);
    setTag('meta[property="og:description"]', 'content', og);
    setTag('meta[property="og:type"]', 'content', m.type);
    setTag('meta[property="og:url"]', 'content', m.url);
    setTag('meta[property="og:image"]', 'content', m.image);
    setTag('meta[property="og:image:width"]', 'content', m.size[0]);
    setTag('meta[property="og:image:height"]', 'content', m.size[1]);
    setTag('meta[property="og:image:alt"]', 'content', m.imageAlt);
    setTag('meta[name="twitter:title"]', 'content', m.title);
    setTag('meta[name="twitter:description"]', 'content', og);
    setTag('meta[name="twitter:image"]', 'content', m.image);
    setTag('meta[name="twitter:image:alt"]', 'content', m.imageAlt);
  }

  // every page: stagger the content in, hero parts first
  function intro() {
    var pieces = [];
    Array.prototype.slice.call(app.children).forEach(function (el) {
      if (el.classList.contains('hero')) pieces.push.apply(pieces, Array.prototype.slice.call(el.children)); else pieces.push(el);
    });
    pieces.forEach(function (el, i) { el.style.animationDelay = (Math.min(i, 8) * 160) + 'ms'; });
    app.classList.add('intro');
  }

  function render() {
    var r = parse();
    // keep the address bar canonical: no trailing slash or old "#/" hash, and unknown paths fall back to home
    var want = pathFor(r);
    if (location.pathname !== want || location.hash.indexOf('#/') === 0) history.replaceState(null, '', want + location.search);
    if (lb.open) { lb.close(); lbCleanup(); }
    app.innerHTML = r.route === 'detail' ? views.detail(r.project) : views[r.route]();
    applyMeta(PORTFOLIO.pageMeta(r.route, r.project));
    var active = r.route === 'detail' ? 'projects' : r.route;
    document.querySelectorAll('[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === active) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    setMenu(false);
    app.classList.remove('intro');
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) intro();
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    app.focus({ preventScroll: true });
    if (r.route === 'contact') bindForm();
    app.querySelectorAll('.dd').forEach(function (demo) {
      if (demo.closest('.card')) DionDemo.mount(demo, { cover: true, hover: true });
      else DionDemo.mount(demo);
    });
  }

  function setMenu(open) {
    menu.hidden = !open;
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    document.documentElement.classList.toggle('menu-open', open); // the page behind does not scroll while the menu is open
  }
  menuBtn.addEventListener('click', function () { setMenu(menu.hidden); });
  window.addEventListener('resize', function () { if (!menu.hidden && window.innerWidth >= 720) setMenu(false); });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  // clean URLs: internal links use the History API instead of a full page load
  function navigate(path) {
    if (path !== location.pathname) history.pushState(null, '', path);
    render();
  }
  function isRoute(path) {
    var h = path.replace(/^\/+|\/+$/g, '').split('/');
    if (h[0] === '') return h.length === 1;
    if (h[0] === 'work') return h.length === 2 && PROJECTS.some(function (x) { return x.slug === h[1]; });
    return h.length === 1 && ROUTES.indexOf(h[0]) > -1;
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download') || a.origin !== location.origin || a.hash || a.search) return;
    if (!isRoute(a.pathname)) return;
    e.preventDefault();
    navigate(a.pathname === '/' ? '/' : a.pathname.replace(/\/+$/, ''));
  });
  function onNav() { fromHash(); render(); }
  window.addEventListener('popstate', onNav);
  window.addEventListener('hashchange', onNav);

  // full-screen image viewer, native dialog
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbOpener = null;
  // videos open full screen as the two phone screens, as large as the viewport allows
  var lbDemo = document.createElement('div');
  lbDemo.className = 'lb-demo';
  lbDemo.hidden = true;
  lb.appendChild(lbDemo);
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.zoom');
    if (!b) return;
    lbOpener = b;
    lbKeyboard = e.detail === 0; // opened with Enter/Space, not a pointer
    if (b.hasAttribute('data-comp') && b.getAttribute('data-comp') !== 'prosperty' && window.matchMedia('(max-width: 719px)').matches) {
      lbImg.hidden = true;
      lbDemo.hidden = false;
      lbDemo.innerHTML = DionDemo.fullShot(b.getAttribute('data-comp'));
      lb.classList.add('lb-solid', 'lb-light');
      if (/^(modo|access|requests)$/.test(b.getAttribute('data-comp'))) lb.classList.add('lb-modo');
      lb.showModal();
      DionDemo.playFull(lbDemo);
      return;
    }
    if (b.hasAttribute('data-comp')) {
      lbImg.hidden = true;
      lbDemo.hidden = false;
      lbDemo.className = 'lb-demo lb-comp';
      lbDemo.innerHTML = DionDemo.shot(b.getAttribute('data-comp'), true);
      lb.showModal();
      DionDemo.mount(lbDemo.firstChild);
      return;
    }
    if (b.hasAttribute('data-demo')) {
      lbImg.hidden = true;
      lbDemo.hidden = false;
      lbDemo.innerHTML = DionDemo.fullHtml();
      lb.classList.add('lb-solid', 'lb-dark');
      lb.showModal();
      DionDemo.playFull(lbDemo);
      return;
    }
    lbImg.hidden = false;
    lbImg.src = b.getAttribute('data-src');
    lbImg.alt = b.getAttribute('data-alt');
    lb.showModal();
  });
  // runs on every way of closing (tap, Esc, navigation) and is safe to run twice
  function lbCleanup() {
    lbImg.removeAttribute('src');
    lbDemo.innerHTML = '';
    lbDemo.hidden = true;
    lbDemo.className = 'lb-demo';
    if (typeof lbPause !== 'undefined') lbPause.classList.remove('on');
    lb.classList.remove('lb-solid', 'lb-light', 'lb-dark', 'lb-modo');
    // give focus back to the opener only for keyboard users; after a tap or click it would show a focus ring
    if (lbKeyboard && lbOpener && document.contains(lbOpener)) lbOpener.focus({ preventScroll: true });
    else if (document.activeElement && document.activeElement !== document.body) document.activeElement.blur();
    lbOpener = null;
    lbKeyboard = false;
  }
  var lbKeyboard = false;
  lb.addEventListener('keydown', function () { lbKeyboard = true; });
  // tapping a video pauses or resumes it; tapping anywhere else (or the x) closes the viewer
  lb.addEventListener('click', function (e) {
    var all = lb.querySelectorAll('video');
    // with videos open, a tap anywhere toggles playback; only the x closes
    if (all.length && !(e.target.closest && e.target.closest('.lb-close'))) {
      var pause = !all[0].paused;
      Array.prototype.forEach.call(all, function (x) { if (pause) x.pause(); else x.play().catch(function () {}); });
      lbPause.classList.toggle('on', pause);
      return;
    }
    lb.close(); lbCleanup();
  });
  // subtle pause mark in the middle while the videos are stopped
  var lbPause = document.createElement('div');
  lbPause.className = 'lb-pause';
  lbPause.setAttribute('aria-hidden', 'true');
  lbPause.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>';
  lb.appendChild(lbPause);
  // the dialog itself takes focus on open, so the x is not left highlighted
  lb.setAttribute('tabindex', '-1');
  var showModal = lb.showModal.bind(lb);
  lb.showModal = function () { showModal(); lb.focus({ preventScroll: true }); };
  lb.addEventListener('close', lbCleanup);

  // ripple from the press point on buttons (pointer only, not cards)
  document.addEventListener('pointerdown', function (e) {
    var b = e.target.closest && e.target.closest('.btn');
    if (!b || e.button) return;
    var r = b.getBoundingClientRect();
    var x = e.clientX - r.left, y = e.clientY - r.top;
    var d = 2 * Math.max(Math.hypot(x, y), Math.hypot(r.width - x, y), Math.hypot(x, r.height - y), Math.hypot(r.width - x, r.height - y));
    var s = document.createElement('span');
    s.className = 'ripple';
    s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (x - d / 2) + 'px;top:' + (y - d / 2) + 'px';
    s.addEventListener('animationend', function () { s.remove(); });
    b.appendChild(s);
  });

  // card video plays while a mouse hovers the card, resets on leave
  function cardHover(e, on) {
    if (e.pointerType !== 'mouse' || !e.target.closest) return;
    var c = e.target.closest('.card');
    var d = c && c.querySelector('.dd');
    if (!d || !d.ddSetActive || (e.relatedTarget && c.contains(e.relatedTarget))) return;
    d.ddSetActive(on);
  }
  document.addEventListener('pointerover', function (e) { cardHover(e, true); });
  document.addEventListener('pointerout', function (e) { cardHover(e, false); });

  // about photo brightens only around the cursor
  document.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    var f = e.target.closest && e.target.closest('.frame-about, .about-photo');
    if (!f) return;
    var r = f.getBoundingClientRect();
    f.style.setProperty('--px', (e.clientX - r.left) + 'px');
    f.style.setProperty('--py', (e.clientY - r.top) + 'px');
  });

  // cursor spotlight, pointer devices only
  var spot = document.getElementById('spot');
  var hot = document.getElementById('gridhot');
  // the grid layer follows the page on every device (phones show it as soft glowing spots, see styles.css)
  window.addEventListener('scroll', function () { hot.style.setProperty('--sy', -window.scrollY + 'px'); }, { passive: true });
  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', function (e) {
      hot.style.setProperty('--sy', -window.scrollY + 'px');
      [spot, hot].forEach(function (el) { el.style.setProperty('--x', e.clientX + 'px'); el.style.setProperty('--y', e.clientY + 'px'); el.style.opacity = 1; });
    });
    window.addEventListener('scroll', function () { hot.style.setProperty('--sy', -window.scrollY + 'px'); }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { spot.style.opacity = 0; hot.style.opacity = 0; });
  }

  fromHash();
  render();
})();
