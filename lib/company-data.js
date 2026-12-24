/* =============================================================================
   Copy for the company pages: /about, /contact and /work, and one page per city
   at /software-developers/<city>.

   Same rule as the rest of the site: nothing here is invented. Every project is
   live or in an app store, no result is claimed that was not measured, and no
   office address or visiting hours are given, because the Google Business
   Profile lists Darsh as a service-area business without one.

   City pages: search engines penalize sets of pages that only swap the place
   name. Each city below is written about that city, features different services
   and has its own questions. Before adding one, have something true to say that
   would be wrong anywhere else, and add the city to the Google Business Profile
   and to LOCAL.areas in lib/seo.js.
   ============================================================================= */

/**
 * Projects on /work. `matchUrl` finds the CMS work card, so the name, link and
 * tags match the homepage. `reviewRole` finds the client's own approved review.
 */
export const projects = [
  {
    id: 'infinite-comfort',
    matchUrl: 'infinitecomfortllc.com',
    image: '/images/work-infinite.webp',
    place: 'Central Indiana',
    need: 'An HVAC company has two very different visitors: someone with no heat tonight, and someone comparing quotes for a new system. The site had to serve both.',
    built: [
      'A website covering everything the company does: AC repair and installation, heating, ductwork, indoor air quality, maintenance plans and commercial work. The towns they serve are named on the page.',
      'Emergency service comes first. The maintenance plan is explained as its own offer, financing sits next to system replacement, and licensing and certifications appear where a homeowner is deciding.',
    ],
    now: 'Live. The owner updates content, services, pricing and photos from an admin dashboard.',
    reviewRole: 'infinite comfort',
    more: { href: '/industries/hvac', label: 'How we build for HVAC companies' },
  },
  {
    id: 'yafa-golden-coffee',
    matchUrl: 'yafagoldencoffeeusa.com',
    image: '/images/work-yafa.webp',
    place: 'Noblesville, Indiana',
    need: 'A coffee house that also caters, sells wholesale and takes franchise inquiries needs more than a menu page.',
    built: [
      'An online storefront that covers the whole business: the drinks and pastry counter, single-origin beans from Yafa, and the story of where the coffee comes from.',
      'Regulars can order ahead and choose in-store or drive-thru pickup. Catering, wholesale and franchise customers each have their own path instead of sharing one contact form.',
    ],
    now: 'Live, with online ordering for pickup.',
    more: { href: '/industries/coffee-shops', label: 'How we build for coffee shops' },
  },
  {
    id: 'yasin-studio',
    matchUrl: 'yasin-studios.com',
    image: '/images/work-yasin.webp',
    need: 'A photography and video studio needs its work to be seen, and needs inquiries to arrive with enough detail to quote from.',
    built: [
      'A site built around the two things the studio sells: event coverage and video production. The gallery mixes video and stills, because clients hire them for both.',
      'The inquiry form asks for the preferred date and time, the location and the details of the shoot, and the client gets a confirmation by email.',
    ],
    now: 'Live.',
    more: { href: '/industries/photography', label: 'How we build for photographers' },
  },
  {
    id: 'ingenium',
    matchUrl: 'ingeniumpros.com',
    image: '/images/work-ingeniumpros.webp',
    need: 'Companies need engineers for specific projects, and freelance engineers need a dependable way to find that work and get paid for it.',
    built: [
      'A freelance marketplace for engineering work, on the web and as an app for iPhone and Android. One account works both ways: people can hire, offer their services, or do both.',
      'Clients post jobs and review proposals. Work is paid by milestone or by tracked hour, and chat, meetings, proposals and payments all happen in one place.',
    ],
    now: 'Live on the web, in the App Store and on Google Play.',
    more: { href: '/#apps', label: 'See the phone app' },
  },
  {
    id: 'najah7',
    matchUrl: 'najah7.com',
    image: '/images/work-najah7.webp',
    need: 'A marketing company working in Arabic and English needs both languages to read naturally, and needs to publish without calling a developer.',
    built: [
      'A bilingual site with layouts designed right-to-left first, so the Arabic pages are not mirrored copies of the English ones.',
      'Images and video are tuned to load quickly, and the admin dashboard lets non-technical editors change content, services, pricing and photos themselves.',
    ],
    now: 'Live in both languages.',
    reviewRole: 'naja7',
    more: { href: '/services/admin-dashboards', label: 'About our admin dashboards' },
  },
  {
    id: 'bilisan-qawmihi',
    matchUrl: 'bilisanqawmihi',
    image: '/images/work-bilisan.webp',
    need: 'Running classes means keeping track of sessions, homework, exams and messages, which easily ends up spread over several tools.',
    built: ['One platform for managing sessions, homework, exams and communication.'],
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
    seoTitle: 'About Darsh — Software company in Fishers, Indiana',
    metaDescription:
      'Darsh is a custom software company in Fishers, Indiana. A small team of engineers building websites, mobile apps and business software for local companies.',
    eyebrow: 'About Darsh',
    h1: 'A small custom software company',
    lede: 'Darsh designs and builds websites, mobile apps, business software and automation. You work directly with the engineers who write it.',
  },
  contact: {
    path: '/contact',
    crumb: 'Contact',
    type: 'ContactPage',
    seoTitle: 'Contact Darsh — Software developers in Fishers, Indiana',
    metaDescription:
      'Talk to Darsh, custom software developers in Fishers, Indiana. Call or send a message about your website, app or business software. We reply within one business day.',
    eyebrow: 'Contact',
    h1: 'Talk to Darsh',
    lede: 'Tell us what you need built, or what is not working today. We reply within one business day, usually faster.',
  },
  work: {
    path: '/work',
    crumb: 'Our work',
    type: 'CollectionPage',
    seoTitle: 'Case studies: websites, apps and software — Darsh',
    metaDescription:
      'Projects built by Darsh, a software company in Fishers, Indiana: an HVAC contractor, a Noblesville coffee house, a photo studio, a freelance marketplace and more.',
    eyebrow: 'Case studies',
    h1: 'What we built, and why',
    lede: 'Each project below is live, so you can open it and judge for yourself. We do not publish performance numbers we have not measured.',
  },
};

export const CITIES_PATH = '/software-developers';

export const cities = [
  {
    slug: 'fishers',
    name: 'Fishers',
    metaDescription:
      'Darsh is a team of software developers based in Fishers, Indiana. We build websites, mobile apps, business software and embedded systems for local companies.',
    lede: 'Fishers is where Darsh is based. We build websites, apps, business software and device software for companies here.',
    sections: [
      {
        title: 'Our home city',
        body: [
          'Darsh is a Fishers company. When you hire us you are hiring a developer down the road, not a call center or an agency three time zones away.',
          'You talk directly to the engineers who build your software. Scope and cost are agreed before work starts, and the source code is yours when it ends.',
        ],
      },
      {
        title: 'A good place to build a product',
        body: [
          'Fishers has put real effort into new companies, with the Launch Fishers coworking space and the Indiana IoT Lab for connected devices. That suits the way we work, because we build both sides of a connected product: the firmware on the device, and the app and dashboard people use with it.',
          'If you have an idea and no technical team, we start with a prototype you can put in front of customers. If you already have a product, we can add the part that is missing.',
        ],
      },
      {
        title: 'For established Fishers businesses',
        body: [
          'Not every project is a startup. Many of the jobs we like best are practical: replacing a spreadsheet the whole office depends on, or giving customers one place to see their orders, invoices and messages.',
        ],
      },
    ],
    services: ['internal-software', 'client-portals', 'ai-automation'],
    faqs: [
      { q: 'Is Darsh really based in Fishers?', a: 'Yes. Darsh is based in Fishers, Indiana, and also serves Indianapolis, Carmel and Noblesville.' },
      { q: 'Can you help a startup that only has an idea?', a: 'Yes. We begin with a working session to define the problem, then build an early prototype so you can test the idea before paying for the full product.' },
      { q: 'Do you build software for physical devices?', a: 'Yes. We write firmware for sensors, controllers and connected products, along with the apps and dashboards that go with them.' },
    ],
  },
  {
    slug: 'indianapolis',
    name: 'Indianapolis',
    metaDescription:
      'Custom software developers serving Indianapolis. Darsh builds dispatch and booking systems, inventory tools, online stores, websites and apps for local businesses.',
    lede: 'We build the systems Indianapolis businesses run on: scheduling, inventory, customer records, online sales and the website in front of it all.',
    sections: [
      {
        title: 'Software for a city that moves things',
        body: [
          'Indianapolis is a logistics and distribution city, and many of its companies live or die by knowing what is in stock, where a crew is and what has been promised to whom. Off-the-shelf tools often cover most of that and leave the last part to paper and phone calls.',
          'We build that last part. It might be a stock system that matches how your shelves are organized, a schedule your technicians can open on a phone, or a dashboard that brings several tools together on one screen.',
        ],
      },
      {
        title: 'Service companies covering the whole metro',
        body: [
          'A contractor in Indianapolis can have a morning job on the south side and an afternoon one well north of the city. Good scheduling cuts driving time, and a clear service area on the website stops calls you cannot take.',
          'We built the website for Infinite Comfort, a central Indiana HVAC contractor. It names the towns they serve, puts emergency service first and lets the owner change services and prices without calling us.',
        ],
        link: { href: '/work#infinite-comfort', label: 'Read the Infinite Comfort case study' },
      },
    ],
    services: ['contractor-software', 'inventory-management', 'process-automation'],
    faqs: [
      { q: 'Do you work with companies in Indianapolis?', a: 'Yes. Darsh is based next door in Fishers, and Indianapolis is part of our service area.' },
      { q: 'Can you connect to software we already pay for?', a: 'Usually, yes. If a tool is working for you, we would rather connect to it than replace it. Whether it can be connected depends on the product and your plan, so we check that first.' },
      { q: 'Do you only take on large projects?', a: 'No. Many projects start with one website or one internal tool and grow from there.' },
    ],
  },
  {
    slug: 'carmel',
    name: 'Carmel',
    metaDescription:
      'Software developers serving Carmel, Indiana. Darsh builds client portals, booking systems, websites and dashboards for professional firms, studios and shops.',
    lede: 'We build websites, client portals and booking systems for Carmel firms, studios and shops that care how things look and work.',
    sections: [
      {
        title: 'For professional firms',
        body: [
          'Carmel has a large share of the region’s offices, with dozens of corporate headquarters along the Meridian corridor and many smaller firms around them. For an advisory, financial, legal or medical office, clients judge the service partly by how easy it is to deal with.',
          'A client portal helps with that. Clients sign in to one private place to see documents, sign contracts, pay invoices and check progress, and your staff stop answering the same questions by email.',
        ],
      },
      {
        title: 'For shops and studios',
        body: [
          'The Arts & Design District and City Center are full of independent shops, galleries and studios. Their websites have to show the work properly and still do a job, whether that is taking a booking, selling a piece or answering an inquiry.',
          'Our site for Yasin Studio, a photography and video studio, was built that way. The gallery comes first, and the inquiry form collects the date, place and details needed to reply with a real answer.',
        ],
        link: { href: '/work#yasin-studio', label: 'Read the Yasin Studio case study' },
      },
    ],
    services: ['client-portals', 'booking-scheduling', 'ecommerce'],
    faqs: [
      { q: 'Do you work with companies in Carmel?', a: 'Yes. Carmel is part of our service area. Darsh is based in Fishers, the next city to the east.' },
      { q: 'Can a client portal match our branding?', a: 'Yes. The portal is built for you, so it uses your name, colors and wording throughout.' },
      { q: 'Can our staff update the website themselves?', a: 'Yes. Our websites come with an admin dashboard for changing text, photos, services and prices.' },
    ],
  },
  {
    slug: 'noblesville',
    name: 'Noblesville',
    metaDescription:
      'Software developers serving Noblesville, Indiana. See the site we built for Yafa Golden Coffee, plus ordering, loyalty and booking systems for local businesses.',
    lede: 'We already build for Noblesville. Yafa Golden Coffee takes its pickup orders through a website we made.',
    sections: [
      {
        title: 'A Noblesville business we built for',
        body: [
          'Yafa Golden Coffee is a Yemeni coffee house in Noblesville. Its website does much more than show a menu. Regulars order ahead and choose in-store or drive-thru pickup, and there are separate paths for catering, wholesale and franchise inquiries.',
        ],
        link: { href: '/work#yafa-golden-coffee', label: 'Read the Yafa Golden Coffee case study' },
      },
      {
        title: 'For restaurants, cafes and shops',
        body: [
          'Noblesville draws visitors to its courthouse square, its festivals and summer concerts at Ruoff Music Center. People coming from out of town check a phone before they choose where to eat or shop, so opening hours, the menu and ordering have to be right and easy to find.',
          'Bringing them back is a separate job. A simple loyalty program and automatic review requests turn a one-time visitor into someone who returns and tells others.',
        ],
      },
      {
        title: 'For trades and family businesses',
        body: [
          'We also build for companies that never see walk-in customers: online booking for a salon or clinic, estimates and invoices for a contractor, or a tidy customer list to replace the notebook by the phone.',
        ],
      },
    ],
    services: ['loyalty-programs', 'ecommerce', 'reviews-reputation'],
    faqs: [
      { q: 'Have you worked with a Noblesville business before?', a: 'Yes. We built the website for Yafa Golden Coffee, including online ordering for pickup. It is live and you can open it from our case studies page.' },
      { q: 'Can customers order from our own website?', a: 'Yes. We build pickup ordering into your own site, with order times that follow your opening hours.' },
      { q: 'Can we change the menu and hours ourselves?', a: 'Yes. You can edit them from an admin dashboard, including on a phone.' },
    ],
  },
].map((city) => ({
  ...city,
  path: `${CITIES_PATH}/${city.slug}`,
  crumb: `Software developers in ${city.name}`,
  type: 'WebPage',
  seoTitle: `Software Developers in ${city.name}, Indiana — Darsh`,
  eyebrow: `${city.name}, Indiana`,
  h1: `Software developers in ${city.name}`,
}));
