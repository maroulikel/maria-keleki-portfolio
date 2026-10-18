(function (root) {
  'use strict';

  // Content and metadata shared by the browser app (app.js) and the static page generator (scripts/build-static.mjs).
  var SITE = { url: 'https://mariakeleki.com', name: 'Maria Keleki', ogImage: '/assets/og-image.png', ogSize: [1024, 599] };

  // Case study data. Optional fields (team, stats, approach, states, results, context, nextSteps) render only when present.
  // stats: [value, label, scopeTag?]; a scopeTag marks a company-level figure rather than a result of the design work.
  // Copy rule: only facts that are already published on the site. Anything missing is a TODO(maria) and renders nothing.
  // Order matters: the home page features the first three, and 'next project' follows this order.
  var PROJECTS = [
    { slug: 'dion', name: 'Dion', year: '2024-2026', cat: 'Product & Design', tl: '2 years', tools: 'Figma, UXcam, Mixpanel, Notion', img: 'dion-1.png', photo: 'dion-2.png',
      photoAlt: 'Dion Black membership screen on a phone, standing on dark rock',
      type: 'iOS app', role: 'Product & Founding Designer',
      // TODO(maria): Dion team size, e.g. "N engineers, 2 designers, 2 founders". Until then team is described without numbers.
      team: 'Founders, engineers, 2 junior designers',
      headline: 'Helping Dion grow from zero to 30k+ applications in under 2 years by turning a sent drink into a real-world connection.',
      summary: 'An iOS app where members send a prepaid drink or experience that the recipient redeems at a partner venue.',
      stats: [['30k+', 'applications'], ['10k+', 'approved, active members'], ['50k+', 'drinks sent'], ['5', 'cities']],
      problem: ['Social platforms optimise for engagement, not connection: more follows, messages and notifications, while meaningful relationships get harder to form.', 'The gap between online interaction and real-life connection keeps growing, and nothing in the market was built to close it.'],
      roleText: ['Joined in July 2024 as Product & Founding Designer, working directly with the founders to define what the experience should be and how it should feel.', 'Set direction for the engineers, mentored two junior designers and made the calls that shaped the core product, often with limited data and tight timelines.'],
      // TODO(maria): Dion approach in more detail: which research or testing methods you used, one feature that was cut and why, how decisions were prioritised.
      approach: ['Built around real user behaviour: features were tested, questioned and cut if they didn’t earn their place.', 'UXCam session recordings surfaced friction points and validated user flows.'],
      challenge: ['Making consequential product decisions before the picture was clear: prioritising features, aligning engineering around a shifting roadmap and keeping quality high under pressure.'],
      solution: ['Instead of likes, swipes or DMs, members start a connection by sending a prepaid drink or experience.', 'The recipient redeems it at a partner venue, on their own terms. A small act of generosity moves the conversation off the screen, without the pressure of a planned meetup.'],
      shots: [['dion-3.png', 'Drinks Tab: Pending drinks awaiting acceptance & drinks ready to enjoy & Drink details screen.'], ['dion-4.png', 'Map discovery and user profile.'], ['dion-6.png', 'Handoff-ready screens with layered annotations: interaction flows, content constraints, positional rules, and edge cases. Designed to give engineers clarity and reduce back-and-forth.']],
      results: ['The MVP went live a month after I joined, launching in Dubai. Traction came fast, and Dion expanded to New York, Miami, Los Angeles and Mexico City.'],
      context: ['$2M raised at a $20M valuation in summer 2025.']
      // TODO(maria): Dion next steps: what is planned or what you would do next (nextSteps: ['...']).
    },
    { slug: 'billys', name: 'Billys', year: '2022-2024', cat: 'Product & Design', tl: '2 years', tools: 'Figma, ClickUp, Hotjar', img: 'billys-1.png', photo: 'billys-2.jpg',
      photoAlt: 'Billys website on a tablet leaning against a stone wall',
      type: 'Web', role: 'Founding Product Designer', team: 'CEO and CPO',
      headline: 'Helping Billys go from MVP to a revamped, production-ready platform in under a year by designing around real user research.',
      summary: 'A web platform for shared expenses, digital payments, building communications and financial reporting.',
      stats: [['Under 1 year', 'from MVP to revamped platform'], ['Thousands', 'of properties on the platform', 'company']],
      problem: ['Building management in Greece still runs on cash, paperwork and in-person visits.', 'Managers are buried in manual processes and legal obligations, so most hand it to management companies that are expensive and opaque to managers, owners and tenants alike.'],
      roleText: ['Joined in August 2022 as founding product designer, working directly with the CEO and CPO to take the platform from a rough MVP to production-ready.', 'Also contributed to product strategy and roadmap prioritisation.'],
      approach: [['User interviews', 'Interviews and ongoing feedback sessions kept every design decision grounded in real behaviour, not assumptions.'], ['Usability tests', 'Led at the start of the platform revamp, they shaped the direction early.'], ['Hotjar', 'Recordings and heatmaps after launch validated what was working and caught what wasn’t.']],
      challenge: ['In a market of cash, paper and distrust of digital tools, the product had to earn trust before it could change behaviour. Every feature had to be simpler than the manual process it replaced, or it wouldn’t get used.'],
      solution: ['Billys puts shared expenses, digital payments, building communications and financial reporting in one place, replacing manual back-and-forth with automated workflows.', 'Managers log expenses, send notifications and collect payments. Owners see where their money goes. Tenants get charges digitally and pay without showing up in person.'],
      shots: [['billys-3.png', 'Building details and shared expenses issued.']],
      // TODO(maria): measured design results for Billys (e.g. share of payments made digitally, time saved per manager, usability test improvements, retention).
      results: ['Shipped a fully revamped, production-ready platform, designed around how Greek property managers actually work.'],
      contextLabel: 'company context, not a measure of the design work alone',
      context: ['During this time Billys raised €805k in its first funding round, expanded to Cyprus and grew to thousands of properties. Total funding has since surpassed €3M.']
      // TODO(maria): Billys next steps.
    },
    { slug: 'skroutz', name: 'Skroutz', year: '2020-2021', cat: 'Product Design', tl: '2 years', tools: 'Figma, Sketch, Hotjar', img: 'skroutz-1.png', photo: 'skroutz-2.jpg',
      photoAlt: 'Skroutz mobile app on a phone beside a laptop',
      type: 'Web', role: 'Product Designer', team: 'Partners Product team',
      headline: 'Helping Skroutz bring small shops online during Covid with a manual product upload flow, no technical skills needed.',
      summary: 'A manual product upload flow within the Skroutz Partners platform, for merchants without technical resources.',
      stats: [['4,000', 'new stores joined in 2020', 'platform-wide'], ['3×', 'order volume in 2020', 'platform-wide']],
      problem: ['Joining Skroutz required technical know-how: XML feeds, organised product catalogues and digital infrastructure.', 'When Covid shut physical retail, thousands of small and medium shops needed to get online fast, and the existing tools weren’t built for them.'],
      roleText: ['Joined in March 2020 on the Core Product team, then moved to the Partners Product team, the merchant-facing platform for managing catalogues and orders.', 'There I worked on the manual upload project.'],
      approach: ['Moderated usability tests and user interviews uncovered the barriers for smaller shops and informed each design iteration.'],
      challenge: ['Every product category has its own attributes and logic: a coffee machine and a pair of running shoes have almost nothing in common. One flow had to feel simple and guided for any product, without losing category-specific flexibility.'],
      solution: ['Merchants search the Skroutz catalogue by product name, MPN, EAN or ISBN, select a match and add their availability, price and quantity.', 'If the product doesn’t exist, a three-step flow guides them through category, product information and pricing. No spreadsheets, no integrations.'],
      shots: [['skroutz-3.png', 'Manual product creation flow.'], ['skroutz-4.png', 'Product added successfully.']],
      // TODO(maria): measured results of the upload flow itself (merchants onboarded through it, products uploaded, error or onboarding-time reduction in numbers). The "reducing errors and onboarding time" claim comes from the About page and has no figures.
      results: ['Merchants without technical resources could add and manage their own products, alongside XML imports.', 'Streamlined uploading, reducing errors and onboarding time for merchants.'],
      contextLabel: 'platform-wide context, not the upload flow alone',
      context: ['In 2020, 4,000 new stores joined Skroutz and order volume tripled, many of them getting online for the first time. The upload flow was a key part of making that possible.', 'The platform’s GMV grew nearly 50% during the pandemic.']
      // TODO(maria): Skroutz next steps.
    },
    { slug: 'moving-doors', name: 'Mooving Doors', year: '2026', cat: 'Product Design', tl: '3 months', tools: 'Figma', img: 'moving-doors-1.png', photo: 'moving-doors-2.jpg',
      photoAlt: 'My Stays screen of the Mooving Doors app on a phone',
      type: 'Web app', role: 'Product Designer',
      // TODO(maria): Mooving Doors team: who you worked with (e.g. founder, developers, ops), so the team field and role section can name them.
      headline: 'Helping Mooving Doors tenants find everything about their stay in one place, built to cut support questions around move-in day.',
      summary: 'A tenant web app for furnished apartment stays: booking details, access info, payments and requests.',
      stats: [['5', 'stay states designed']],
      problem: ['A stay involves small, time-sensitive information: when to arrive, how to get in, what is due and when. Tenants end up searching emails and messages for it.', 'Each question to the support team costs time on both sides, especially around move-in day.'],
      roleText: ['Designed the Tenants’ app in Figma, covering the full set of states a stay moves through, plus the empty states in between.'],
      approach: ['The My Stays screen leads with what matters at that moment: check-in and access details the day before move-in, the next payment and the most-used actions during the stay.'],
      states: ['Pre-move-in', '24 hours before', 'Now staying', 'Ending soon', 'Past stays'],
      challenge: ['The same screen has to work for someone who has not moved in yet and for someone halfway through a long stay. The challenge was deciding what to show first in each state.'],
      solution: ['A tenant app built around the stay itself, with the home screen changing as the stay moves from moving in soon to now staying to ending soon.', 'Access details, Wi-Fi, booking details, a payment timeline and requests for issues or extensions are one tap away. Payments show the balance and timeline, with clear labels for paid, due now and upcoming.'],
      shots: [['moving-doors-3.png', 'My Stays before move-in, and booking details.'], ['moving-doors-4.png', 'Payment timeline and balance.']],
      // Expected, not measured. TODO(maria): any measured results for Mooving Doors (support tickets, time to find access info, payment on time rate), then replace these.
      resultsTitle: 'Expected impact',
      results: ['Fewer support questions around move-in day, with check-in and access details one tap away.', 'Less searching through emails and messages for time-sensitive stay information.']
      // TODO(maria): Mooving Doors next steps (launch plan, what is still to design).
    },
    { slug: 'workable', name: 'Workable', year: '2022', cat: 'Product Design', tools: 'Figma, Jira, Usertesting.com', tl: '6 months', img: 'workable-1.png', photo: 'workable-2.jpg',
      photoAlt: 'Workable mobile job description editor on a phone beside a laptop',
      type: 'Android & iOS apps', role: 'Product Designer',
      // TODO(maria): Workable team: who you worked with on the mobile apps (PM, engineers, other designers).
      headline: 'Helping Workable recruiters post jobs from anywhere by bringing job post creation to iOS and Android for the first time.',
      summary: 'End-to-end job post creation, editing and publishing on iOS and Android, previously desktop-only.',
      stats: [['30,000+', 'companies on the platform', 'company'], ['100+', 'countries', 'company']],
      problem: ['Recruiters don’t sit at a desk all day, but creating and editing job posts was desktop-only.', 'Users had been asking for mobile access for a long time.'],
      roleText: ['Joined in January 2022 as the dedicated product designer for the native iOS and Android apps.', 'Job post creation was the centrepiece of my time there: a core recruiter workflow that had never existed on mobile, designed from scratch.'],
      approach: ['Unmoderated usability tests via UserTesting.com validated the flow before it shipped, so iterations followed real user behaviour rather than assumptions.'],
      challenge: ['Translating a form-heavy desktop workflow into a native mobile experience without losing functionality or overwhelming someone in the middle of their day, inside an established design system that had to be respected, not reinvented.'],
      solution: ['The full desktop capability (title, description, requirements, screening questions) rebuilt for native mobile.', 'Every interaction is designed for speed and clarity, since recruiters use it in moments between other tasks.'],
      shots: [['workable-3.png', 'Text editor'], ['workable-4.png', 'Job post creation, publish status.']],
      // TODO(maria): measured results for Workable mobile job posts (share of posts created on mobile, completion rate, time to publish, usability test findings).
      results: ['Recruiters can create, edit and publish job posts from iOS and Android, a workflow that was previously desktop-only.'],
      context: ['Workable is trusted by 30,000+ companies across 100+ countries, with $85M raised and $69.5M in annual revenue.']
      // TODO(maria): Workable next steps.
    },
    { slug: 'prosperty', name: 'Prosperty', year: '2024', cat: 'UI/UX', tl: '2 months', tools: 'Figma', img: 'prosperty-1.png', photo: 'prosperty-2.jpg',
      photoAlt: 'Prosperty marketability reporting start page on a tablet',
      type: 'Web', role: 'UI/UX Designer', team: 'Prosperty’s product team',
      headline: 'Helping Prosperty give buyers in Greece and Cyprus a tailored marketability report in seconds.',
      summary: 'A web tool that turns a location or property into a tailored real estate marketability report.',
      stats: [['Seconds', 'to a tailored report'], ['500,000+', 'monthly users on the platform', 'company'], ['€900M+', 'property portfolio managed', 'company']],
      problem: ['Buying property in Greece is a leap of faith: data on neighbourhoods, market trends and pricing is scattered, unreliable or unavailable.', 'Without clear information, buyers stall, second-guess and often walk away from purchases they would otherwise have made.'],
      roleText: ['A two-month contract, June to July 2024, working directly with Prosperty’s product team to design a new feature end to end.', 'Designed the full flow, from the input page where users define their search to the results where complex market data becomes something anyone can act on.'],
      // TODO(maria): Prosperty approach: how you got to the design (research, stakeholder workshops, tests, iterations). Nothing is published about it yet.
      challenge: ['Data visualisation is hard to get right: too much overwhelms, too little loses credibility. The results page had to be dense enough for investment decisions without requiring users to already understand the market.'],
      solution: ['Users enter a location or a specific property and get a tailored marketability report: demographics, land use, market highlights, pricing trends and price per square metre by floor and property type.', 'Clear, accessible data that turns uncertainty into confidence.'],
      shots: [['prosperty-3.png', 'Marketability report output'], ['prosperty-4.png', 'Marketability reporting input']],
      // TODO(maria): design-attributable results for Prosperty (adoption, reports generated, feedback, whether it shipped). Only the speed claim below is published.
      results: ['What used to take a broker, a consultant and weeks of back-and-forth is available in seconds.'],
      context: ['Prosperty manages over €900M in active property portfolio and serves 500,000+ monthly users. One of Greece’s most funded proptech companies, with €9.9M raised.']
      // TODO(maria): Prosperty next steps.
    }
  ];

  // intrinsic sizes, so the browser reserves space before an image loads
  var SIZES = {'about-page.png': [1323,1874], 'about.png': [989,793], 'billys-1.png': [3039,1890], 'billys-2.jpg': [4000,2668], 'billys-3.png': [3039,1890], 'dion-1.png': [2026,1260], 'dion-2.png': [2913,2150], 'dion-3.png': [2026,1260], 'dion-4.png': [2026,1260], 'dion-6.png': [2000,1245], 'moving-doors-1.png': [2026,1260], 'moving-doors-2.jpg': [1816,1211], 'moving-doors-3.png': [2026,1260], 'moving-doors-4.png': [2026,1260], 'prosperty-1.png': [2026,1260], 'prosperty-2.jpg': [6000,4000], 'prosperty-3.png': [2026,1260], 'prosperty-4.png': [2026,1260], 'skroutz-1.png': [2026,1260], 'skroutz-2.jpg': [3000,2000], 'skroutz-3.png': [2026,1260], 'skroutz-4.png': [2026,1260], 'workable-1.png': [2026,1260], 'workable-2.jpg': [6000,4000], 'workable-3.png': [2026,1260], 'workable-4.png': [2026,1260]};

  var PAGES = {
    home: { path: '/', title: 'Maria Keleki · Product designer', description: 'Maria Keleki is a product designer with 8 years of experience in mobile apps and SaaS products, based in Athens.', ogDescription: 'Product design with the structure of architecture and the instincts of a gamer.' },
    projects: { path: '/projects', title: 'Projects · Maria Keleki', description: 'Product design case studies by Maria Keleki: Dion, Billys, Skroutz, Mooving Doors, Workable and Prosperty.' },
    about: { path: '/about', title: 'About · Maria Keleki', description: 'Maria Keleki designs products and thinks in systems, with 8 years of experience across a social app, proptech, building management, hiring tools, a marketplace and a mobile game.' },
    contact: { path: '/contact', title: 'Contact · Maria Keleki', description: 'Get in touch with Maria Keleki, a product designer based in Athens.' }
  };

  // title, description, canonical URL and share image for a route ('home', 'projects', 'about', 'contact') or a project ('detail')
  function pageMeta(route, p) {
    var m;
    if (route === 'detail') {
      var d = SIZES[p.img];
      m = { path: '/work/' + p.slug, title: p.name + ' case study · Maria Keleki', description: p.headline, type: 'article', image: '/assets/' + p.img, size: d, imageAlt: p.name + ' screens' };
    } else {
      var pg = PAGES[route];
      m = { path: pg.path, title: pg.title, description: pg.description, ogDescription: pg.ogDescription, type: 'website', image: SITE.ogImage, size: SITE.ogSize, imageAlt: 'Maria Keleki, product designer' };
    }
    m.url = SITE.url + m.path;
    m.image = SITE.url + m.image;
    return m;
  }

  var api = { SITE: SITE, PROJECTS: PROJECTS, SIZES: SIZES, PAGES: PAGES, pageMeta: pageMeta };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PORTFOLIO = api;
})(this);
