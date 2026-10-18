(function () {
  'use strict';

  // Case study data. Optional fields (team, stats, approach, states, results, context, nextSteps) render only when present.
  // stats: [value, label, scopeTag?]; a scopeTag marks a company-level figure rather than a result of the design work.
  var PROJECTS = [
    { slug: 'dion', name: 'Dion', year: '2024-2026', cat: 'Product & Design', tl: '2 years', tools: 'Figma, UXcam, Mixpanel, Notion', img: 'dion-1.png', photo: 'dion-2.png',
      photoAlt: 'Dion Black membership screen on a phone, standing on dark rock',
      type: 'iOS app', role: 'Product & Founding Designer', team: 'Founders, engineers, 2 junior designers',
      headline: 'A drink that turns into a real-world connection',
      blurb: 'Members send a prepaid drink or experience, and the recipient redeems it at a partner venue, on their own terms. From zero to 30k+ applications and 50k+ drinks sent across 5 cities in under 2 years.',
      desc: 'Dion turns a simple gesture, sending a drink, into a real-world connection.',
      stats: [['30k+', 'applications'], ['10k+', 'approved, active members'], ['50k+', 'drinks sent'], ['5', 'cities']],
      problem: ['Modern social platforms are built for engagement, not connection. They optimise for volume, more follows, more messages, more notifications, while meaningful relationships become harder to form.', 'The gap between online interaction and real-life connection keeps growing, and nothing in the market was designed to close it.'],
      roleText: ['I joined Dion in July 2024. One month later, the first MVP was live.', 'We launched in Dubai, leaning into its hospitality culture and high density of early adopters. Traction came fast. Expansion followed — New York, Miami, Los Angeles, Mexico City.', 'I led Product and Design, working directly with the founders to define what the experience should be and how it should feel. I set direction for a team of engineers, mentored two junior designers, and made the calls that shaped the core product, often with limited data and tight timelines.'],
      approach: ['We built around real user behaviour. Features were tested, questioned, and cut if they didn’t earn their place.'],
      challenge: ['Leading product in a fast-moving startup means making consequential decisions before the picture is clear.', 'Prioritising the right features, aligning engineering around a shifting roadmap, and keeping quality high under pressure, all at the same time.', 'Add to that mentoring two junior designers who needed real guidance, not just oversight, and every week demanded something different.'],
      solution: ['Dion bridges the digital and physical.', 'Dion members discover people, send a prepaid drink or experience, and the recipient redeems it at a partner venue, on their own terms, in their own time.', 'Instead of likes, swipes, or DMs, users initiate connections by sending a prepaid gesture. It’s a new social primitive: one that requires a small act of generosity to start a conversation, without the pressure of a planned meetup.'],
      shots: [['dion-3.png', 'Drinks Tab: Pending drinks awaiting acceptance & drinks ready to enjoy & Drink details screen.'], ['dion-4.png', 'Map discovery and user profile.'], ['dion-6.png', 'Handoff-ready screens with layered annotations: interaction flows, content constraints, positional rules, and edge cases. Designed to give engineers clarity and reduce back-and-forth.']],
      results: ['From zero to 30k+ applications, 10k+ approved and active members, and 50k+ drinks sent, across 5 cities in under 2 years.'],
      context: ['The idea and traction was compelling enough to back: $2M raised at a $20M valuation in summer 2025.'] },
    { slug: 'moving-doors', name: 'Mooving Doors', year: '2026', cat: 'Product Design', tl: '3 months', tools: 'Figma', img: 'moving-doors-1.png', photo: 'moving-doors-2.jpg',
      photoAlt: 'My Stays screen of the Mooving Doors app on a phone',
      type: 'Web app', role: 'Product Designer',
      headline: 'One place for everything about your stay',
      blurb: 'A tenant web app for furnished apartment stays: booking details, access info, payments and requests, from the day before move-in to check-out.',
      desc: 'The Mooving Doors Tenants’ app gives tenants one place to manage their stay, from move-in details to payments and requests.',
      problem: ['A stay involves a lot of small, time-sensitive information: when to arrive, how to get in, what is due and when. Tenants end up searching through emails and messages to find it.', 'Each question to the support team costs time on both sides, especially around move-in day.'],
      roleText: ['I designed the Mooving Doors Tenants’ app in Figma, covering the full set of states a stay moves through.', 'Each state has its own screens: pre-move-in, 24 hours before, now staying, ending soon and past stays, plus the empty states in between.'],
      approach: ['The My Stays screen adapts to the moment. The day before move-in it leads with check-in and access details. During the stay it surfaces the next payment and the actions tenants reach for most, like reporting an issue or requesting an extension. Past stays stay available once the stay is over.'],
      challenge: ['The same screen has to work for someone who has not moved in yet and for someone halfway through a long stay.', 'The challenge was deciding what to show first in each state, so tenants find what they need without searching.'],
      solution: ['A tenant web app built around the stay itself. The home screen changes with where you are in the stay, from moving in soon to now staying to ending soon.', 'Access details, Wi-Fi, booking details, a payment timeline and requests for issues or extensions all sit one tap away.', 'Payments got the same care. Tenants can see the balance, the full payment timeline and choose how to pay, with clear labels for what is paid, due now and upcoming.'],
      shots: [['moving-doors-3.png', 'My Stays before move-in, and booking details.'], ['moving-doors-4.png', 'Payment timeline and balance.']],
      results: ['A complete tenant experience designed end to end, from booking details and access information to payments and requests.', 'Case study details are being added.'] },
    { slug: 'prosperty', name: 'Prosperty', year: '2024', cat: 'UI/UX', tl: '2 months', tools: 'Figma', img: 'prosperty-1.png', photo: 'prosperty-2.jpg',
      photoAlt: 'Prosperty marketability reporting start page on a tablet',
      type: 'Web', role: 'UI/UX Designer', team: 'Prosperty’s product team',
      headline: 'Transparency and data for real estate in Greece and Cyprus',
      blurb: 'Users enter a location or property and get a tailored marketability report in seconds. A two-month contract designing the full flow, from the input page to the results.',
      desc: 'Prosperty is bringing transparency and data to one of the most opaque markets in Greece and Cyprus: real estate.',
      problem: ['Buying property in Greece is a leap of faith. Data on neighbourhoods, market trends, and pricing is scattered, unreliable, or simply unavailable.', 'Without clear information, prospective buyers, local and international, stall, second-guess, and often walk away from purchases they would have otherwise made.'],
      roleText: ['A two-month contract, June to July 2024, working directly with Prosperty’s product team to design a new feature from end to end.', 'I designed the full flow, from the input page where users define their search, to the results experience where complex market data becomes something anyone can read and act on.'],
      challenge: ['Data visualisation is hard to get right. Too much and it overwhelms; too little and it loses credibility.', 'The challenge was designing a results page dense enough to be genuinely useful for investment decisions, without requiring users to already understand the market to interpret it.'],
      solution: ['A dynamic investment insights tool where users input their requirements or a specific property they’re interested in, and instantly get a detailed picture of the area, demographics, market highlights, pricing trends, and more. Clear, accessible data that turns uncertainty into confidence.', 'Users enter a location or property details and receive a tailored marketability report, covering everything from demographic breakdowns and land use to price per square metre by floor and property type. The kind of data that used to require a broker, a consultant, and weeks of back-and-forth, now available in seconds.'],
      shots: [['prosperty-3.png', 'Marketability report output'], ['prosperty-4.png', 'Marketability reporting input']],
      context: ['A two-month contract, for a platform that manages over €900M in active property portfolio and serves 500,000+ monthly users — one of Greece’s most funded proptech companies with €9.9M raised.'] },
    { slug: 'billys', name: 'Billys', year: '2022-2024', cat: 'Product & Design', tl: '2 years', tools: 'Figma, ClickUp, Hotjar', img: 'billys-1.png', photo: 'billys-2.jpg',
      photoAlt: 'Billys website on a tablet leaning against a stone wall',
      type: 'Web', role: 'Founding Product Designer', team: 'CEO and CPO',
      headline: 'Greek building management, out of the paperwork era',
      blurb: 'Shared expenses, digital payments, building communications and financial reporting in one place. From MVP to a fully revamped production platform in under a year.',
      desc: 'Billys brings Greek building management out of the paperwork era and into one digital platform.',
      stats: [['Under 1 year', 'from MVP to revamped platform']],
      problem: ['Building management in Greece still runs on cash, paperwork, and in-person visits. Property managers are buried in time-consuming processes, manual money handling, and legal obligations, so most hand it off to management companies that are expensive and offer zero transparency to everyone involved: managers, owners, and tenants alike.'],
      roleText: ['I joined Billys in August 2022 as the founding product designer, working directly with the CEO and CPO to take the platform from a rough MVP to something production-ready.', 'Beyond design execution, I contributed to product strategy and roadmap prioritisation, helping the team focus on what actually mattered to managers, owners, and tenants.'],
      approach: [['User interviews', 'I ran user interviews and ongoing feedback sessions to keep every design decision grounded in real behaviour, not assumptions.'], ['Usability tests', 'To kick off the full platform revamp, I led usability tests that shaped the direction early.'], ['Hotjar', 'Post-launch, Hotjar recordings and heatmaps validated what was working and caught what wasn’t.']],
      challenge: ['Building for a market where the status quo is deeply entrenched, cash, paper, and distrust of digital tools, meant the product had to earn trust before it could change behaviour.', 'Every feature had to be simpler than the manual process it replaced, or it wouldn’t get used.'],
      solution: ['Billys centralises everything: shared expenses, digital payments, building communications, and financial reporting, all in one place.', 'It removes the manual back-and-forth between managers and tenants, replacing it with automated workflows and full transparency for everyone involved.', 'Every building gets its own digital space. Managers log expenses, send notifications, and collect payments in one place. Owners track exactly where their money goes. Tenants receive their charges digitally and pay without showing up in person. No middleman required.'],
      shots: [['billys-3.png', 'Building details and shared expenses issued.']],
      results: ['From MVP to a fully revamped production platform in under a year, designed around how Greek property managers actually work.'],
      context: ['During that time, Billys raised €805k in its first funding round, expanded to Cyprus, and grew to thousands of properties on the platform. Total funding has since surpassed €3M.'] },
    { slug: 'workable', name: 'Workable', year: '2022', cat: 'Product Design', tl: '6 months', tools: 'Figma, Jira, Usertesting.com', img: 'workable-1.png', photo: 'workable-2.jpg',
      photoAlt: 'Workable mobile job description editor on a phone beside a laptop',
      type: 'Android & iOS apps', role: 'Product Designer',
      headline: 'Job post creation, now on mobile',
      blurb: 'The end-to-end mobile experience for creating, editing and publishing job posts on iOS and Android, previously desktop-only. Validated with unmoderated usability tests before it shipped.',
      desc: 'Workable streamlines hiring for companies worldwide. Job post creation intro & ai suggested content.',
      problem: ['Recruiters don’t sit at a desk all day. But creating and editing job posts on Workable was desktop-only and users had been asking for mobile access for a long time.', 'The functionality simply didn’t exist in the app yet.'],
      roleText: ['I joined Workable in January 2022 as the dedicated product designer for the native mobile apps on iOS and Android.', 'The job post creation project was the centrepiece of my time there, taking a core recruiter workflow that had never existed on mobile and designing it from scratch.'],
      approach: ['I ran unmoderated usability tests via UserTesting.com to validate the flow before it shipped, using real user behaviour to guide iterations rather than assumptions.'],
      challenge: ['Translating a complex, form-heavy desktop workflow into a native mobile experience without losing functionality or overwhelming the user.', 'The job post creation flow had a lot of fields — the challenge was making it feel effortless on a small screen, for someone already in the middle of their day.', 'All of this within an established design system that had to be respected, not reinvented.'],
      solution: ['We built the end-to-end mobile experience for job post creation on iOS and Android, bringing a previously desktop-only workflow fully into the app.', 'Recruiters could now create, edit, and publish job posts from anywhere, without breaking their flow.', 'The feature mirrors the full desktop capability, (title, description, requirements, screening questions) rebuilt for a native mobile experience. Every interaction was designed for speed and clarity, knowing recruiters would use it in moments between other tasks, not at a desk with full focus.'],
      shots: [['workable-3.png', 'Text editor'], ['workable-4.png', 'Job post creation, publish status.']],
      context: ['Designing for a platform trusted by 30,000+ companies across 100+ countries, with $85M raised and $69.5M in annual revenue and bringing one of its most-used workflows to mobile for the first time.'] },
    { slug: 'skroutz', name: 'Skroutz', year: '2020-2021', cat: 'Product Design', tl: '2 years', tools: 'Figma, Sketch, Hotjar', img: 'skroutz-1.png', photo: 'skroutz-2.jpg',
      photoAlt: 'Skroutz mobile app on a phone beside a laptop',
      type: 'Web', role: 'Product Designer', team: 'Core Product, then Partners Product team',
      headline: 'Greece’s #1 marketplace, open to small shops',
      blurb: 'A manual product upload flow within the Skroutz Partners platform, for merchants without technical resources. In 2020, 4,000 new stores joined and order volume tripled.',
      desc: 'Skroutz opened Greece’s #1 marketplace to thousands of small shops for the first time.',
      problem: ['Skroutz had been running its marketplace for years, but joining required technical know-how, XML feeds, organised product catalogues, digital infrastructure.', 'When Covid hit and physical retail shut down, thousands of small and medium shops needed to get online fast. The existing tools weren’t built for them.'],
      roleText: ['I joined Skroutz in March 2020 on the Core Product team, working on a mix of product features and a lot of design maintenance work, the unglamorous but necessary kind that keeps a large product consistent.', 'A few months later I moved to the Partners Product team, the merchant-facing platform shops use to manage their catalogues and orders, where I worked on the manual upload project.'],
      challenge: ['Every product category on Skroutz has its own unique attributes and logic. A coffee machine and a pair of running shoes have almost nothing in common.', 'Designing one upload flow that felt simple and guided regardless of what you were selling, without losing the flexibility each category needed, required careful thinking about structure, progressive disclosure, and category-specific logic.'],
      solution: ['We built a manual product upload flow within the Skroutz Partners platform, giving merchants without technical resources a way to add and manage their products themselves.', 'Merchants search the Skroutz catalogue by product name, MPN, EAN, or ISBN. If it exists, they simply select it and add their shop-specific details — availability, price, quantity. If it doesn’t, a three-step creation flow guides them through category, product information, and pricing. No spreadsheets, no integrations, no technical knowledge required.'],
      shots: [['skroutz-3.png', 'Manual product creation flow.'], ['skroutz-4.png', 'Product added successfully.']],
      context: ['In 2020, 4,000 new stores joined Skroutz and order volume tripled, many of them getting online for the first time.', 'The manual upload flow we built was a key part of making that possible, on a platform whose GMV grew nearly 50% during the pandemic.'] }
  ];

  var CLIENTS = [
    ['Dion', 1, 114, 48, 'https://dionapp.com', 42], ['Prosperty', 6, 225, 46, 'https://theprosperty.com', 30],
    ['Billys', 2, 91, 44, 'https://billys.gr', 40], ['Skroutz', 4, 158, 52, 'https://www.skroutz.gr', 38],
    ['Workable', 3, 246, 46, 'https://www.workable.com', 0], ['Moving Doors', 5, 331, 27, 'https://movingdoors.com', 0]
  ];

  var EXPERIENCE = [
    { years: '2024 — 2026', co: 'Dion', role: 'Product & Founding Designer', lines: ['Joined Dion as a founding designer, driving both product strategy and design execution to shape the app’s growth and evolution.', 'Led the ideation and design of new features, aligning user insights with business goals to shape the roadmap.', 'Owned and refined the product backlog, prioritizing features and translating business needs and member feedback into actionable design and development tasks.', 'Mentored two junior designers, supporting their growth and reviewing their work.', 'Analyzed UXCam session recordings, uncovering friction points and validating user flows to inform product decisions.'] },
    { years: '2022 — 2024', co: 'Billys', role: 'Founding Product Designer', lines: ['Joined as founding designer, partnering with the product owner to revamp the entire platform from MVP to production-ready.', 'Led user interviews and continuous feedback sessions, ensuring product direction was grounded in real customer needs.', 'Designed and facilitated remote usability tests as part of the full platform revamp, uncovering friction points and validating new features before release.', 'Used Hotjar session recordings and heatmaps to identify usability issues and back design decisions with behavioral data.', 'Contributed actively to product strategy, shaping the roadmap and prioritizing features based on user insights and business goals.'] },
    { years: '2022', co: 'Workable', role: 'Product Designer', lines: ['Dedicated designer for Workable\'s native mobile apps on iOS and Android.', 'Led the design of a major new feature, job post creation on mobile (previously web-only), expanding functionality and improving recruiter workflows.', 'Ran unmoderated usability tests via UserTesting.com, collecting offline user insights that guided iterations and validated the job post creation flow.'] },
    { years: '2020 — 2021', co: 'Skroutz', role: 'Product Designer', lines: ['Designed the manual product upload flow (in addition to XML imports), empowering small shops to join the platform more easily.', 'Participated in moderated usability tests and user interviews, uncovering barriers for smaller shops and informing design iterations.', 'Streamlined the product uploading experience, reducing errors and onboarding time for merchants.'] },
    { years: '2018 — 2019', co: 'Perfect Square Games', role: 'C-Founder & Designer', lines: ['Co-founded a small indie game studio and designed the entire UI/UX of a 2D mobile platform puzzle game.', 'Created all game assets, illustrations, and visual elements, ensuring a cohesive look and feel.', 'Built intuitive user flows and in-game interfaces, improving playability and overall user experience.', 'Balanced creative design with technical constraints, collaborating closely with a team of 3 developers to bring the game to life.'] }
  ];

  var STACK = [['Claude', 'everything'], ['Figma', 'product design'], ['Notion', 'productivity'], ['Slack', 'communication'], ['Discord', 'communication'], ['ChatGPT', 'ux writing'], ['Mixpanel', 'data'], ['Hotjar', 'data'], ['UXcam', 'user recordings'], ['Steam', 'fun'], ['Spotify', 'music']];

  var app = document.getElementById('app');
  var menu = document.getElementById('menu');
  var menuBtn = document.getElementById('menu-btn');
  var A = '/assets/';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function paras(list, cls) { return list.map(function (t) { return '<p class="' + cls + '">' + esc(t) + '</p>'; }).join(''); }

  function badges(p) { return '<span class="chip chip-role">' + esc(p.role) + '</span>' + p.tools.split(', ').slice(0, 3).map(function (t) { return '<span class="chip chip-tool">' + esc(t) + '</span>'; }).join(''); }
  function kicker(p) { return '<p class="label eyebrow-up">' + esc(p.type) + ' — ' + esc(p.name) + ' · ' + esc(p.year) + '</p>'; }
  var cta = '<span class="card-cta"><span class="u">View project</span><span class="arrow" aria-hidden="true">→</span></span>';

  // the Dion card shows the same two-phone demo as its project page, playing only while hovered
  function cardMedia(p) {
    return p.slug === 'dion' ? DionDemo.html() : '<img src="' + A + p.img + '" alt="' + esc(p.name) + ' screens"' + dim(p.img) + ' loading="lazy" decoding="async">';
  }
  function cardWide(p) {
    return '<a class="card" href="#/work/' + p.slug + '"><div class="card-body">' + kicker(p) +
      '<h3 class="card-title" style="margin:0">' + esc(p.headline) + '</h3><p class="card-blurb">' + esc(p.blurb) + '</p>' +
      '<div class="chips">' + badges(p) + '</div>' + cta + '</div>' +
      '<div class="card-media">' + cardMedia(p) + '</div></a>';
  }
  function cardSmall(p) {
    return '<a class="card card-sm" href="#/work/' + p.slug + '"><div class="card-media">' + cardMedia(p) + '</div>' +
      '<div class="card-body">' + kicker(p) + '<h3 class="card-title" style="margin:0">' + esc(p.headline) + '</h3>' + cta + '</div></a>';
  }

  // intrinsic sizes, so the browser reserves space before an image loads
  var SIZES = {'about-page.png': [1323,1874], 'about.png': [989,793], 'billys-1.png': [3039,1890], 'billys-2.jpg': [4000,2668], 'billys-3.png': [3039,1890], 'dion-1.png': [2026,1260], 'dion-2.png': [2913,2150], 'dion-3.png': [2026,1260], 'dion-4.png': [2026,1260], 'dion-6.png': [2000,1245], 'moving-doors-1.png': [2026,1260], 'moving-doors-2.jpg': [1816,1211], 'moving-doors-3.png': [2026,1260], 'moving-doors-4.png': [2026,1260], 'prosperty-1.png': [2026,1260], 'prosperty-2.jpg': [6000,4000], 'prosperty-3.png': [2026,1260], 'prosperty-4.png': [2026,1260], 'skroutz-1.png': [2026,1260], 'skroutz-2.jpg': [3000,2000], 'skroutz-3.png': [2026,1260], 'skroutz-4.png': [2026,1260], 'workable-1.png': [2026,1260], 'workable-2.jpg': [6000,4000], 'workable-3.png': [2026,1260], 'workable-4.png': [2026,1260]};
  function dim(f) { var d = SIZES[f]; return d ? ' width="' + d[0] + '" height="' + d[1] + '"' : ''; }

  function zoomImg(src, alt, lazy) {
    return '<button class="zoom" type="button" data-src="' + A + esc(src) + '" data-alt="' + esc(alt) + '" aria-label="View ' + esc(alt) + ' full screen"><img src="' + A + esc(src) + '" alt="' + esc(alt) + '"' + dim(src) + ' decoding="async"' + (lazy ? ' loading="lazy"' : ' fetchpriority="high"') + '></button>';
  }

  var ctaBlock = function (noRule) {
    return '<section class="cta' + (noRule ? ' no-rule' : '') + '"><p class="label">say hello</p><h2>Always happy to connect, exchange ideas, or just talk design.</h2><a class="btn btn-ghost btn-sm" href="#/contact">contact me</a></section>';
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
    return paras(text, 't-body') + (steps.length ? '<ol class="steps">' + steps.map(function (s) { return '<li><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></li>'; }).join('') + '</ol>' : '');
  }
  function statesHtml(states) {
    return has(states) ? '<ol class="states" aria-label="Stay states">' + states.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '';
  }
  // the solution text sits beside its mockups, sticky on wide screens
  function solutionHtml(p) {
    if (!has(p.solution)) return '';
    var shots = has(p.shots) ? '<div class="sol-shots">' + p.shots.map(function (s) {
      return '<figure><div class="frame">' + zoomImg(s[0], s[1], true) + '</div><figcaption>' + esc(s[1]) + '</figcaption></figure>';
    }).join('') + '</div>' : '';
    return '<section class="sec-solution' + (shots ? '' : ' solo') + '" aria-labelledby="s-solution"><div class="sol-text"><h2 id="s-solution">Solution</h2>' + paras(p.solution, 't-body') + '</div>' + shots + '</section>';
  }
  // design results first; company figures sit in a separate, labelled context block
  function resultsHtml(p) {
    var ctx = has(p.context) ? '<div class="ctx"><p class="label">' + esc(p.contextLabel || 'company context') + '</p>' + paras(p.context, 't-soft') + '</div>' : '';
    if (has(p.results)) return section('results', p.resultsTitle || 'Results & impact', paras(p.results, 't-lead') + ctx);
    return ctx ? section('context', 'Company context', paras(p.context, 't-soft')) : '';
  }

  var views = {
    home: function () {
      return '<section class="hero"><div class="chips"><span class="chip">mobile apps</span><span class="chip">SaaS products</span><span class="chip">user research</span><span class="chip">user testing</span><span class="chip">data-informed designs</span></div>' +
        '<h1>Product design with the structure of <em>architecture</em> and the instincts of a <em>gamer</em>.</h1>' +
        '<div class="btn-row"><a class="btn btn-primary" href="#/projects">projects</a><a class="btn btn-ghost" href="#/contact">contact me</a></div></section>' +
        '<div class="stack">' + cardWide(PROJECTS[0]) + '</div>' +
        '<div class="grid-2">' + PROJECTS.slice(1, 3).map(cardSmall).join('') + '</div>' +
        '<div class="center"><a class="btn btn-ghost btn-sm" href="#/projects">all projects</a></div>' +
        '<hr class="rule"><section class="split"><div><p class="label">about</p>' +
        '<h2>With a background in architecture and a passion for video games, I bring a balance of structure, aesthetics, and a collaborative, playful approach to my work.</h2>' +
        '<a class="btn btn-ghost btn-sm" href="#/about">about me</a></div>' +
        '<div class="frame frame-about"><img src="' + A + 'about.png" alt="Maria Keleki"' + dim('about.png') + ' loading="lazy" decoding="async"></div></section>' + ctaBlock(false);
    },
    projects: function () {
      var clients = CLIENTS.map(function (c) {
        var wide = c[0] === 'Workable' || c[0] === 'Moving Doors';
        var w = c[0] === 'Moving Doors' ? 205 : c[0] === 'Workable' ? 170 : Math.round((c[2] / c[3]) * c[5]);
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
      var meta = [['year', p.year], ['timeframe', p.tl], ['role', p.role], ['team', p.team], ['tools', p.tools], ['category', p.cat]].filter(function (m) { return m[1]; }).map(function (m) { return '<div><span class="label">' + m[0] + '</span><span>' + esc(m[1]) + '</span></div>'; }).join('');
      var stats = has(p.stats) ? '<ul class="stats" aria-label="Key numbers">' + p.stats.map(function (s) {
        return '<li class="stat' + (s[2] ? ' stat-ctx' : '') + '"><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span>' + (s[2] ? '<small>' + esc(s[2]) + '</small>' : '') + '</li>';
      }).join('') + '</ul>' : '';
      var also = PROJECTS.filter(function (o) { return o !== p; }).map(function (o) { return '<a href="#/work/' + o.slug + '"><b>' + esc(o.name) + '</b><span>' + esc(o.cat) + '</span></a>'; }).join('');
      var role = has(p.roleText) ? section('role', 'Role & team', '<div class="role-grid"><div>' + paras(p.roleText, 't-body') + '</div><div class="frame">' + zoomImg(p.photo, p.photoAlt || p.name, true) + '</div></div>') : '';
      var approach = has(p.approach) || has(p.states) ? section('approach', 'Approach', stepsHtml(p.approach || []) + statesHtml(p.states)) : '';
      var results = resultsHtml(p);
      return '<a class="back" href="#/projects">← projects</a>' +
        '<header class="d-head">' + kicker(p) + '<h1>' + esc(p.headline) + '</h1><p>' + esc(p.desc) + '</p>' + stats + '</header>' +
        '<div class="meta">' + meta + '</div>' +
        '<div class="frame">' + (p.slug === 'dion' ? DionDemo.html() : zoomImg(p.img, p.name + ' screens', false)) + '</div>' +
        (p.slug === 'dion' ? '<p class="frame-note">Both videos were created by me in Figma, using its AI agent for motion design.</p>' : '') +
        (has(p.problem) ? section('problem', 'Problem', paras(p.problem, 't-body')) : '') +
        role + approach +
        (has(p.challenge) ? section('challenge', 'Challenge', paras(p.challenge, 't-body')) : '') +
        solutionHtml(p) + results +
        (has(p.nextSteps) ? section('next-steps', 'Next steps', paras(p.nextSteps, 't-body')) : '') +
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
        '<div class="frame about-photo"><img src="' + A + 'about-page.png" alt="Maria Keleki"' + dim('about-page.png') + ' loading="lazy" decoding="async"></div></div>' +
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
    return '<form name="contact" method="POST" action="/" data-netlify="true" netlify-honeypot="bot-field" id="contact-form">' +
      '<input type="hidden" name="form-name" value="contact">' +
      '<p class="hp" aria-hidden="true"><label>Leave this empty <input name="bot-field" tabindex="-1" autocomplete="off"></label></p>' +
      '<div class="field"><label for="f-name">Name</label><input id="f-name" name="name" type="text" required autocomplete="name" placeholder="Your name"></div>' +
      '<div class="field"><label for="f-email">Email</label><input id="f-email" name="email" type="email" required autocomplete="email" placeholder="you@example.com"></div>' +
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
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (busy) return;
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

  function parse() {
    var h = (location.hash || '#/').replace(/^#\/?/, '').split('/');
    if (h[0] === 'work') {
      var p = PROJECTS.filter(function (x) { return x.slug === h[1]; })[0];
      if (p) return { route: 'detail', project: p };
    }
    return { route: ['projects', 'about', 'contact'].indexOf(h[0]) > -1 ? h[0] : 'home' };
  }

  var TITLES = { home: 'Maria Keleki · Product designer', projects: 'Projects · Maria Keleki', about: 'About · Maria Keleki', contact: 'Contact · Maria Keleki' };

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
    // home lives at the bare domain, so drop the "#/" a home link adds
    if (r.route === 'home' && location.hash) history.replaceState(null, '', location.pathname + location.search);
    app.innerHTML = r.route === 'detail' ? views.detail(r.project) : views[r.route]();
    document.title = r.route === 'detail' ? r.project.name + ' project · Maria Keleki' : TITLES[r.route];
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
  }
  var menuScrollY = 0;
  menuBtn.addEventListener('click', function () { menuScrollY = window.scrollY; setMenu(menu.hidden); });
  window.addEventListener('scroll', function () { if (!menu.hidden && Math.abs(window.scrollY - menuScrollY) > 8) setMenu(false); }, { passive: true });
  document.addEventListener('click', function (e) { if (!menu.hidden && !menu.contains(e.target) && !menuBtn.contains(e.target)) setMenu(false); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  window.addEventListener('hashchange', render);

  // full-screen image viewer, native dialog
  var lb = document.getElementById('lightbox');
  var lbImg = lb.querySelector('img');
  var lbOpener = null;
  app.addEventListener('click', function (e) {
    var b = e.target.closest('.zoom');
    if (!b) return;
    lbOpener = b;
    lbImg.src = b.getAttribute('data-src');
    lbImg.alt = b.getAttribute('data-alt');
    lb.showModal();
  });
  lb.addEventListener('click', function () { lb.close(); });
  lb.addEventListener('close', function () { lbImg.removeAttribute('src'); if (lbOpener && document.contains(lbOpener)) lbOpener.focus({ preventScroll: true }); lbOpener = null; });
  window.addEventListener('hashchange', function () { if (lb.open) lb.close(); });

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
  if (window.matchMedia('(hover: hover)').matches) {
    window.addEventListener('mousemove', function (e) {
      hot.style.setProperty('--sy', -window.scrollY + 'px');
      [spot, hot].forEach(function (el) { el.style.setProperty('--x', e.clientX + 'px'); el.style.setProperty('--y', e.clientY + 'px'); el.style.opacity = 1; });
    });
    window.addEventListener('scroll', function () { hot.style.setProperty('--sy', -window.scrollY + 'px'); }, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { spot.style.opacity = 0; hot.style.opacity = 0; });
  }

  render();
})();
