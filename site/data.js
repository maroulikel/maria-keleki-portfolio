(function (root) {
  'use strict';

  // Content and metadata shared by the browser app (app.js) and the static page generator (scripts/build-static.mjs).
  var SITE = { url: 'https://mariakeleki.com', name: 'Maria Keleki', ogImage: '/assets/og-image.png', ogSize: [1024, 599] };

  // Case study data. Optional fields (heroComp [a video mockup in place of the key image], companySize, stats, approach, decisions, states, workflow, results, context, nextSteps) render only when present.
  // stats: [value, label, scopeTag?]; a scopeTag marks a caveat or a company-level figure rather than a plain result of the design work.
  // Text may use **bold** for key numbers. decisions: [[title, [paragraphs]]]. nextStepsTitle overrides the "Next steps" heading. workflow: [paragraphs] with workflowTitle and workflowImages: [[file, caption, alt?]].
  // Copy rule: only facts that are already published on the site or supplied by Maria. Anything missing is a TODO(maria) and renders nothing.
  // Order matters: the home page features the first three, and 'next project' follows this order.
  var PROJECTS = [
    { slug: 'dion', name: 'Dion', year: '2024-2026', cat: 'Product & Design', tl: '2 years 2 months', img: 'dion-1.png',
      type: 'iOS app', role: 'Product & Founding Designer',
      companySize: '10 to 20 people',
      headline: 'From zero to 100k+ drinks sent across 5 cities in under 2 years.',
      summary: 'An invite-only iOS app where members send a prepaid drink that the recipient redeems at a curated venue.',
      statsNote: 'Figures as of September 2026.',
      stats: [['60k+', 'applications'], ['30k+', 'active members'], ['100k+', 'drinks sent'], ['5', 'cities'], ['$2M', 'raised at a $20M valuation', 'Summer 2025']],
      problem: ['Social platforms optimize for engagement, not connection: more follows, messages and notifications, while meaningful relationships get harder to form.', 'A like or a message costs nothing, so it carries no intent, and the gap between online interaction and real-life connection keeps growing. Nothing in the market was built to close it.'],
      roleText: ['I joined in **July 2024**, before launch, as Product & Founding Designer. The MVP was already built and launched a month later.', 'I led product and design, working directly with the founders and the CTO.', 'I mentored **2** junior designers through regular design reviews and pairing, with lots of feedback and questions on their product decisions, pushing them to take ownership.'],
      approach: ['Everything we built was a way to **verify the product’s market fit** and adjust until we actually found it. We shipped early, watched how people really behaved, and cut what didn’t earn its place.', 'Most feature requests came straight from the founders’ and city managers’ conversations with users, alongside input from investors and support tickets.', 'I tracked session recordings, which surfaced bugs and interesting behaviors, and shared what I learned with the team, so we could form a more complete picture of what we had in our hands.', 'After solid user acquisition, we focused much more on data. I worked closely with our data analyst to understand how members behaved and to better define product priorities.'],
      decisions: [
        ['Circles: shipped, measured, moved on', ['Circles were closed communities, like members clubs or city groups such as backgammon or city running, where people join with the admin’s approval. The founders and community managers strongly believed in them.', 'We shipped an MVP and kept improving it, including major enhancements, while it ran for **3-4 months**. We still saw low joins and very low drink conversion from people in circles.', 'Once the data was in, I pushed hard to drop them, and we moved on.']],
        ['Payments: from venue partnerships to virtual cards', ['Venue partnerships became a major bottleneck for scaling and operations, so we partnered with a card provider instead: each member gets a virtual card, topped up with the value of the drink at redemption.', 'Together with the team, I worked out how the new redemption would work, based on the provider’s guidelines and restrictions. Venues are now a curated list, handpicked by Dion for the community’s standards.']]
      ],
      challenge: ['Leading product with no PM meant making consequential decisions before the picture was clear: prioritizing features, aligning engineering around a shifting roadmap and keeping quality high under pressure.', 'I worked in a lot of ambiguity, defining the problem first and understanding what led the founders to certain decisions.'],
      solution: ['Instead of likes, swipes or DMs, members start a connection by sending a prepaid drink.', 'A drink adds the intent a message lacks: a small act of generosity that moves the conversation off the screen.', 'There are two kinds of drink. One is just for the receiver, who redeems it at a curated venue on their own terms. The other comes from the “grab a drink together” feature and is redeemed when both people meet up.', 'I was the only designer for **more than a year**, so I designed the whole app, from scratch or as improvements: signup and onboarding, the feed, sending and redeeming drinks, chats, profile and payments.'],
      shots: [['dion-3.png', 'Drinks Tab: Pending drinks awaiting acceptance & drinks ready to enjoy & Drink details screen.', 'composition:drinks'], ['dion-4.png', 'Map discovery and the Explore tab.', 'composition:explore']],
      workflowTitle: 'Ways of working',
      workflow: ['I built the product backlog from scratch in Notion, defined the product-engineering workflow with the lead engineer and kept both maintained.', 'I used Claude for research and brainstorming, and to write and update the detailed product specs straight in Notion for the developers.', 'In Figma, I added annotations for anything that needed more detail, such as content, interactions and dev specs.', 'I also organized Figma, created and maintained all the source files, mirroring the live app, and built on the starting version of the design system.', 'QA on staging played an important role in making sure everything worked as expected.', 'Builds went out through TestFlight, with feature flags where needed, so we could test with team members and ambassadors first.'],
      workflowImages: [['/img/dion/product-backlog.webp', 'Product backlog in Notion, from Specs & Design in progress through Ready for development and On staging to Done / Live.', 'Notion product backlog board with columns from Specs & Design in progress to Ready for development, On staging and Done / Live'], ['dion-6.png', 'Handoff-ready screens with layered annotations: interaction flows, content constraints, positional rules, and edge cases. Designed to give engineers clarity and reduce back-and-forth.', '', 'zoom']],
      results: ['**90%** of approved members who completed onboarding have sent at least 1 drink, with a **70%** unlock rate: a recipient accepts a drink by replying to the sender’s message.', 'The card-provider model made launching in **3** more cities easier, with less operations work, for **5** main cities in total. It also supported **4** summer pop-up cities on top of those.', 'City managers who asked users for feedback got very enthusiastic responses to the experience, and users also texted our founders directly to say so.']
    },
    { slug: 'moving-doors', heroComp: 'modo', name: 'Mooving Doors', year: '2026', cat: 'Product Design', tl: '2 months', img: 'moving-doors-1.png',
      type: 'Web app', role: 'Product Designer',
      companySize: '~40 people',
      headline: 'One app for the whole stay, launching November 2026.',
      summary: 'A tenant web app for long-term stays: booking details, access info, payments and requests.',
      problem: ['A stay involves small, time-sensitive information: when to arrive, how to get in, what is due and when. Tenants end up searching emails and messages for it.', 'Each question to the support team costs time on both sides, especially around move-in day.'],
      roleText: ['I worked with Mooving Doors as an external collaborator. Their main product was already live, and the tenants’ app is a new product.', 'I worked alongside the product team and designed the app in Figma, covering every state a stay moves through.'],
      approach: ['A stay is not one moment but several, and what a tenant needs changes with each. So instead of one fixed screen, I designed every state around what the tenant needs right then, and the My Stays screen leads with that.', 'The day before move-in, it is how to get in, so the screen leads with check-in and access details. During the stay, it is what is due next and the most-used actions, like reporting an issue or requesting an extension, so it surfaces the next payment and those actions.', 'Showing the right thing first means tenants do not have to search emails and messages for it, which should also cut support questions around move-in day.'],
      states: ['Pre-move-in', '24 hours before', 'Now staying', 'Ending soon', 'Past stays'],
      challenge: ['The same screen has to work for someone who has not moved in yet and for someone halfway through a long stay. The challenge was deciding what to show first in each state.', 'That made it an information architecture problem: organizing access details, booking details, payments and requests so each state shows the right ones first and keeps the rest one tap away.'],
      solution: ['A tenant app built around the stay itself, with the home screen changing as the stay moves from moving in soon to now staying to ending soon.', 'Access details, Wi-Fi, booking details, a payment timeline and requests for issues or extensions are one tap away. Payments show the balance and timeline, with clear labels for paid, due now and upcoming.', 'Requests cover every request type, such as cleaning and housekeeping, issue reports, booking cancelation and general inquiries. Each one asks for all the details we need up front, to cut the back and forth between tenants and the team.'],
      shots: [['moving-doors-3.png', 'My Stays before move-in, and booking details.', 'composition:access'], ['moving-doors-4.png', 'Requests, and making a cleaning request.', 'composition:requests']],
      // Expected, not measured: there are no results yet.
      // TODO(maria): once the app has launched, replace the expected impact with measured results (support tickets about the stay, on-time payments, check-in).
      resultsTitle: 'Expected impact & next steps',
      results: ['The app launches in **November 2026** as a first version (MVP), so what follows are assumptions, not measured results.', 'We expect fewer support tickets with questions about the stay, more payments made on time and easier check-ins.', 'The data we will track to test these assumptions:', ['Support tickets about the stay', 'Support tickets about check-in', 'Whether payments are made on time', 'How tenants use the app'], 'There is no baseline yet, so we will compare with how things work today, and improve the app from what the data and the tickets show.']
    },
    { slug: 'billys', name: 'Billys', year: '2022-2024', cat: 'Product & Design', tl: '2 years', img: 'billys-1.png',
      type: 'Web', role: 'Founding Product Designer',
      companySize: '~10 people',
      headline: 'Around 80% of early adopters paid online, and every tested manager finished onboarding.',
      summary: 'A web platform for shared expenses, digital payments, building communications and financial reporting.',
      statsNote: 'Figures as of June 2024.',
      stats: [['3,000+', 'users'], ['250+', 'buildings'], ['€805k', 'first funding round', 'Feb 2023']],
      problem: ['Building management in Greece still runs on cash, paperwork and in-person visits.', 'Managers are buried in manual processes and legal obligations, so most hand it to management companies that are expensive and opaque to managers, owners and tenants alike.'],
      roleText: ['I joined in **August 2022** as the founding product designer, to revamp the whole platform from MVP to production-ready.', 'I worked directly with the CEO, CPO and CTO, and contributed to product strategy and roadmap prioritization.'],
      approach: ['Everything we did was a way to find out whether the timing was right for this product.', 'The MVP was built around the needs a couple of building companies shared: issuing shared expenses, collecting payments without being there, and sending reminders about dues. I revamped the whole platform from there, to make it production-ready.', ['Interviews and usability tests with building managers', 'I moderated every session myself, online. Each one combined a user interview with a usability test, with building managers from companies and independent managers, testing the onboarding.'], ['Issues caught in testing', 'Important issues in how heating bills are split between apartments, one of the most complicated areas. Based on our findings, we iterated on the flow and launched.'], ['Features users asked for', 'We added the features users requested, like sending individual reminders, or adding a bill that a tenant paid: its amount goes into the shared bill but comes off what that tenant has to pay. We kept improving the product constantly.']],
      workflowTitle: 'Ways of working',
      workflow: ['I tracked user behavior with Hotjar recordings and heatmaps, which showed how managers and tenants really used the product.', 'QA played an important role in making sure everything worked as expected.'],
      challenge: ['In a market of cash, paper and distrust of digital tools, the product had to earn trust before it could change behavior. Every feature had to be simpler than the manual process it replaced, or it wouldn’t get used.'],
      solution: ['Billys puts shared expenses, digital payments, building communications and financial reporting in one place, replacing manual back-and-forth with automated workflows.', 'Managers log expenses, send notifications and collect payments. Owners see where their money goes. Tenants get charges digitally and pay without showing up in person.', 'That brings transparency to all financial matters in every building, for managers, owners and tenants alike.'],
      shots: [['billys-3.png', 'Building details and shared expenses issued.']],
      results: [['**All** managers in the tests completed onboarding', 'Around **80%** of tenants and owners paid online'], 'Our users were early adopters, including some more tech-savvy managers and tenants.', 'The need was there for sure, but the market was not fully mature: tenants took longer to switch, as many of them were older and not used to technology.', 'Scaling was slow, as operations were heavy and building management decisions are taken by a vote of all the owners.']
      // TODO(maria): Billys next steps / what you were working on.
    },
    { slug: 'skroutz', name: 'Skroutz', year: '2020-2021', cat: 'Product Design', tl: '2 years', img: 'skroutz-1.png',
      type: 'Web', role: 'Product Designer',
      companySize: '~350 people',
      headline: 'Small merchants no longer need an XML feed to sell on Skroutz.',
      summary: 'A pandemic case study: a manual product upload flow within the Skroutz Partners platform, built during Covid-19 for merchants without technical resources.',
      stats: [['500+', 'small and medium businesses joined during the pandemic'], ['50%', 'GMV growth during the pandemic', 'platform-wide']],
      problem: ['Joining Skroutz required technical know-how: XML feeds, organized product catalogs and digital infrastructure.', 'When Covid shut physical retail, thousands of small and medium shops needed to get online fast, and the existing tools weren’t built for them.'],
      roleText: ['Skroutz was an established company, not a startup. I joined in **March 2020** on the Core Product team, then moved to the Partners Product team, the merchant-facing platform.', 'I worked in a product squad and owned the whole manual upload flow, end to end.'],
      approach: ['We started by designing an MVP to launch as a first version and build upon.', ['6 moderated usability tests', 'I created the Figma prototypes and a UX research facilitator ran the sessions with merchants, while I observed silently, took notes on their behavior and supported the facilitator with questions.'], ['Key finding from the tests', '**4 of 6** merchants could not see important details on the success screen without scrolling, so it was clear we had to redesign that screen.'], ['Wider feedback', 'Merchants were very willing to share their experience with the Skroutz B2B platform so far, including their problems and needs around SKUs and order management, so we could cover them.']],
      challenge: ['Every product category has its own attributes and logic: a coffee machine and a pair of running shoes have almost nothing in common. One flow had to feel simple and guided for any product, without losing category-specific flexibility.'],
      solution: ['Merchants search the Skroutz catalog by product name, MPN, EAN or ISBN, select a match and add their availability, price and quantity.', 'If the product doesn’t exist, a three-step flow guides them through category, product information and pricing. No spreadsheets, no integrations.'],
      shots: [['skroutz-3.png', 'Manual product creation flow.'], ['skroutz-4.png', 'Product added successfully.']],
      // TODO(maria): the thousands-of-SKUs line below is from memory. Replace it with the real number of SKUs created through the manual flow, and the period, if you ever find it.
      results: ['**500+** small and medium businesses joined during the pandemic.', 'Merchants previously needed an XML feed to appear on the marketplace. The manual flow removed that barrier for small and medium merchants, who were less mature technically.', 'The flow had great appeal, and merchants soon uploaded thousands of SKUs through it.']
      // TODO(maria): Skroutz next steps.
    },
    { slug: 'prosperty', heroComp: 'prosperty', name: 'Prosperty', year: '2024', cat: 'UI/UX', tl: '2 months', img: 'prosperty-1.png',
      type: 'Web', role: 'UI/UX Designer',
      headline: 'An MVP to test the need for property marketability reports.',
      summary: 'A web tool that turns a location or property into a tailored real estate marketability report.',
      problem: ['Buying property in Greece is a leap of faith: data on neighborhoods, market trends and pricing is scattered, unreliable or unavailable.', 'Without clear information, buyers stall, second-guess and often walk away from purchases they would otherwise have made.'],
      roleText: ['This was a **two-month** external collaboration in June and July 2024. I worked with the product manager, outside the development team.', 'I designed everything from scratch, from the input page to the results, as a sub-product of the main platform.'],
      approach: ['I reused Prosperty’s existing colors and text styles and extended them for data visualization.', 'There was no testing: the company built the MVP to validate the need.'],
      challenge: ['The hardest part was grouping and structuring the data, and choosing the right visual in some cases. Too much data overwhelms and too little loses credibility.'],
      solution: ['Users enter a location or a specific property and get a tailored marketability report: demographics, land use, market highlights, pricing trends and price per square meter by floor and property type.', 'Clear, accessible data that turns uncertainty into confidence.'],
      shots: [['prosperty-3.png', 'Marketability report output'], ['prosperty-4.png', 'Marketability reporting input']]
      // TODO(maria): whether the Prosperty MVP launched and any results. Nothing is claimed about a launch until you confirm.
      // TODO(maria): Prosperty next steps.
    },
    { slug: 'workable', name: 'Workable', year: '2022', cat: 'Product Design', tl: '6 months', img: '/img/workable/workable-1.png',
      type: 'Android & iOS apps', role: 'Product Designer',
      companySize: '~400 people',
      headline: 'Recruiters can now post jobs from their phone, a first for Workable.',
      summary: 'End-to-end job post creation, editing and publishing on iOS and Android, previously desktop-only.',
      problem: ['Recruiters don’t sit at a desk all day, but creating and editing job posts was desktop-only.', 'Users had been asking for mobile access for a long time.'],
      roleText: ['I joined in **January 2022** as the dedicated product designer for the native iOS and Android apps.', 'I worked in a product squad and owned the whole mobile flow, adapting the existing desktop flow end to end.'],
      approach: [
        ['Break down the desktop flow', 'I started by going through the existing desktop flow step by step: every field, every rule and every dependency between them. I needed to understand what the flow really asks of a recruiter before deciding what to keep, merge or move.'],
        ['Think about the mobile context', 'I looked at what changes on a phone: a small screen, one hand, a keyboard covering half of it, and short moments between other tasks. I listed the problems and needs a recruiter would have there, and checked each desktop step against them.'],
        ['Design for editing first', 'I expected recruiters to edit existing posts on their phone more often than to write new ones from scratch. So editing became the everyday case: quick changes to a single section, without walking through the whole flow again. Creation stayed complete, but never at the expense of editing.'],
        ['Test with real users', '**20** users took unmoderated usability tests on UserTesting.com. The findings were fine, with no major problems.']
      ],
      challenge: ['Translating a form-heavy desktop workflow into a native mobile experience without losing functionality or overwhelming someone in the middle of their day, inside an established design system that had to be respected, not reinvented.'],
      solution: ['The full desktop capability (title, description, requirements, screening questions) rebuilt for native mobile.', 'Every interaction is designed for speed and clarity, since recruiters use it in moments between other tasks.'],
      shots: [['/img/workable/workable-3.png', 'Text editor'], ['/img/workable/workable-4.png', 'Job post creation, publish status.']],
      // TODO(maria): measured results for Workable mobile job posts (share of posts created on mobile, completion rate, time to publish). The section stays hidden until there are numbers; the line removed was: 'Recruiters can create, edit and publish job posts from iOS and Android, a workflow that was previously desktop-only.'
      // TODO(maria): Workable next steps.
    }
  ];

  // intrinsic sizes, so the browser reserves space before an image loads
  var SIZES = {'/img/dion/product-backlog.webp': [2000,945], 'about-page.png': [1323,1874], 'about.png': [989,793], 'billys-1.png': [3039,1890], 'billys-2.jpg': [4000,2668], 'billys-3.png': [3039,1890], 'dion-1.png': [2026,1260], 'dion-2.png': [2913,2150], 'dion-3.png': [2026,1260], 'dion-4.png': [2026,1260], 'dion-6.png': [2000,1245], 'moving-doors-1.png': [2026,1260], 'moving-doors-2.jpg': [1816,1211], 'moving-doors-3.png': [2026,1260], 'moving-doors-4.png': [2026,1260], 'prosperty-1.png': [2026,1260], 'prosperty-2.jpg': [6000,4000], 'prosperty-3.png': [2026,1260], 'prosperty-4.png': [2026,1260], 'skroutz-1.png': [2026,1260], 'skroutz-2.jpg': [3000,2000], 'skroutz-3.png': [2026,1260], 'skroutz-4.png': [2026,1260], 'workable-1.png': [2026,1260], 'workable-2.jpg': [6000,4000], 'workable-3.png': [2026,1260], 'workable-4.png': [2026,1260]};

  var PAGES = {
    home: { path: '/', title: 'Maria Keleki · Product designer', description: 'Maria Keleki is a product designer with 8 years of experience in mobile apps and SaaS products, based in Athens.', ogDescription: 'Product design with the structure of architecture and the instincts of a gamer.' },
    projects: { path: '/projects', title: 'Projects · Maria Keleki', description: 'Product design case studies by Maria Keleki: Dion, Billys, Skroutz, Mooving Doors, Workable and Prosperty.' },
    about: { path: '/about', title: 'About · Maria Keleki', description: 'Maria Keleki designs products and thinks in systems, with 8 years of experience across a social app, proptech, building management, hiring tools, a marketplace and a mobile game.' },
    contact: { path: '/contact', title: 'Contact · Maria Keleki', description: 'Get in touch with Maria Keleki, a product designer based in Athens.' }
  };

  // title, description, canonical URL and share image for a route ('home', 'projects', 'about', 'contact') or a project ('detail')
  // Workable screens with the two phones aligned (new files, site/assets is left as it was)
  ['1', '3', '4'].forEach(function (n) { SIZES['/img/workable/workable-' + n + '.png'] = [2026, 1260]; });

  function pageMeta(route, p) {
    var m;
    if (route === 'detail') {
      var d = SIZES[p.img];
      m = { path: '/work/' + p.slug, title: p.name + ' case study · Maria Keleki', description: p.headline, type: 'article', image: p.img.charAt(0) === '/' ? p.img : '/assets/' + p.img, size: d, imageAlt: p.name + ' screens' };
    } else {
      var pg = PAGES[route];
      m = { path: pg.path, title: pg.title, description: pg.description, ogDescription: pg.ogDescription, type: 'website', image: SITE.ogImage, size: SITE.ogSize, imageAlt: 'Maria Keleki, product designer' };
    }
    m.url = SITE.url + m.path;
    m.image = SITE.url + m.image;
    return m;
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  // escaped text where **key numbers** become <strong>
  function rich(s) { return esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>'); }

  // results text: a string is a paragraph, an array of strings is a short bullet list
  function richList(items, cls) {
    return items.map(function (t) {
      return Array.isArray(t) ? '<ul class="t-list ' + cls + '">' + t.map(function (x) { return '<li>' + rich(x) + '</li>'; }).join('') + '</ul>' : '<p class="' + cls + '">' + rich(t) + '</p>';
    }).join('');
  }
  var api = { richList: richList, rich: rich, SITE: SITE, PROJECTS: PROJECTS, SIZES: SIZES, PAGES: PAGES, pageMeta: pageMeta };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.PORTFOLIO = api;
})(this);
