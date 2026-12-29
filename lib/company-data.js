/* =============================================================================
   Copy for the company pages: /about, /contact, /work, /work/ingenium, /faq,
   the service-area hub at /software-developers, and one page per city at
   /software-developers/<city>.

   Same rule as the rest of the site: nothing here is invented. Every project is
   live or in an app store, no result is claimed that was not measured, and no
   office address or visiting hours are given, because the Google Business
   Profile lists Darsh as a service-area business without one.

   Writing style: American spelling, short sentences, no em dashes. Never state
   prices, team size, years in business, support terms or timelines here.

   -----------------------------------------------------------------------------
   ADDING A CITY

   Search engines penalize sets of pages that only swap the place name. Have
   something true to say that would be wrong anywhere else, or do not add it.

     1. Append an entry to `cities`:
          slug             URL segment. Never change one that is already live.
          name             City name.
          seoTitle         Ends with " | Darsh", 62 characters at most.
          metaDescription  120 to 158 characters.
          h1, lede         Lead with what we build most for that city.
          sections[]       { title, body: [paragraphs], link?: { href, label } }
          services[]       3 or 4 slugs from lib/services-data.js.
          industries[]     Exactly 3 of { name, body }.
          faqs[]           4 of { q, a }, not used on any other page.
        `path`, `crumb`, `type` and `eyebrow` are filled in for you. `seoTitle`
        and `h1` have a plain default if you leave them out.
     2. Check every local fact against the city, the county or an encyclopedia.
     3. Add the city to the Google Business Profile, to LOCAL.areas in
        lib/seo.js, and to the "where" answers in `region`, `pages.about` and
        `faqGroups` below.

   ADDING A PROJECT

   Append to `projects`. It appears only while a CMS work card links to it:
          id            Anchor on /work.
          matchUrl      Part of the card's URL. The name, link and tags come from
                        the card, so they match the homepage.
          reviewRole    Optional. Finds the client's own approved review.
          kindLabel     What it is, in a few words.
          features[]    3 to 6 short items you can point to in the product.
          technologies  Optional. Only what is known for certain.
          caseStudy     Optional. Copy for a page of its own at /work/<id>.

   ADDING A QUESTION TO /faq

   Append { q, a, link?: { href, label } } to a group in `faqGroups`. Answer in the first sentence, and
   do not repeat an answer that already appears on a city or service page.
   ============================================================================= */

export const projects = [
  {
    id: 'infinite-comfort',
    matchUrl: 'infinitecomfortllc.com',
    image: '/images/work-infinite.webp',
    place: 'Central Indiana',
    kindLabel: 'HVAC company website and admin dashboard',
    need: 'An HVAC company has two very different visitors: someone with no heat tonight, and someone comparing quotes for a new system. The site had to serve both.',
    built: [
      'The website covers everything the company does: AC repair and installation, heating, ductwork, indoor air quality, maintenance plans and commercial work. It also names the towns they serve, so a homeowner knows right away whether to call.',
      'Emergency service comes first. The maintenance plan is explained as its own offer, financing sits next to system replacement, and licensing and certifications appear where a homeowner is deciding.',
    ],
    features: [
      'Emergency service up front',
      'Service pages and named service area',
      'Maintenance plan offer',
      'Financing beside system replacement',
      'Admin dashboard for content, prices and photos',
    ],
    now: 'Live. The owner updates content, services, pricing and photos from the admin dashboard.',
    reviewRole: 'infinite comfort',
    more: { href: '/industries/hvac', label: 'How we build for HVAC companies' },
  },
  {
    id: 'yafa-golden-coffee',
    matchUrl: 'yafagoldencoffeeusa.com',
    image: '/images/work-yafa.webp',
    place: 'Noblesville, Indiana',
    kindLabel: 'Online store and pickup ordering',
    need: 'Yafa is a coffee house that also caters, sells wholesale and takes franchise inquiries. One menu page could not do all of that.',
    built: [
      'We built an online storefront for the whole business: the drinks and pastry counter, single-origin beans from Yafa, and the story of where the coffee comes from.',
      'Regulars can order ahead and choose in-store or drive-thru pickup. Catering, wholesale and franchise customers each have a path of their own, so nobody has to explain themselves in a general contact form.',
    ],
    features: [
      'Product catalog and checkout',
      'Order ahead for pickup',
      'In-store or drive-thru choice',
      'Separate catering, wholesale and franchise paths',
    ],
    now: 'Live, with online ordering for pickup.',
    more: { href: '/industries/coffee-shops', label: 'How we build for coffee shops' },
  },
  {
    id: 'yasin-studio',
    matchUrl: 'yasin-studios.com',
    image: '/images/work-yasin.webp',
    kindLabel: 'Studio portfolio and inquiry form',
    need: 'A photography and video studio needs its work to be seen, and needs inquiries to arrive with enough detail to quote from.',
    built: [
      'The site is organized around the two things the studio sells: event coverage and video production. The gallery mixes video and stills, because clients hire them for both.',
      'The inquiry form asks for the preferred date and time, the location and the details of the shoot. The person who sent it then gets a confirmation by email.',
    ],
    features: [
      'Mixed photo and video gallery',
      'Separate event and video production offers',
      'Inquiry form with date, time and location',
      'Automatic email confirmation',
    ],
    now: 'Live.',
    more: { href: '/industries/photography', label: 'How we build for photographers' },
  },
  {
    id: 'ingenium',
    matchUrl: 'ingeniumpros.com',
    image: '/images/work-ingeniumpros.webp',
    kindLabel: 'Freelance marketplace, web and mobile apps',
    need: 'Companies need engineers for specific projects, and freelance engineers need a dependable way to find that work and get paid for it.',
    built: [
      'Ingenium is a freelance marketplace for engineering work, on the web and as an app for iPhone and Android. One account works both ways: people can hire, offer their services, or do both.',
      'Clients post jobs and review proposals. Work is paid by milestone or by tracked hour. Chat, contracts and invoices sit in the same place as the job.',
    ],
    features: [
      'Job posts, proposals and contracts',
      'One account for hiring and freelancing',
      'Milestone and hourly billing',
      'Time tracking with weekly invoices',
      'Messaging and video calls',
      'Card payments and payouts',
    ],
    technologies: ['iOS', 'Android', 'Stripe'],
    now: 'Live on the web, in the App Store and on Google Play.',
    more: { href: '/work/ingenium', label: 'Read the full Ingenium case study' },
    caseStudy: {
      path: '/work/ingenium',
      crumb: 'Ingenium',
      seoTitle: 'Ingenium: Freelance Marketplace Case Study | Darsh',
      metaDescription:
        'Ingenium is an engineering freelance marketplace built by Darsh for web, iPhone and Android, with proposals, contracts, time tracking and Stripe payouts.',
      h1: 'Ingenium: a freelance marketplace on the web and on phones',
      lede: 'Ingenium connects companies with freelance engineers. Darsh built the web platform and the iPhone and Android apps that go with it.',
      sections: [
        {
          title: 'The problem it solves',
          body: [
            'Hiring a freelance engineer usually takes several tools: one to find the person, another to agree on terms, another to log hours and one more to pay. Each handoff is a place for a detail to get lost.',
            'Ingenium keeps the whole job together, from the first post to the final payment. It covers ten engineering disciplines, including software, electrical, mechanical and civil.',
          ],
        },
        {
          title: 'One account, two sides',
          body: [
            'A marketplace has two groups of users who need different screens. A client posts a job, compares proposals, or searches profiles and invites someone directly. A freelancer builds a profile with skills, experience and a portfolio, then applies to open jobs.',
            'Many people do both. On Ingenium they switch between a client profile and a freelancer profile without signing up twice.',
          ],
        },
        {
          title: 'From proposal to contract',
          body: [
            'When a freelancer accepts an offer, it becomes a contract with terms both sides agreed to. Each contract has its own message thread with file attachments, and either side can start a Google Meet call from the conversation.',
            'When the work is finished, both sides can rate each other. Members can also block or report someone from a profile or a chat.',
          ],
        },
        {
          title: 'How the money moves',
          body: [
            'Fixed-price work is split into milestones. The client funds a milestone before that stage begins, and the payment is released when the client accepts the work.',
            'Hourly work runs on a shared work diary. The freelancer logs time against tasks, both sides see the same total, and an invoice is created each week from those hours. Stripe handles card payments and payouts to the freelancer’s bank account.',
          ],
        },
        {
          title: 'On the web and on the phone',
          body: [
            'The full platform runs in a browser. The iPhone and Android apps use the same account, so someone can start a contract at a desk and answer a message from a job site. In the app, people can browse jobs, apply, chat, log hours and get notifications.',
            'You can open the website or install the app today and see how it works for yourself.',
          ],
        },
      ],
      faqs: [
        {
          q: 'What did Darsh build for Ingenium?',
          a: 'The web platform and the mobile apps for iPhone and Android. They cover job posts, proposals, contracts, messaging, time tracking, invoices and payments.',
        },
        {
          q: 'Where can I see Ingenium?',
          a: 'At ingeniumpros.com, in the App Store and on Google Play. The Google Play listing is under the name IngeniumPros.',
        },
        {
          q: 'Can Darsh build a marketplace for a different field?',
          a: 'Yes. The parts change with the field, but most marketplaces need the same core: two kinds of user, a way to match them, an agreement and a payment. We would start by working out which of those your users need first.',
        },
      ],
    },
  },
  {
    id: 'najah7',
    matchUrl: 'najah7.com',
    image: '/images/work-najah7.webp',
    kindLabel: 'Arabic and English website with admin dashboard',
    need: 'A marketing company working in Arabic and English needs both languages to read naturally, and needs to publish without calling a developer.',
    built: [
      'We designed the layouts right-to-left first, so the Arabic pages read as Arabic pages and the English ones follow their own direction.',
      'Images and video are tuned to load quickly. In the admin dashboard, editors with no technical background change content, services, pricing and photos themselves.',
    ],
    features: [
      'Arabic and English versions',
      'Right-to-left layouts',
      'Images and video tuned for speed',
      'Admin dashboard for non-technical editors',
    ],
    technologies: ['Next.js'],
    now: 'Live in both languages.',
    reviewRole: 'naja7',
    more: { href: '/services/admin-dashboards', label: 'About our admin dashboards' },
  },
  {
    id: 'bilisan-qawmihi',
    matchUrl: 'bilisanqawmihi',
    image: '/images/work-bilisan.webp',
    kindLabel: 'Class management web app',
    need: 'Running classes means keeping track of sessions, homework, exams and messages, which easily ends up spread over several tools.',
    built: ['We built one web platform where sessions, homework, exams and messages are managed together, so a class has a single place to look.'],
    features: ['Session management', 'Homework', 'Exams', 'Messages'],
    now: 'Live.',
    more: { href: '/services/client-portals', label: 'About our client portals' },
  },
];

/** Projects joined with their CMS work card and, where there is one, the client's review. */
export function resolveProjects(workCards = [], reviews = []) {
  return projects
    .map((project) => {
      const card = workCards.find((c) => String((c && c.url) || '').toLowerCase().includes(project.matchUrl));
      // Removing a card in the admin removes the project here too.
      if (!card) return null;
      const review = project.reviewRole
        ? reviews.find((r) => String((r && r.role) || '').toLowerCase().includes(project.reviewRole))
        : null;
      return {
        ...project,
        name: card.title,
        url: /^https?:\/\//i.test(card.url) ? card.url : `https://${card.url}`,
        tags: card.tags || [],
        image: (card.image && card.image.url) || project.image,
        review: review || null,
      };
    })
    .filter(Boolean);
}

export const pages = {
  about: {
    path: '/about',
    crumb: 'About',
    type: 'AboutPage',
    seoTitle: 'About Us: How We Work and What We Build | Darsh',
    metaDescription:
      'Darsh is a small custom software company in Fishers, Indiana. We build websites, apps, business systems and device firmware, and you own the source code.',
    eyebrow: 'About Darsh',
    h1: 'A small custom software company in Fishers',
    lede: 'Darsh designs and builds websites, mobile apps, business software and firmware. You work directly with the engineers who write it.',
    sections: [
      {
        title: 'What we do',
        body: [
          'We build the software a business runs on. That can be the website customers find, the app on their phone, the booking or ordering behind it, or the dashboard where your staff manage it all.',
          'We also build tools customers never see: stock tracking, job records, and automation that moves information between the programs you already use.',
        ],
      },
      {
        title: 'Software for hardware too',
        body: [
          'Darsh writes embedded software in C and C++ for sensors, controllers and connected products. If a device needs an app or a web dashboard, we can build that side as well, so one team understands both ends.',
        ],
      },
      {
        title: 'How we work',
        body: [
          'The people you talk to are the people building your software. There are no account managers in between.',
          'We agree on scope and cost before building starts. Then you get working pieces to try along the way, while changes are still easy to make.',
        ],
      },
      {
        title: 'What you own',
        body: [
          'You receive the source code and the documentation, so another developer could pick the project up later. Websites can come with an admin dashboard for changing text, photos, services and prices.',
        ],
      },
      {
        title: 'Where we are',
        body: [
          'We are based in Fishers, Indiana. We serve Fishers, Indianapolis, Carmel, Noblesville, Westfield, the rest of Hamilton County and Central Indiana.',
        ],
        link: { href: '/software-developers', label: 'See the areas we serve' },
      },
    ],
  },
  contact: {
    path: '/contact',
    crumb: 'Contact',
    type: 'ContactPage',
    seoTitle: 'Contact Our Software Developers in Fishers, IN | Darsh',
    metaDescription:
      'Contact Darsh in Fishers, Indiana about a website, app, inventory system or other custom software. Call or send a message. We reply within one business day.',
    eyebrow: 'Contact',
    h1: 'Talk to Darsh',
    lede: 'Tell us what you want built, or what is slowing you down today. A few plain sentences are enough. We reply within one business day.',
  },
  work: {
    path: '/work',
    crumb: 'Our work',
    type: 'CollectionPage',
    seoTitle: 'Our Work: Websites, Apps and Custom Software | Darsh',
    metaDescription:
      'See software built by Darsh: an HVAC website, a Noblesville coffee house store, a freelance marketplace with mobile apps, a class platform and more.',
    eyebrow: 'Case studies',
    h1: 'What we built, and why',
    lede: 'Every project here is live, so you can open it and judge for yourself. We do not publish performance numbers we have not measured.',
  },
  faq: {
    path: '/faq',
    crumb: 'FAQ',
    type: 'WebPage',
    seoTitle: 'Custom Software Questions, Answered | Darsh',
    metaDescription:
      'Straight answers about working with Darsh: where we are, what we build, what affects the cost, who owns the code, and how a software project starts.',
    eyebrow: 'FAQ',
    h1: 'Questions about custom software and Darsh',
    lede: 'Short answers to what people usually want to know before starting a project. If yours is missing, send it to us.',
  },
};

/** Questions on /faq, in the order they are shown. */
export const faqGroups = [
  {
    title: 'About Darsh',
    items: [
      {
        q: 'What is Darsh?',
        a: 'Darsh is a small custom software company in Fishers, Indiana. We design and build websites, web and mobile apps, internal business systems and the software that runs inside connected devices.',
      },
      {
        q: 'Which areas does Darsh serve?',
        a: 'We serve Hamilton County, including Fishers, Carmel, Noblesville and Westfield, along with Indianapolis and the rest of Central Indiana.',
      },
      {
        q: 'What has Darsh built so far?',
        a: 'Published projects include an HVAC company website, a coffee house store with pickup ordering, a studio site, a bilingual site, a class management platform and an engineering marketplace with phone apps. Each one is on our work page with a link to the live product.',
      },
    ],
  },
  {
    title: 'What we build',
    items: [
      {
        q: 'Can Darsh build custom inventory software?',
        a: 'Yes. We build inventory systems around your own items, locations and steps. Typical parts are stock counts, low-stock alerts, purchase orders, a history of who moved what, and reports your team can read without exporting a spreadsheet.',
        link: { href: '/services/inventory-management', label: 'See our custom inventory management software' },
      },
      {
        q: 'Can the software scan barcodes and QR codes?',
        a: 'Yes. Scanning can look up an item, record a stock change or check something in and out. We would first look at the labels you already have and where people will be standing when they scan, because that decides how the screens should work.',
      },
      {
        q: 'Do you build cloud dashboards?',
        a: 'Yes. A cloud dashboard opens in a browser, so the owner, the office and people in the field can see the same current information. Each person can have a login that shows only what they need.',
      },
      {
        q: 'Can you build a SaaS product or web app?',
        a: 'Yes. We build web apps with accounts, permissions, payments and an admin side. For a new product we suggest launching the one thing customers would pay for first, then adding to it once people are using it.',
      },
      {
        q: 'Do you make mobile apps for both iPhone and Android?',
        a: 'Yes. Ingenium, a marketplace app we built, is in the App Store and on Google Play. Some ideas work just as well as a website designed for phones, and we will say so if yours is one of them.',
      },
      {
        q: 'Do you write software for hardware?',
        a: 'Yes. We write firmware in C and C++ for sensors, controllers and connected products. We can also build the app or dashboard that shows what the device is reporting.',
      },
      {
        q: 'Can new software work with the tools we already have?',
        a: 'Often, yes. If a tool offers an API, new software can usually send information to it and read information back. If it does not, we look at other routes such as file exports. We check this before giving you a cost.',
      },
    ],
  },
  {
    title: 'Cost and ownership',
    items: [
      {
        q: 'How much does custom software cost?',
        a: 'It depends on the work involved. The main factors are the number of screens and user types, the systems it has to connect to, the state of any data being moved, and whether you need a website, phone apps or both. We agree on the scope and the cost with you before building.',
      },
      {
        q: 'Who owns the source code?',
        a: 'You do. The code and its documentation are handed over to you, and you are free to have someone else work on it.',
      },
    ],
  },
  {
    title: 'Working together',
    items: [
      {
        q: 'How does a project run?',
        a: 'In four steps. We learn the problem and agree on what success looks like. We design an early version you can look at. We build in small working pieces that you try as they are ready. Then we launch and hand over the code and documentation.',
      },
      {
        q: 'How quickly will I hear back?',
        a: 'Within one business day. Your message goes to the people who would do the work, so the first reply can deal with your actual question.',
      },
      {
        q: 'What do I need to have ready to start?',
        a: 'A short description of the problem and who has it. Screenshots, a sample spreadsheet or a sketch on paper all help. You do not need a written specification.',
      },
    ],
  },
];

export const CITIES_PATH = '/software-developers';

/** The hub at /software-developers. Same shape as a city, and links to all of them. */
export const region = {
  slug: '',
  path: CITIES_PATH,
  name: 'Hamilton County and Central Indiana',
  crumb: 'Areas we serve',
  type: 'CollectionPage',
  seoTitle: 'Software Developers in Hamilton County, IN | Darsh',
  metaDescription:
    'Darsh builds custom software for Hamilton County and Central Indiana, including Fishers, Carmel, Noblesville, Westfield and Indianapolis. Find your city.',
  eyebrow: 'Areas we serve',
  h1: 'Software developers for Hamilton County and Central Indiana',
  lede: 'Darsh is based in Fishers and builds custom software for companies across Hamilton County, Indianapolis and the rest of Central Indiana.',
  sections: [
    {
      title: 'How our service area works',
      body: [
        'We have one base, in Fishers, and we take on work throughout the area. The city pages describe the kinds of projects that suit each place. They do not mean we have an office in each one.',
        'Hamilton County sits directly north of Indianapolis. Besides its four cities, it includes the towns of Arcadia, Atlanta, Cicero and Sheridan. If your business is in one of those, or elsewhere in Central Indiana, the way we work is the same: same people, same process, same ownership of the finished code.',
      ],
    },
    {
      title: 'What Hamilton County companies can ask us for',
      body: [
        'Most projects fit one of three groups. Some are for customers: a website, a store, a booking page or a phone app. Some are for staff: stock counts, job records, approvals and reports. The rest are for connecting things, so an order or a form gets typed in once.',
        'You do not have to know which group yours is in. Describe the task that takes too long or goes wrong too often, and we can work back from there.',
      ],
    },
  ],
  services: ['custom-software-development', 'web-app-development', 'inventory-management', 'client-portals'],
  industries: [
    {
      name: 'Local shops and food businesses',
      body: 'Online stores, pickup orders and stock counts that agree with each other.',
    },
    {
      name: 'Home service companies',
      body: 'A clear service area, simple job requests and a schedule the crew can open on a phone.',
    },
    {
      name: 'New products',
      body: 'Web apps, phone apps and connected devices, from first prototype to launch.',
    },
  ],
  faqs: [
    {
      q: 'Do you work with companies outside Hamilton County?',
      a: 'Yes. Indianapolis and the rest of Central Indiana are part of our service area.',
    },
    {
      q: 'My town is not listed. Can I still contact you?',
      a: 'Yes. We only write a page when we have something specific to say about a place. Send us a message and tell us where you are.',
    },
    {
      q: 'Does Darsh have an office in every city listed?',
      a: 'No. Darsh is based in Fishers and serves the other cities from there.',
    },
  ],
};

export const cities = [
  {
    slug: 'fishers',
    name: 'Fishers',
    seoTitle: 'Software Developers in Fishers, Indiana | Darsh',
    metaDescription:
      'Darsh is a custom software company based in Fishers, Indiana. We build web and mobile apps, internal tools and firmware for startups and local businesses.',
    h1: 'Software developers in Fishers',
    lede: 'Darsh is based in Fishers. We build apps, websites, internal tools and device software for startups and established companies here.',
    sections: [
      {
        title: 'Our home city',
        body: [
          'Fishers is where we work, so hiring us means hiring a neighbor. You talk directly to the engineers writing your software, and the source code belongs to you when it is done.',
        ],
      },
      {
        title: 'Connected products, from the chip to the screen',
        body: [
          'Fishers helped launch the Indiana IoT Lab in 2018, a shared space for companies building connected devices. That kind of product needs two sets of skills. One is firmware: the code inside the device that reads a sensor or drives a motor. The other is the app or dashboard where a person sees the result.',
          'Darsh does both. That helps when a reading looks wrong and somebody has to work out whether the device, the connection or the screen is at fault.',
        ],
        link: { href: '/services/embedded-systems', label: 'About our embedded software work' },
      },
      {
        title: 'First versions for new companies',
        body: [
          'The city is also home to Launch Fishers, a coworking space for entrepreneurs that opened in 2012. Founders often have a strong idea and no technical partner.',
          'We suggest starting small. Choose the one job your product has to do, build a version people can use, and put it in front of real customers. What they do with it should decide what gets built next.',
        ],
      },
      {
        title: 'Systems for companies past the startup stage',
        body: [
          'A growing office often runs on a spreadsheet that only one person fully understands. We turn that into a proper tool with logins, a history of changes and rules that catch mistakes. The team keeps its way of working and loses the risk of a broken formula.',
        ],
      },
    ],
    services: ['embedded-systems', 'mobile-app-development', 'web-app-development', 'internal-software'],
    industries: [
      {
        name: 'Hardware startups',
        body: 'Firmware for a prototype, plus the app that lets a tester use it without an engineer in the room.',
      },
      {
        name: 'Software founders',
        body: 'A first release with sign-up, payments and an admin side, kept small enough to change quickly.',
      },
      {
        name: 'Life sciences suppliers',
        body: 'The city has set aside land for life sciences companies. For the firms that supply them, we can build order tracking, equipment records and internal request forms.',
      },
    ],
    faqs: [
      {
        q: 'Is Darsh really based in Fishers?',
        a: 'Yes. Fishers, Indiana is our home base, and we serve the surrounding cities from here.',
      },
      {
        q: 'I have an app idea but no technical co-founder. Can you help?',
        a: 'Yes. We start with a working session on who the app is for and what it must do. Then we make an early prototype, so you can test the idea before paying for the full product.',
      },
      {
        q: 'Can you write firmware for a prototype we already have?',
        a: 'Usually, yes. Tell us which processor or board it uses and what it should do, and share the schematic if you have one. We will tell you whether it is a good fit before you commit.',
      },
      {
        q: 'Our app was started by another developer. Can you finish it?',
        a: 'Sometimes. We need to read the existing code first. After that we can tell you honestly whether it makes more sense to continue with it or rebuild part of it.',
      },
    ],
  },
  {
    slug: 'indianapolis',
    name: 'Indianapolis',
    seoTitle: 'Custom Software Developers for Indianapolis | Darsh',
    metaDescription:
      'Darsh builds custom software for Indianapolis companies: dispatch schedules, dashboards, connected tools and websites. Based nearby in Fishers, Indiana.',
    h1: 'Custom software developers for Indianapolis',
    lede: 'We build the systems that keep Indianapolis companies coordinated: schedules, dashboards, connected tools and the website out front.',
    sections: [
      {
        title: 'Software for a city that moves goods',
        body: [
          'Logistics is a big part of the local economy. FedEx Express runs its National Hub here. Around the large carriers are many smaller firms that store, pack, deliver and repair.',
          'Their trouble usually starts at the handoffs. An order arrives by email, gets copied into one program, then retyped into another, and a driver calls to ask what changed. We build software that passes that information along once, with a record of when it moved and who touched it.',
        ],
        link: { href: '/services/process-automation', label: 'About connecting your tools' },
      },
      {
        title: 'Crews spread over a large metro',
        body: [
          'A contractor may have a morning job on the south side and an afternoon one far to the north. A shared schedule that shows location as well as time helps the office group nearby jobs together.',
          'Infinite Comfort, a central Indiana HVAC company, is one of our clients. Its website names the towns they serve and puts emergency service first, and the owner edits services and prices from a dashboard.',
        ],
        link: { href: '/work#infinite-comfort', label: 'Read the Infinite Comfort case study' },
      },
      {
        title: 'One screen for the morning meeting',
        body: [
          'Many managers begin the day by opening five programs to answer one question: are we on track? A dashboard can pull the few numbers that matter into a single page. We ask which decisions you make from those numbers, then show only what helps you make them.',
        ],
      },
    ],
    services: ['process-automation', 'admin-dashboards', 'contractor-software', 'inventory-management'],
    industries: [
      {
        name: 'Delivery and warehouse firms',
        body: 'Order status, pickup lists and proof of delivery in one place, so customer service can answer without calling a driver.',
      },
      {
        name: 'Contractors and repair companies',
        body: 'Job requests, technician schedules, estimates and invoices that share the same customer record.',
      },
      {
        name: 'Nonprofits and event teams',
        body: 'Registration pages, volunteer lists and follow-up emails that do not depend on one person’s inbox.',
      },
    ],
    faqs: [
      {
        q: 'Is Darsh located in Indianapolis?',
        a: 'No. Our base is in Fishers, just northeast of the city. Indianapolis is in our regular service area.',
      },
      {
        q: 'Can you replace just one part of the system we use now?',
        a: 'Yes, and it is often the safer choice. We can build the piece that causes the most trouble, connect it to the rest, and leave alone what already works.',
      },
      {
        q: 'Can drivers and technicians use it on their phones?',
        a: 'Yes. Field screens are designed for a phone first, with large buttons and as little typing as possible. That can be a web app or an app they install.',
      },
      {
        q: 'Do you only take on large projects?',
        a: 'No. A single website or one internal tool is a perfectly good project, and it is a sensible way to find out whether we work well together.',
      },
    ],
  },
  {
    slug: 'carmel',
    name: 'Carmel',
    seoTitle: 'Software Developers in Carmel, Indiana | Darsh',
    metaDescription:
      'Darsh builds client portals, booking systems, online stores and websites for professional firms, studios and showrooms in Carmel, Indiana.',
    h1: 'Software developers for Carmel firms and studios',
    lede: 'We build client portals, booking systems and websites for Carmel businesses whose customers expect every detail to be right.',
    sections: [
      {
        title: 'Portals for professional firms',
        body: [
          'Many corporations have their headquarters in Carmel, and the North Meridian Street corridor has long been a business center. Smaller advisory, accounting, legal and consulting firms work alongside them, often for the same clients.',
          'Those clients notice how easy you are to deal with. A portal gives each one a private place to read documents, sign a contract, pay an invoice and see what happens next. Your staff spend less of the day resending attachments.',
        ],
        link: { href: '/services/client-portals', label: 'What a client portal includes' },
      },
      {
        title: 'Websites for design businesses',
        body: [
          'The Arts & Design District is known for its interior designers, galleries, showrooms and specialty shops. For these businesses the photography does most of the selling, so pages have to show large images well and still load fast on a phone.',
          'We took that approach for Yasin Studio, a photography and video studio. The gallery leads. The inquiry form then asks for the date, place and type of shoot, which gives the studio enough to send a useful first reply.',
        ],
        link: { href: '/work#yasin-studio', label: 'Read the Yasin Studio case study' },
      },
      {
        title: 'Appointments without the back and forth',
        body: [
          'Showroom visits, consultations and fittings all depend on a calendar. Online booking can offer only the hours you choose, ask the right questions in advance and send a reminder. A designer can walk into a first meeting already knowing the room, the style and the budget.',
        ],
      },
    ],
    services: ['client-portals', 'booking-scheduling', 'ecommerce', 'customer-management'],
    industries: [
      {
        name: 'Advisory and accounting firms',
        body: 'Document requests, signatures and invoices gathered under one client login.',
      },
      {
        name: 'Interior designers and showrooms',
        body: 'Project galleries, consultation booking and a clean way to share selections for approval.',
      },
      {
        name: 'Galleries and specialty shops',
        body: 'An online store for one-of-a-kind pieces, where an item disappears from sale the moment it sells.',
      },
    ],
    faqs: [
      {
        q: 'Do you serve businesses in Carmel, Indiana?',
        a: 'Yes. Carmel borders our home city of Fishers and is part of our service area.',
      },
      {
        q: 'Will the client portal carry our own branding?',
        a: 'Yes. It is built for your firm, so your name, colors and wording appear throughout.',
      },
      {
        q: 'Can clients sign contracts and pay online?',
        a: 'Yes. Contracts, electronic signatures and invoices can all be part of the portal, and each client sees only their own records.',
      },
      {
        q: 'Can you redesign our site without losing what already works?',
        a: 'Yes. Before changing anything we look at which pages people use and which addresses other sites link to, so useful pages stay reachable after the switch.',
      },
    ],
  },
  {
    slug: 'noblesville',
    name: 'Noblesville',
    seoTitle: 'Software Developers in Noblesville, Indiana | Darsh',
    metaDescription:
      'Darsh builds software, online ordering and websites for Noblesville, Indiana shops, workshops and trades. See our work for Yafa Golden Coffee.',
    h1: 'Software developers for Noblesville businesses',
    lede: 'We build stock tracking, online ordering and websites for Noblesville shops, workshops and trades. Yafa Golden Coffee already takes pickup orders through a site we made.',
    sections: [
      {
        title: 'Inventory that matches the shelf',
        body: [
          'Stock counts drift a little every day. A part leaves in a van, a jar sells at the counter, and the count is not updated until someone reaches for the next one.',
          'For a shop, we can build one count shared by the register area and the website. For a workshop, materials can be tied to the job that uses them. For a service company, each van can be its own location, so the office knows which truck has the part. Scanning a barcode or QR code with a phone can record each move, and a low-stock alert tells you when to reorder.',
        ],
        link: { href: '/services/inventory-management', label: 'See how our inventory software works' },
      },
      {
        title: 'A Noblesville business we built for',
        body: [
          'Yafa Golden Coffee is a Yemeni coffee house in Noblesville. We built its website and online store. Customers order ahead for in-store or drive-thru pickup, and catering, wholesale and franchise inquiries each have their own path.',
        ],
        link: { href: '/work#yafa-golden-coffee', label: 'Read the Yafa Golden Coffee case study' },
      },
      {
        title: 'Ready for visitors downtown',
        body: [
          'Locally owned restaurants, boutiques and antique shops surround the Hamilton County Courthouse, and concerts at Ruoff Music Center bring people in from out of town. Visitors check a phone before they park, so your hours and menu need to be correct that day. A loyalty program then gives the locals among them a reason to return.',
        ],
      },
    ],
    services: ['inventory-management', 'ecommerce', 'loyalty-programs', 'contractor-software'],
    industries: [
      {
        name: 'Boutiques and antique shops',
        body: 'Item records with photos, tags and prices, including pieces where you only ever have one.',
      },
      {
        name: 'Workshops and makers',
        body: 'Raw materials, work in progress and finished goods counted separately.',
      },
      {
        name: 'Plumbers, electricians and HVAC crews',
        body: 'Van stock, restock lists and parts used on each job, ready for the invoice.',
      },
    ],
    faqs: [
      {
        q: 'Can Darsh build an inventory management system for a Noblesville business?',
        a: 'Yes. We are based in neighboring Fishers, and Noblesville is in our service area. We build inventory systems around your items, storage locations and daily routine, with barcode or QR scanning if you need it.',
      },
      {
        q: 'Have you worked with a Noblesville business before?',
        a: 'Yes. We built the website and pickup ordering for Yafa Golden Coffee. It is live, and you can open it from our work page.',
      },
      {
        q: 'Can we bring in the stock list we keep in a spreadsheet?',
        a: 'Yes. We can import it as a starting point. It pays to clean up duplicate names and do a physical count first, so the new system begins with numbers you trust.',
      },
      {
        q: 'Do we need special scanners?',
        a: 'Not always. A phone camera is enough for many small shops. If your team scans all day, a handheld barcode scanner is faster, and we can plan for that.',
      },
    ],
  },
  {
    slug: 'westfield',
    name: 'Westfield',
    seoTitle: 'Software Developers in Westfield, Indiana | Darsh',
    metaDescription:
      'Darsh builds booking systems, mobile apps, websites and customer records for growing Westfield, Indiana companies, sports programs and local services.',
    h1: 'Software developers for Westfield businesses',
    lede: 'We build booking, customer records, websites and apps for Westfield businesses that are growing along with the city.',
    sections: [
      {
        title: 'Built for weekends and seasons',
        body: [
          'Grand Park, which the city opened in 2014, brings youth teams and their families to Westfield. Coaches, trainers, camps and the businesses that feed and host those families deal with sharp peaks: quiet on Tuesday, full on Saturday.',
          'Good booking software is made for that. It can cap the size of a session, keep a waiting list, collect payment at sign-up and tell everyone at once when a field or a time changes. Parents handle it from a phone, often from the sideline.',
        ],
        link: { href: '/services/booking-scheduling', label: 'About online booking' },
      },
      {
        title: 'Keeping up with a growing city',
        body: [
          'Westfield had about 30,000 residents in 2010 and more than 46,000 in 2020. New households need a dentist, a lawn service, a daycare and someone to fix the furnace, and many of them start with a search because they do not know anyone to ask yet.',
          'Your website should tell a newcomer three things quickly: what you do, whether you cover their neighborhood, and how to get on the schedule. Behind it, a customer list with reminders makes sure a busy week does not leave an inquiry unanswered.',
        ],
      },
      {
        title: 'When an app makes sense',
        body: [
          'An app earns its place when people return often, such as members checking a class schedule or families following a team. If customers visit twice a year, a fast mobile website is the better use of your money. We have shipped an app to both the App Store and Google Play, and we will give you a straight opinion on which one you need.',
        ],
        link: { href: '/work/ingenium', label: 'See the app we built for Ingenium' },
      },
    ],
    services: ['booking-scheduling', 'mobile-app-development', 'customer-management', 'reviews-reputation'],
    industries: [
      {
        name: 'Sports programs and trainers',
        body: 'Camp registration, team schedules and session packs that count down as they are used.',
      },
      {
        name: 'Home and lawn services',
        body: 'Quote requests by address, recurring visits and reminders before the season starts.',
      },
      {
        name: 'Clinics, salons and daycares',
        body: 'Appointment or tour requests, waiting lists and short intake questions for new families.',
      },
    ],
    faqs: [
      {
        q: 'Does Darsh work with Westfield companies?',
        a: 'Yes. Westfield is in our service area, and we are based across the county in Fishers.',
      },
      {
        q: 'Do you have a Westfield project we can look at?',
        a: 'Our published case studies do not include a Westfield company at this time. The closest local examples are a coffee house in Noblesville and a central Indiana HVAC contractor, and both sites are live.',
      },
      {
        q: 'Can parents register and pay for several children at once?',
        a: 'Yes. We can design one family account with a profile for each child, so names, ages and emergency contacts are entered once and reused each season.',
      },
      {
        q: 'Can we start with a website and add booking later?',
        a: 'Yes. If you tell us early that booking is coming, we can plan for it, so the later work adds to the site and does not replace it.',
      },
    ],
  },
].map((city) => ({
  // Defaults first, so a city can set its own title and heading.
  seoTitle: `Software Developers in ${city.name}, Indiana | Darsh`,
  h1: `Software developers in ${city.name}`,
  eyebrow: `${city.name}, Indiana`,
  crumb: `Software developers in ${city.name}`,
  type: 'WebPage',
  ...city,
  path: `${CITIES_PATH}/${city.slug}`,
}));
