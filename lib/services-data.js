/* =============================================================================
   Services showcase: edit copy here without touching any layout.
   Each service: { slug, icon, title, tagline, features: [] }
   `icon` names a picture for the service (the current design shows no icons).
   Available icons: users, calendar, portal, dashboard, cpu, automation,
                    package, clipboard, award, star, bag, wrench

   Slugs are public URLs and `features` strings are lookup keys (see
   `featureNotes` below), so do not rename either without following the links.
   ============================================================================= */

export const servicesMeta = {
  eyebrow: 'Software services',
  title: 'Software that runs your business.',
  lede:
    'From inventory and customer records to web apps, mobile apps and connected devices, we build the software small businesses need, fitted to the way you already work.',
};

export const services = [
  {
    slug: 'custom-software-development',
    icon: 'clipboard',
    title: 'Custom Software Development',
    tagline: 'Software built around the way your business works.',
    features: ['Discovery and scope', 'Working prototypes', 'Custom business systems', 'Replacing spreadsheets and old tools', 'API integrations'],
  },
  {
    slug: 'web-app-development',
    icon: 'dashboard',
    title: 'Web App Development',
    tagline: 'Web apps and SaaS products people sign in to and use.',
    features: ['SaaS platforms', 'User accounts and roles', 'Payments and subscriptions', 'Real-time data and messaging', 'Admin panels'],
  },
  {
    slug: 'mobile-app-development',
    icon: 'portal',
    title: 'Mobile App Development',
    tagline: 'iPhone and Android apps, from first screen to store listing.',
    features: ['iPhone and Android apps', 'App store submission', 'Push notifications', 'Camera and barcode scanning', 'Apps for field staff'],
  },
  {
    slug: 'embedded-systems',
    icon: 'cpu',
    title: 'Embedded Systems',
    tagline: 'Firmware for the device and software for the people using it.',
    features: ['C and C++ firmware', 'Sensor data collection', 'Device controllers', 'Connected products', 'Device dashboards and apps'],
  },
  {
    slug: 'customer-management',
    icon: 'users',
    title: 'Customer Management',
    tagline: 'Know every customer and never drop a lead.',
    features: ['CRM / customer database', 'Lead tracking', 'Customer notes & history', 'Follow-up reminders', 'Sales pipelines'],
  },
  {
    slug: 'booking-scheduling',
    icon: 'calendar',
    title: 'Online Booking & Scheduling',
    tagline: 'Let customers book themselves, around the clock.',
    features: ['Appointment booking', 'Automated confirmations', 'SMS reminders', 'Staff scheduling', 'Calendar integrations'],
  },
  {
    slug: 'client-portals',
    icon: 'portal',
    title: 'Client Portals',
    tagline: 'A private home base for every client.',
    features: ['View invoices', 'Check project status', 'Upload files', 'Sign documents', 'Request support'],
  },
  {
    slug: 'admin-dashboards',
    icon: 'dashboard',
    title: 'Custom Admin Dashboards',
    tagline: 'Run the whole operation from one screen.',
    features: ['Manage products', 'Manage employees', 'Appointments & orders', 'Customer inquiries', 'Generate reports'],
  },
  {
    slug: 'ai-automation',
    icon: 'cpu',
    title: 'AI & Automation',
    tagline: 'Put the busywork on autopilot with AI.',
    features: ['AI chatbots & FAQ bots', 'Automated customer support', 'Lead qualification', 'AI appointment booking', 'AI email responses'],
  },
  {
    slug: 'process-automation',
    icon: 'automation',
    title: 'Business Process Automation',
    tagline: 'Connect your tools and let the work run itself.',
    features: ['Auto-send invoices', 'Generate contracts', 'Follow up with leads', 'Send review requests', 'Move data between systems'],
  },
  {
    slug: 'inventory-management',
    icon: 'package',
    title: 'Inventory Management',
    tagline: 'Always know what you have and what you need.',
    features: [
      'Product tracking',
      'Low-stock alerts',
      'Purchase orders',
      'Warehouse management',
      'Barcode and QR scanning',
      'Multiple locations',
      'Transaction history',
      'Reports and dashboards',
      'User permissions',
      'Connections to your other tools',
    ],
  },
  {
    slug: 'internal-software',
    icon: 'clipboard',
    title: 'Internal Company Software',
    tagline: 'Retire the spreadsheets for good.',
    features: ['Employee management', 'Job tracking', 'Maintenance tracking', 'Inspection software', 'Safety tracking'],
  },
  {
    slug: 'loyalty-programs',
    icon: 'award',
    title: 'Customer Loyalty Programs',
    tagline: 'Turn one-time buyers into regulars.',
    features: ['Points systems', 'Rewards', 'Referral programs', 'Membership portals'],
  },
  {
    slug: 'reviews-reputation',
    icon: 'star',
    title: 'Review & Reputation Management',
    tagline: 'Ask every customer for a review, automatically.',
    features: ['Google review requests', 'Automated follow-up emails', 'Review monitoring', 'Customer feedback systems'],
  },
  {
    slug: 'ecommerce',
    icon: 'bag',
    title: 'E-Commerce',
    tagline: 'Sell online, your way.',
    features: ['Online stores', 'Subscriptions', 'Wholesale portals', 'Customer ordering systems'],
  },
  {
    slug: 'contractor-software',
    icon: 'wrench',
    title: 'Contractor & Service Business Software',
    tagline: 'Built for HVAC, plumbing, roofing, landscaping & cleaning.',
    features: ['Estimates & invoices', 'Route planning', 'Job scheduling', 'Technician tracking'],
  },
];

/* =============================================================================
   Service detail pages: /services and /services/<slug>
   -----------------------------------------------------------------------------
   `serviceDetails` is keyed by the same `slug` as the array above and carries
   the long-form copy for each page. All text is plain text, not HTML.

   Head and heading
     seoTitle        <title> WITHOUT the brand. The view appends " | <brand>", so
                     keep it 30-52 characters. Unique across services. Put a
                     place name in a few of them only.
     metaDescription 120-158 characters, unique.
     h1              The page heading. Contains the phrase a buyer would use for
                     the service, no city, about 60 characters at most.

   Body
     answer          2-3 sentences: what Darsh does here, for whom, and where.
                     Must make sense when quoted alone, away from the page.
     intro[]         Paragraphs answering "what is this, in plain words".
     problem         The situation it fixes. { title, body }
     audience        Who it is for. { title, body }
     featureNotes    Keyed by the EXACT feature string in `services[].features`.
                     A feature with no note still renders as a bare bullet.
     outcomes[]      What the client ends up with. { title, body }
     industries[]    3-4 uses by type of business. { name, body } These describe
                     fit. They are not a client list, so never imply one.
     technologies    One string, 1-2 sentences. Only tools we have really used.
     examples[]      0-2 real projects. { id, text } `id` is a project id from
                     lib/company-data.js; `text` says what in that project shows
                     this capability. Leave it empty when nothing fits.
     faqs[]          { q, a } Real buyer questions. A question may appear on one
                     service only.
     related[]       3 other service slugs to link to.

   Optional (inventory-management has both)
     comparison      { title, lede, columns[4], rows[][4], advice }
                     A table. The first column holds the row label, so
                     columns[0] is ''. `advice` says when to buy instead.
     build           { title, steps: [{ title, body }] } How a project runs.

   Every claim has to be one Darsh can stand behind. Do not add prices,
   timelines, support terms, results or clients nobody has confirmed. Style:
   American spelling, short sentences, no em dashes.

   A service listed in `services` but missing here still gets a page (tagline
   and features), but a thin one. Add an entry whenever you add a service, and
   update the count in servicesIndexMeta.
   ============================================================================= */

export const servicesIndexMeta = {
  seoTitle: 'Custom Software Services for Small Businesses',
  metaDescription:
    'Sixteen software services from Darsh: custom software, web and mobile apps, embedded systems, inventory, CRM, booking, client portals, automation and more.',
  eyebrow: 'Software services',
  title: 'Custom software, apps and devices',
  lede:
    'Sixteen services, from web and mobile apps to inventory systems and device firmware. We build each one around how your business works, then hand over the source code.',
  intro: [
    'Many small businesses already pay for several tools that each cover part of the job and do not share information. We build the missing piece, connect the tools worth keeping, or replace the lot with one system that fits.',
    'If you know what you need, open that service below. If you only know what is going wrong, start with custom software development, or describe the problem to us and we will suggest where to begin. Either way, scope and cost are agreed before we build, and the source code and documentation are yours.',
  ],
};

export const serviceDetails = {
  'custom-software-development': {
    seoTitle: 'Custom Software Development for Small Business',
    metaDescription:
      'Darsh builds custom software for small businesses in Fishers, Indianapolis and Central Indiana. Agreed scope and cost, and you own the source code.',
    h1: 'Custom software development for small businesses',
    answer:
      'Darsh is a custom software company in Fishers, Indiana. We design and build business systems, web apps, mobile apps and integrations for small businesses in Fishers, Indianapolis, Carmel, Noblesville and the rest of Central Indiana. Scope and cost are agreed before we build, and the client owns the source code.',
    intro: [
      'Custom software is written for one business and its rules. It uses your words, follows your steps and leaves out the screens nobody would open.',
      'It earns its place when the work is specific to you: the way you quote, the checks a job goes through, the exceptions every customer seems to have. Where a standard product already does the job well, we will tell you to use it.',
    ],
    problem: {
      title: 'When a business outgrows its tools',
      body:
        'The signs are familiar. The same details get typed into three places. One person understands the master spreadsheet. A subscription covers most of the job, and staff handle the rest on paper. Each workaround is small, but together they slow every order and hide mistakes.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Owners and managers who can describe a problem but do not have a technical team to solve it. You need to know how the work is done today. Turning that into a specification is our job.',
    },
    featureNotes: {
      'Discovery and scope':
        'A working session on the problem, the limits and what success looks like. It ends in a written scope and an agreed cost.',
      'Working prototypes':
        'Screens you can click through early, while changing your mind is still cheap.',
      'Custom business systems':
        'Quoting, orders, scheduling, records and approvals, built as one system with the right access for each person.',
      'Replacing spreadsheets and old tools':
        'We study what the old file or program does, including its hidden rules, then move the data across.',
      'API integrations':
        'Connections to tools you keep, such as payments, calendars or accounting, wherever the vendor offers a way in.',
    },
    outcomes: [
      { title: 'Software that fits', body: 'Screens and steps match your process, so staff have less to learn and fewer reasons to work around it.' },
      { title: 'Progress you can see', body: 'You try working increments along the way and correct our course before launch.' },
      { title: 'Nothing held back', body: 'You receive the source code and documentation. Another developer can pick them up if you ever want one to.' },
    ],
    industries: [
      { name: 'Trades and field service', body: 'Quotes, jobs, crews and invoices kept in one chain.' },
      { name: 'Wholesale and distribution', body: 'Customer-specific pricing, stock and order entry that follow your own terms.' },
      { name: 'Professional offices', body: 'Client intake, documents, approvals and billing in one place.' },
      { name: 'Startups', body: 'A first version of a product you can put in front of customers.' },
    ],
    technologies:
      'We mostly build with Node.js, Next.js, Express and Firebase, and connect systems through REST APIs. The choice depends on the project, and we explain it before work starts.',
    examples: [
      { id: 'ingenium', text: 'A freelance marketplace for engineers, built from nothing for the web, iPhone and Android. Jobs, proposals, chat, meetings and payments share one account.' },
      { id: 'bilisan-qawmihi', text: 'One platform for running classes, with sessions, homework, exams and messages together.' },
    ],
    faqs: [
      { q: 'How much does custom software cost?', a: 'It depends on the number of screens and user types, the systems it must connect to and the state of your existing data. We work through the scope with you first, then give you a cost to approve before we build.' },
      { q: 'How do I know if I need custom software or an existing product?', a: 'Try the existing product first if your process is common. Custom work makes sense when you keep paying for workarounds, or when the unusual part of your process is the part customers value.' },
      { q: 'Do I need a written specification before I contact you?', a: 'No. A short description of what goes wrong today is enough. Sample forms, spreadsheets or screenshots help.' },
      { q: 'Can you take over software someone else started?', a: 'Sometimes. We need to read the code first. After that we can say whether it is better to continue, repair or replace it.' },
    ],
    related: ['inventory-management', 'internal-software', 'process-automation'],
  },

  'web-app-development': {
    seoTitle: 'Web App and SaaS Development Company in Indiana',
    metaDescription:
      'Custom web applications and SaaS platforms: accounts, roles, subscriptions, messaging and admin tools. Built by Darsh in Fishers, Indiana, and owned by you.',
    h1: 'Web app and SaaS platform development',
    answer:
      'Darsh develops custom web applications and SaaS platforms for startups and established businesses in Central Indiana. We build the customer-facing product, the accounts and billing behind it, and the admin tools your team needs to run it. Darsh is based in Fishers, near Indianapolis.',
    intro: [
      'A website is mostly read. A web app is used: people sign in, enter data, pay, message each other and come back tomorrow. It runs in the browser on any computer or phone, with nothing to install.',
      'A SaaS platform is a web app sold to many customers at once. That adds work people forget to plan for, such as separating each customer’s data, trial periods, plan changes and failed payments. We scope that alongside the main feature.',
    ],
    problem: {
      title: 'Why first versions stall',
      body:
        'Many products try to launch with everything. The budget goes to features nobody has asked for, while sign-up, billing and support tools are left to the end. We help you pick the smallest version a real customer could use, and build that properly.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Founders with an idea to test, companies turning an in-house tool into a product, and businesses whose customers should be able to do things online for themselves.',
    },
    featureNotes: {
      'SaaS platforms':
        'One product serving many customer companies, each with its own users, settings and private data.',
      'User accounts and roles':
        'Sign-up, sign-in, password resets and permissions that decide what each kind of user can see or change.',
      'Payments and subscriptions':
        'One-time charges, recurring plans, upgrades and failed cards, handled through Stripe.',
      'Real-time data and messaging':
        'Chat, notifications and screens that update as things happen, without a page refresh.',
      'Admin panels':
        'A private area where your team looks up accounts, fixes problems and edits content.',
    },
    outcomes: [
      { title: 'A product you can demonstrate', body: 'Working increments let you show customers and partners something real while the build continues.' },
      { title: 'Room to grow', body: 'Features are separated cleanly, so the second release adds to the first one and does not start over.' },
      { title: 'Your intellectual property', body: 'The source code and documentation belong to you, which matters when you raise money or hire a team.' },
    ],
    industries: [
      { name: 'Marketplaces', body: 'Two kinds of users, matching, proposals, messaging and payment between them.' },
      { name: 'Education and training', body: 'Classes, assignments, exams and progress for students and teachers.' },
      { name: 'Business services', body: 'A repeatable service turned into a tool that clients subscribe to.' },
      { name: 'Member organizations', body: 'Accounts, dues, events and members-only resources.' },
    ],
    technologies:
      'Our web apps use Next.js or Express on Node.js, with Firebase and Firestore for accounts and live data, and Stripe for payments.',
    examples: [
      { id: 'ingenium', text: 'A two-sided marketplace where one account can hire, offer services or both. Work is paid by milestone or tracked hour.' },
      { id: 'bilisan-qawmihi', text: 'A signed-in web platform that keeps class sessions, homework, exams and communication in one place.' },
    ],
    faqs: [
      { q: 'What is the difference between a website and a web app?', a: 'A website presents information. A web app lets users do something and saves the result to their account. Many projects need both: a public site that explains the product and an app behind the sign-in.' },
      { q: 'Can you build a minimum viable product for a startup?', a: 'Yes. We start by deciding what the first version has to prove, then prototype it. Features that do not help prove it go on a later list.' },
      { q: 'Should we launch on the web or as a phone app first?', a: 'The web is usually the simpler start, because one version reaches every device and there is no store review. Start with a phone app if the product depends on the camera, notifications or use on the move.' },
      { q: 'Who pays for hosting, and whose account is it in?', a: 'Hosting is a running cost separate from the build. We recommend keeping hosting, domain and payment accounts in your company’s name, and we cover expected costs during scoping.' },
    ],
    related: ['mobile-app-development', 'client-portals', 'custom-software-development'],
  },

  'mobile-app-development': {
    seoTitle: 'Mobile App Development in Indiana: iPhone, Android',
    metaDescription:
      'Darsh builds iPhone and Android apps for businesses in Central Indiana, from design to App Store and Google Play release. See the marketplace app we shipped.',
    h1: 'Mobile app development for iPhone and Android',
    answer:
      'Darsh designs, builds and releases iPhone and Android apps for businesses and startups in Fishers, Indianapolis and across Central Indiana. We also build the server, database and admin tools an app relies on. Ingenium, a freelance marketplace app we built, is live in the App Store and on Google Play.',
    intro: [
      'The app on the phone is the visible half of the project. Behind it sit accounts, data, notifications and a way for your team to manage it all. We build both halves, so they are designed to work together.',
      'An app deserves its place on a phone when people use it often, or when it needs the phone itself: the camera, location, notifications or a quick tap between jobs. If a mobile website would serve your customers as well, we will say so.',
    ],
    problem: {
      title: 'What gets missed in app projects',
      body:
        'Store rules, account deletion, privacy disclosures, small screens and weak signal all affect the design. Left until the end, they delay release. We bring them into the scope at the start, together with the plan for who will run the app after launch.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses with customers who return often, companies with staff working away from a desk, and founders whose product belongs on a phone.',
    },
    featureNotes: {
      'iPhone and Android apps':
        'One product for both platforms, with the same account working on each and on the web when you need it.',
      'App store submission':
        'Listings, screenshots, privacy details and review questions for the App Store and Google Play.',
      'Push notifications':
        'Alerts for things a user would want to know, such as a new message or a changed appointment, with settings to turn them off.',
      'Camera and barcode scanning':
        'Photos attached to a record, and barcode or QR codes read with the phone’s camera.',
      'Apps for field staff':
        'Today’s jobs, forms and photos on a phone, designed for quick use between tasks.',
    },
    outcomes: [
      { title: 'A published app', body: 'The work covers release through the stores as well as the code.' },
      { title: 'One system behind it', body: 'Phone, website and admin tools read the same data, so nobody updates things twice.' },
      { title: 'Control of your app', body: 'The source code and documentation are handed to you at the end.' },
    ],
    industries: [
      { name: 'Service companies', body: 'Technicians open job details, take photos and record completed work.' },
      { name: 'Food and retail', body: 'Regulars reorder, collect rewards and choose a pickup time.' },
      { name: 'Marketplaces and communities', body: 'Members post, message and pay from wherever they are.' },
      { name: 'Classes and coaching', body: 'Schedules, assignments and reminders reach students on their phones.' },
    ],
    technologies:
      'We build for iOS and Android, with Node.js, REST APIs and Firebase behind the app. Payments for services and physical goods can run through Stripe.',
    examples: [
      { id: 'ingenium', text: 'The engineering freelance marketplace we built is live for iPhone and Android. Users post jobs, send proposals, chat and handle payment on the same account they use on the web.' },
    ],
    faqs: [
      { q: 'Do you publish the app to the App Store and Google Play?', a: 'Yes. We prepare the listings and submit the app. We recommend that the developer accounts be in your company’s name, so you control the listing. Apple and Google make the final decision on approval.' },
      { q: 'Can one project cover both iPhone and Android?', a: 'Yes. Most of the planning, design and server work is shared. We agree in the scope whether both launch together or one goes first.' },
      { q: 'Can an app work without an internet connection?', a: 'It can be designed to. Saving work on the phone and syncing it later adds complexity, so tell us early if your staff work in basements, rural areas or large buildings.' },
      { q: 'Can you add an app to the system we already have?', a: 'Often. If your system has an API, the app can use it. If it does not, we look at whether one can be added safely.' },
    ],
    related: ['web-app-development', 'embedded-systems', 'contractor-software'],
  },

  'embedded-systems': {
    seoTitle: 'Embedded Software and Firmware Development',
    metaDescription:
      'C and C++ firmware for sensors, controllers and connected products, plus the apps and dashboards that go with them. Built by Darsh in Fishers, Indiana.',
    h1: 'Embedded software and firmware development',
    answer:
      'Darsh writes embedded software in C and C++ for sensors, controllers and connected products. We also build the mobile app, web dashboard and data storage that go with the device. We work with startups, product companies and small businesses in Fishers, Indianapolis and Central Indiana.',
    intro: [
      'Embedded software, also called firmware, runs inside a device. It reads sensors, switches outputs, saves power and reports what happened, often on a small chip with little memory.',
      'A connected product needs more than firmware. Readings have to reach a server, someone has to see them, and the device has to behave when the connection drops. One team handling both sides means fewer gaps between device and dashboard.',
    ],
    problem: {
      title: 'Where device projects go wrong',
      body:
        'A demo on a desk is the easy part. Real devices lose power, lose signal and return odd readings. If the firmware and the app come from separate teams, each can blame the other for the same fault. We define how the two sides talk before writing either.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Teams with a device idea or a working prototype, companies adding a connection to an existing product, and businesses that want readings from equipment they check by hand today.',
    },
    featureNotes: {
      'C and C++ firmware':
        'Code written for the memory, timing and power limits of your chosen chip and board.',
      'Sensor data collection':
        'Readings taken on a schedule or on change, checked for obvious errors, and stored until they can be sent.',
      'Device controllers':
        'Logic that turns readings into actions, with defined behavior for startup, faults and lost connections.',
      'Connected products':
        'Device setup, identity and a clear message format between the hardware and the server.',
      'Device dashboards and apps':
        'Current readings, history and alerts on a phone or browser, so the data is useful to someone without a cable.',
    },
    outcomes: [
      { title: 'Device and app that agree', body: 'Both sides follow one documented format, which makes faults easier to trace.' },
      { title: 'Firmware you can maintain', body: 'You receive the source, build instructions and notes on how the code is organized.' },
      { title: 'Early proof', body: 'We test the riskiest part first, on real hardware, before the rest is built around it.' },
    ],
    industries: [
      { name: 'Hardware startups', body: 'A prototype that connects to a phone or dashboard for early customer tests.' },
      { name: 'Buildings and HVAC', body: 'Temperature, humidity or equipment status recorded and shown remotely.' },
      { name: 'Growing and storage', body: 'Greenhouse, cooler or storage readings with an alert when something drifts.' },
      { name: 'Product companies', body: 'An existing product gains status, settings or usage history through an app.' },
    ],
    technologies:
      'Firmware is written in C or C++. The software around it uses Node.js, REST APIs and Firebase, with web dashboards or iOS and Android apps on top.',
    examples: [],
    faqs: [
      { q: 'Do you design the circuit board as well?', a: 'Our service is the software: firmware, server, dashboard and app. If your project still needs a board or enclosure, tell us early so we can plan around whoever is designing it.' },
      { q: 'What should I have ready for a firmware project?', a: 'Any schematics, part numbers, datasheets, existing code and a sample device help. If you only have an idea, begin with what it must sense, what it must do and how it will be powered.' },
      { q: 'Can you add a phone app to a device we already sell?', a: 'It depends on the device. If it has a usable connection and we can change or read its firmware, there may be a path. We check that before quoting the full project.' },
      { q: 'Who owns the firmware you write?', a: 'You do. The source code and documentation are handed over, the same as with our web and mobile work.' },
    ],
    related: ['mobile-app-development', 'custom-software-development', 'admin-dashboards'],
  },

  'customer-management': {
    seoTitle: 'Custom CRM Software for Indiana Businesses',
    metaDescription:
      'A custom CRM built around how you sell: one record per customer, a pipeline with your real stages, and reminders when a quote or lead has gone quiet.',
    h1: 'Custom CRM and customer management software',
    answer:
      'Darsh builds custom CRM software for small businesses that have outgrown a contact list or shared spreadsheet. It holds customer records, leads, notes, reminders and your sales pipeline in one place. We are based in Fishers and serve companies across Hamilton County and the Indianapolis area.',
    intro: [
      'Customer management software is one place for everyone you deal with: last night’s inquiry, a customer of many years, and the conversations in between.',
      'Ours has a customer database, a pipeline with your real stages and reminders when someone goes quiet. We include the fields your team will fill in and leave out the rest.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Customer details scatter across phones, inboxes, a spreadsheet and one person’s memory. Leads go cold because nobody was sure whose turn it was to call. History leaves with the person who owned the account. One record, one owner and one next step remove the guesswork.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses that sell to the same people more than once, or that take more inquiries than one person can keep track of.',
    },
    featureNotes: {
      'CRM / customer database':
        'One searchable record per customer, with contacts, addresses, tags and agreements, owned by the business.',
      'Lead tracking':
        'Every inquiry enters one queue with a source, an owner and a status, so unanswered ones stand out.',
      'Customer notes & history':
        'Calls, visits and decisions logged against the customer, ready for whoever speaks to them next.',
      'Follow-up reminders':
        'A nudge when a quote or lead has been quiet for longer than you allow.',
      'Sales pipelines':
        'Your own stages, showing what is in play this month and what has stalled.',
    },
    outcomes: [
      { title: 'A system shaped like your process', body: 'We map how you sell before building, so stages, fields and permissions match how your team works.' },
      { title: 'A clear view of the pipeline', body: 'See what came in, what was quoted and who is waiting on whom, without building a report by hand.' },
      { title: 'Data you own outright', body: 'You get the source code, the documentation and a customer list you can export or move.' },
    ],
    industries: [
      { name: 'Contractors', body: 'Property addresses, past work and open quotes on one customer record.' },
      { name: 'Wholesale suppliers', body: 'Account contacts, agreed terms and a prompt when a regular stops ordering.' },
      { name: 'Studios and agencies', body: 'Inquiries tracked from the first message to a signed project or retainer.' },
      { name: 'Consultants and advisors', body: 'Meeting notes, referrals and the next promised action for each client.' },
    ],
    technologies:
      'A web app built with Node.js and Next.js or Express, with records in Firestore. REST APIs connect it to website forms and other tools that support them.',
    examples: [],
    faqs: [
      { q: 'Why build a CRM when there are so many to buy?', a: 'Often you should buy one. A custom CRM is worth considering when you use a fraction of a big product, pay for every seat, or need customer records tied to jobs, stock or a portal that the product does not handle.' },
      { q: 'Can you move our contacts from a spreadsheet or old CRM?', a: 'Yes, if the data can be exported. We match the columns, look for duplicates and have you check a sample before the full import.' },
      { q: 'Can website inquiries go straight into the CRM?', a: 'Yes. A form on your site can create a lead with its source, assign an owner and alert that person.' },
      { q: 'Can we limit which customers a salesperson sees?', a: 'Yes. Access can be set by role or by account owner, while managers keep the full view.' },
    ],
    related: ['process-automation', 'client-portals', 'contractor-software'],
  },

  'booking-scheduling': {
    seoTitle: 'Custom Online Booking and Scheduling Software',
    metaDescription:
      'Booking software that follows your rules: live availability, automatic confirmations, text reminders and staff schedules. Custom built by Darsh in Indiana.',
    h1: 'Online booking and scheduling software',
    answer:
      'Darsh builds online booking and scheduling systems for businesses that sell appointments, visits, classes or rentals. Customers choose from real availability, and the system handles confirmations, reminders and staff calendars. We serve businesses in Carmel, Fishers, Indianapolis and nearby Central Indiana cities.',
    intro: [
      'Online booking lets customers see open times, choose one and get a confirmation. Nobody trades voicemails or copies the appointment into a second calendar.',
      'The rules make it safe to switch on: how long each service takes, who can do it, the gap needed between jobs and how far ahead people may book. We build around yours.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Phone booking only works when someone can answer. Evening inquiries wait until morning or go elsewhere. No-shows cost you the slot, and a reschedule takes several messages. Self-service booking covers the hours you are closed, and reminders help people remember.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Any business that sells time, especially with several staff, several service types or availability more complicated than nine to five.',
    },
    featureNotes: {
      'Appointment booking':
        'Only times you can honor are shown, with the length, price and questions for each service.',
      'Automated confirmations':
        'The customer gets the details and a calendar invite as soon as they book.',
      'SMS reminders':
        'A text before the appointment, sent as far ahead as you choose.',
      'Staff scheduling':
        'Hours, skills, time off and buffers per person, so nobody is booked for work they cannot do.',
      'Calendar integrations':
        'Two-way sync with supported calendars, so a personal commitment blocks the time.',
    },
    outcomes: [
      { title: 'Bookings at any hour', body: 'Taking an appointment no longer depends on someone being free to pick up the phone.' },
      { title: 'Fewer clashes', body: 'One calendar decides what is available, so two customers are not offered the same slot.' },
      { title: 'A schedule staff can run', body: 'Each person sees their own day, managers see everyone, and changes appear for all of them.' },
    ],
    industries: [
      { name: 'Salons and barbers', body: 'Services of different lengths, each customer’s preferred stylist and a deposit if you take one.' },
      { name: 'Photo and video studios', body: 'Date, location and shoot details gathered before you confirm.' },
      { name: 'Home services', body: 'Arrival windows, service areas and technicians with the right skills.' },
      { name: 'Tutors and instructors', body: 'Recurring lessons, group classes and limited places.' },
    ],
    technologies:
      'Booking pages run on Next.js or Express with live availability in Firestore. Deposits can be taken through Stripe, and calendars connect through their APIs.',
    examples: [
      { id: 'yasin-studio', text: 'The studio’s inquiry form asks for the preferred date and time, location and shoot details, then emails the client a confirmation. It takes requests for the studio to review.' },
    ],
    faqs: [
      { q: 'Can customers reschedule or cancel by themselves?', a: 'Yes, within limits you set. You might allow changes until the day before and ask customers to call after that.' },
      { q: 'Can we take a deposit at booking?', a: 'Yes. A deposit or full payment can be collected through Stripe, with your cancellation rules shown before the customer pays.' },
      { q: 'What do we need before sending text reminders?', a: 'Customers must agree to receive texts, and US carriers require businesses to register before sending automated messages. Messaging services also charge for use. We plan for all of this in the scope.' },
      { q: 'Is a ready-made booking tool enough for us?', a: 'If you have one location and simple services, probably. Custom makes sense when availability depends on skills, equipment, travel or approval, or when bookings must feed another system.' },
    ],
    related: ['contractor-software', 'ai-automation', 'loyalty-programs'],
  },

  'client-portals': {
    seoTitle: 'Custom Client Portal Development',
    metaDescription:
      'A private, branded portal where clients view invoices, check project status, upload files, sign documents and ask for help. Built by Darsh, owned by you.',
    h1: 'Client portal development',
    answer:
      'Darsh builds private client portals where customers sign in to see invoices, project status, files and contracts, and to sign documents or ask for help. They suit professional firms, agencies and contractors with ongoing clients. We are based in Fishers and work with companies in Carmel, Indianapolis and Central Indiana.',
    intro: [
      'A client portal is a signed-in area where each client finds everything you share with them. They see all of their own information and none of anyone else’s.',
      'It takes over from the long email thread. Both sides open the same page and see the same current version.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        '"Can you resend the invoice?" "Where are we on this?" "Did you get my file?" Each question takes a couple of minutes and interrupts someone. The answer may also depend on whom the client asks. A portal lets clients look up the routine answers themselves.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses with ongoing clients and paperwork that currently send invoices, documents and updates by email, one at a time.',
    },
    featureNotes: {
      'View invoices':
        'Every invoice and its status in one list, available whenever the client needs it.',
      'Check project status':
        'The current stage, recent progress and anything you are waiting on from them.',
      'Upload files':
        'Documents and photos go straight onto the right job.',
      'Sign documents':
        'Contracts and approvals signed online, with a record of who signed and when.',
      'Request support':
        'One place for questions and change requests, each tracked and assigned.',
    },
    outcomes: [
      { title: 'Fewer status emails', body: 'Clients can answer routine questions without waiting for your team.' },
      { title: 'One shared record', body: 'Files, invoices and signed documents sit together, so nobody rebuilds a history from email.' },
      { title: 'A better client experience', body: 'The portal carries your name, colors and wording from sign-in onward.' },
    ],
    industries: [
      { name: 'Accounting and bookkeeping', body: 'Document requests, uploads and a checklist of what is still missing.' },
      { name: 'Law and consulting', body: 'Agreements, matter or project updates and private file sharing.' },
      { name: 'Remodelers and builders', body: 'Stages, selections, change approvals and progress photos.' },
      { name: 'Agencies and studios', body: 'Drafts, feedback, approvals and invoices for each project.' },
    ],
    technologies:
      'Portals are built with Node.js and Next.js or Express. Firebase handles sign-in and storage, and Stripe handles card payments when invoices are paid online.',
    examples: [
      { id: 'ingenium', text: 'Clients and engineers sign in to one place for proposals, chat, meetings and payments, with each side seeing its own work.' },
      { id: 'bilisan-qawmihi', text: 'Sessions, homework, exams and messages are kept behind one sign-in.' },
    ],
    faqs: [
      { q: 'Are documents signed in a portal legally valid?', a: 'US law recognizes electronic signatures for most business contracts. The portal records who signed and when. Some documents have special rules, so check those with your attorney.' },
      { q: 'How is one client’s information kept private from another’s?', a: 'Each account is tied to its own records, and the server checks that link on every request. Staff access is limited by role.' },
      { q: 'Can clients pay invoices in the portal?', a: 'Yes. Card payments can run through Stripe, and the invoice is marked paid when the payment goes through.' },
      { q: 'Can the portal be part of our current website?', a: 'Usually. It can sit at an address such as portal.yourcompany.com with a sign-in link on your site, so the site itself can stay as it is.' },
    ],
    related: ['web-app-development', 'admin-dashboards', 'customer-management'],
  },

  'admin-dashboards': {
    seoTitle: 'Custom Admin Dashboard Development',
    metaDescription:
      'A custom admin dashboard to manage products, staff, orders, appointments and inquiries on one screen, with reports based on your live business data.',
    h1: 'Custom admin dashboard development',
    answer:
      'Darsh builds custom admin dashboards that let owners and staff manage products, people, orders, inquiries and website content from one place. A website we build can come with one. We also build dashboards that bring existing tools together for businesses in Fishers, Indianapolis and Central Indiana.',
    intro: [
      'An admin dashboard is the back office of your business. Your team signs in to change prices, work through today’s orders, answer inquiries and see how the month is going.',
      'We design it around daily work. The things people do twenty times a day take one click, and rarer tasks are easy to find. Roles decide who can see and change what.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'When a business runs on four or five tools, someone has to carry information between them. They copy numbers, check two screens to answer one question and rebuild the same monthly report. Bringing daily work together removes the copying.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Owners who want one screen in place of a row of browser tabs, and small teams where people need different levels of access to the same information.',
    },
    featureNotes: {
      'Manage products':
        'Add items, edit prices, upload photos and hide what is out of season, without a developer.',
      'Manage employees':
        'Accounts and permissions, so the front desk, a technician and the owner each see what they need.',
      'Appointments & orders':
        'A live list of what is booked, paid, ready and in need of attention.',
      'Customer inquiries':
        'Website messages in one inbox, each with an owner and a status.',
      'Generate reports':
        'Sales, jobs, stock or staff activity, current when you open the page and ready to export.',
    },
    outcomes: [
      { title: 'One screen for the day', body: 'Answering a customer no longer means checking three systems.' },
      { title: 'Changes without a developer', body: 'Prices, photos, staff and text are yours to edit.' },
      { title: 'Consistent numbers', body: 'Reports read from live data with agreed definitions, so two people asking the same question get the same answer.' },
    ],
    industries: [
      { name: 'Home service companies', body: 'Services, service areas, pricing and website photos kept up to date by the office.' },
      { name: 'Shops and cafes', body: 'Menus, opening hours, orders and seasonal products.' },
      { name: 'Marketing and media teams', body: 'Pages, images and video published by editors, in more than one language if needed.' },
      { name: 'Multi-site businesses', body: 'One view across locations, with local managers limited to their own.' },
    ],
    technologies:
      'Dashboards run in the browser using Next.js or Express on Node.js, with Firestore for live data and REST APIs to read from other tools.',
    examples: [
      { id: 'infinite-comfort', text: 'The owner of this central Indiana HVAC company updates services, content, pricing and photos from the dashboard we built.' },
      { id: 'najah7', text: 'Non-technical editors manage a site in Arabic and English, including its services, pricing and photos.' },
    ],
    faqs: [
      { q: 'Can a dashboard pull data from software we already use?', a: 'Yes, where that software offers an API or a reliable export. We check access and limits for each tool before promising a live connection.' },
      { q: 'Will our staff need training to use it?', a: 'We aim for screens that make sense to someone who knows the job. You also get documentation, and staff can try working versions before launch.' },
      { q: 'Can we see who changed something?', a: 'Yes. Important changes can be logged with the person, the time and the old value. Tell us which records matter most.' },
      { q: 'Does the dashboard work on a phone?', a: 'Yes. We ask which tasks people do away from a desk and design those for a small screen first.' },
    ],
    related: ['internal-software', 'inventory-management', 'ecommerce'],
  },

  'ai-automation': {
    seoTitle: 'AI Chatbots and Automation for Small Business',
    metaDescription:
      'AI chatbots that answer common questions, sort leads, book appointments and draft replies from your own information, with a clear handoff to a person.',
    h1: 'AI chatbots and automation for small businesses',
    answer:
      'Darsh builds AI chatbots and assistants that answer common customer questions, sort inquiries, book appointments and draft email replies. They use your own prices, policies and availability, and pass a conversation to a person when they should. We serve small businesses in Indianapolis, Fishers and Central Indiana.',
    intro: [
      'AI helps most with work that is frequent, repetitive and easy to check: the same fifteen questions, the first sort of an inquiry, the draft a person approves.',
      'We decide with you what it may say, what it must pass on and what it must never claim. An assistant that invents an answer is worse than none, so handing over to a person is part of the design.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Customers ask about hours, prices, service areas, open times and orders. Answering by hand is slow for them and pulls your staff off other work. Questions sent after closing wait until morning, when the customer may have already chosen someone else.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses that get more questions than they can answer promptly, especially when most of them have the same few answers.',
    },
    featureNotes: {
      'AI chatbots & FAQ bots':
        'An assistant that answers from your policies, prices and service area, and offers a person when it does not know.',
      'Automated customer support':
        'First replies, order or job lookups and routing, with the conversation saved for whoever takes over.',
      'Lead qualification':
        'A few useful questions about need, place and urgency, summarized for your team.',
      'AI appointment booking':
        'A chat that ends with a real time on your calendar, checked against live availability.',
      'AI email responses':
        'Draft replies in your tone for a person to edit and send.',
    },
    outcomes: [
      { title: 'Quick answers at any hour', body: 'Routine questions get a reply when they are asked, including evenings and weekends.' },
      { title: 'More time for judgment', body: 'Your staff spend less of the day repeating themselves and more on conversations that need them.' },
      { title: 'Limits you control', body: 'Conversations are logged, so you can read what was said and tighten the rules.' },
    ],
    industries: [
      { name: 'Home services', body: 'Is my town covered, is this urgent, and when can someone come.' },
      { name: 'Restaurants and cafes', body: 'Hours, menu, catering and allergy questions, with anything uncertain sent to staff.' },
      { name: 'Property managers', body: 'Maintenance requests collected with photos, address and urgency.' },
      { name: 'Online shops', body: 'Order status, returns and product questions based on your store’s data.' },
    ],
    technologies:
      'The assistant connects to a language model through an API and to your own data through Node.js services and Firestore. We discuss which model provider sees your data before you commit.',
    examples: [],
    faqs: [
      { q: 'What stops an AI chatbot from giving wrong answers?', a: 'We limit it to approved information, set topics it must pass on, and test it with awkward questions. No AI system is right every time, so prices, bookings and policies should be looked up from your data and logs should be reviewed.' },
      { q: 'Can the chatbot hand a conversation to a real person?', a: 'Yes. It can alert your team with the conversation attached, or take contact details when you are closed.' },
      { q: 'Are there running costs for an AI assistant?', a: 'Yes. Model providers usually charge by use, on top of hosting. We estimate this from your message volume while scoping, and can set usage limits.' },
      { q: 'What information do you need to set one up?', a: 'Your common questions, current prices, policies and service area, plus some real past messages with private details removed.' },
    ],
    related: ['process-automation', 'booking-scheduling', 'customer-management'],
  },

  'process-automation': {
    seoTitle: 'Business Process and Workflow Automation',
    metaDescription:
      'Connect the tools you use and automate the steps between them: invoices, contracts, follow-ups, review requests and data entry, with a log of every action.',
    h1: 'Business process automation and integration',
    answer:
      'Darsh automates routine office work and connects the software small businesses already use. When a job, order or form changes, the system can send the invoice, prepare the contract, follow up and update other tools. We are based in Fishers and work with companies throughout Central Indiana.',
    intro: [
      'Business process automation covers the steps between your tools. A job is finished, so an invoice should go out, the customer should be thanked and the books should be updated.',
      'We start by writing down what happens today, including the parts only one person knows. Then we automate the steps that follow a clear rule and leave decisions to people.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Manual handoffs lose money quietly. Invoices go out late, follow-ups are skipped in a busy week, and the same customer is typed into three systems with three spellings. These steps depend on someone remembering at the moment they have twenty other things to do.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses with many repeatable steps. If you can say "when this happens, we always do that," the task is a good candidate.',
    },
    featureNotes: {
      'Auto-send invoices':
        'An invoice created and sent when a job or order reaches the right stage, with reminders if it stays unpaid.',
      'Generate contracts':
        'Your template filled with the right names, dates and terms, ready for review and signature.',
      'Follow up with leads':
        'Timed messages that stop as soon as the person replies.',
      'Send review requests':
        'A request sent when the work is finished, using the same record that closed the job.',
      'Move data between systems':
        'Website, CRM, calendar and accounting kept in agreement, with a rule for which one wins.',
    },
    outcomes: [
      { title: 'Less retyping', body: 'Information is entered once and passed along to the places that need it.' },
      { title: 'Steps that happen every time', body: 'A busy Friday no longer decides whether an invoice goes out.' },
      { title: 'A log you can check', body: 'Each automatic action records what ran, when and with which data.' },
    ],
    industries: [
      { name: 'Contractors', body: 'A completed job starts the invoice, the photo record and the review request.' },
      { name: 'Professional services', body: 'A signed proposal opens the project, requests documents and schedules billing.' },
      { name: 'Online sellers', body: 'New orders reach packing, stock and bookkeeping without copying.' },
      { name: 'Property and rental businesses', body: 'Renewal dates, notices and recurring charges run on schedule.' },
    ],
    technologies:
      'Automations run as Node.js services that connect to your tools through REST APIs, with Stripe events for payments. Where a tool has no API, a scheduled file import may work.',
    examples: [
      { id: 'yasin-studio', text: 'When someone submits a shoot inquiry, the details are collected in one form and the client receives a confirmation email automatically.' },
    ],
    faqs: [
      { q: 'Which process should we automate first?', a: 'Choose one that is frequent, follows clear rules and causes trouble when it is missed. Invoicing after a completed job is a common starting point.' },
      { q: 'What happens when an automated step fails?', a: 'The failure is logged and someone you choose is alerted. We also plan for retries that will not send the same invoice twice.' },
      { q: 'Can automation wait for a person to approve something?', a: 'Yes. Large invoices, unusual contracts or first messages to a new client can pause until someone approves them.' },
      { q: 'Would an off-the-shelf connector tool be enough?', a: 'For a simple link between two popular apps, it often is. Custom work suits processes with several conditions, high volume, or a tool that no connector supports.' },
    ],
    related: ['ai-automation', 'internal-software', 'reviews-reputation'],
  },

  'inventory-management': {
    seoTitle: 'Custom Inventory Management Software in Indiana',
    metaDescription:
      'Custom inventory systems with barcode scanning, low-stock alerts, purchase orders and multi-location stock. For businesses near Indianapolis and Noblesville.',
    h1: 'Custom inventory management software',
    answer:
      'Darsh builds custom inventory management systems for small businesses in Noblesville, Fishers, Indianapolis and the rest of Central Indiana. A system can cover products, parts, tools, warehouse locations, purchase orders and barcode or QR scanning. We agree on the scope and cost before building, and you own the source code.',
    intro: [
      'Inventory software answers three questions: what do we have, where is it, and what should we order. We build it around how your stock moves, whether you count by unit, case, batch, size or serial number.',
      'It can track more than goods for sale. Tools and equipment can be checked out to a person and returned. Each service van can be its own location, so a technician records a part when it is used and the office knows what to restock.',
    ],
    problem: {
      title: 'When the count stops being reliable',
      body:
        'A spreadsheet updated after the fact drifts away from the shelf. You sell something you cannot ship, or buy more of an item sitting in another building. Usually stock moved and nobody recorded it, so we start by making each movement quick to record.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Small businesses that hold stock, parts or equipment and have outgrown a shared file. The need is clearest once stock sits in several places or several people move it.',
    },
    featureNotes: {
      'Product tracking':
        'Live quantities for each product and variant, with photos, suppliers, costs and your own item codes. Assets such as tools can show who has them and when they are due back.',
      'Low-stock alerts':
        'A reorder point for each item, and for each location if needed, with a message to the person who does the buying.',
      'Purchase orders':
        'Create and send orders to suppliers, then receive them in full or in part. Stock on order is shown separately.',
      'Warehouse management':
        'Aisles, shelves and bins, plus receiving, picking and cycle counts, so staff know where to look.',
      'Barcode and QR scanning':
        'Scan with a phone camera or a handheld scanner to receive, move, count or check out an item. The system can print codes for items that arrive without one.',
      'Multiple locations':
        'Separate counts for each shop, warehouse, storage unit or van. A transfer leaves one place and arrives in another, so items in transit are not lost.',
      'Transaction history':
        'Every receipt, sale, transfer and correction keeps its date, person and reason. When a count looks wrong, you can trace it.',
      'Reports and dashboards':
        'Stock value, slow movers, usage by job and items to reorder, on screen or exported to a spreadsheet.',
      'User permissions':
        'A warehouse worker can receive and move stock without seeing costs. Corrections above a limit can wait for a manager.',
      'Connections to your other tools':
        'Online store orders can reduce stock, and purchases can go to accounting as an export or through an API when the product offers one.',
    },
    outcomes: [
      { title: 'A count you can act on', body: 'Stock changes as work happens, so buying and selling decisions use the current number.' },
      { title: 'Better buying', body: 'Usage history shows which items to reorder and which ones to stop buying.' },
      { title: 'A system you keep', body: 'The source code, documentation and stock data are yours.' },
    ],
    industries: [
      { name: 'Contractors and service fleets', body: 'Parts by van and shop, tools signed out to technicians, and materials charged to the right job.' },
      { name: 'Retailers and online stores', body: 'Sizes and colors, and one count shared by the counter and the website.' },
      { name: 'Wholesalers and distributors', body: 'Cases and single units, stock held for customer orders, bins, and partial deliveries from suppliers.' },
      { name: 'Cafes, food and drink', body: 'Ingredients and packaging, use-by dates, and the units you buy in against the units you use.' },
    ],
    technologies:
      'We build the web system with Node.js, Next.js and Firestore, and connect other tools through REST APIs. Scanning can run in the browser or in an iOS and Android app.',
    examples: [],
    comparison: {
      title: 'Custom system, off-the-shelf product or spreadsheet?',
      lede: 'Each can be the right answer. This is how they usually compare for a small business.',
      columns: ['', 'Custom system', 'Off-the-shelf product', 'Spreadsheet'],
      rows: [
        ['Time to start', 'Longest, since it has to be designed and built', 'Short, once items are set up', 'Immediate'],
        ['Upfront cost', 'Highest', 'Low to moderate', 'Little or none'],
        ['Ongoing cost', 'Hosting, plus any changes you ask for', 'Subscription, often by user, location or order volume', 'Staff time spent updating and fixing it'],
        ['Fit with your process', 'Built around your steps and terms', 'Good for common processes, with settings to adjust', 'Flexible, but nothing enforces the rules'],
        ['Scanning', 'Designed for your labels and devices', 'Common, sometimes on higher plans', 'Possible, but easy to put in the wrong cell'],
        ['Several people and locations', 'Roles and transfers set up your way', 'Usually supported, within plan limits', 'Gets difficult as more people edit'],
        ['Connections', 'Any tool with a usable API or export', 'Ready-made for popular tools', 'Mostly manual import and export'],
        ['Ownership', 'You own the source code and data', 'You own your data and rent the software', 'You own the file'],
      ],
      advice:
        'Buy off the shelf when your process is common, a product already connects to your store and accounting, and you need it running soon. Stay with a spreadsheet if one person manages a short list. Consider custom when you keep paying for workarounds, need unusual rules, or want stock tied closely to jobs, vans or a customer portal.',
    },
    build: {
      title: 'How an inventory project goes',
      steps: [
        { title: 'Map how stock moves', body: 'We list every way an item arrives, moves, gets used, comes back or is written off, and who does it. This sets the scope and the cost you approve.' },
        { title: 'Clean up and import your list', body: 'Your existing spreadsheet becomes the starting catalog. We flag duplicates, missing codes and mixed units, and you check a sample before the full import.' },
        { title: 'Pilot in one location', body: 'One shop, storeroom or van uses the system with real stock. We compare its numbers with a physical count and fix what slows people down.' },
        { title: 'Roll out and hand over', body: 'Other locations join after an opening count. You receive the source code and documentation when the work is complete.' },
      ],
    },
    faqs: [
      { q: 'Who builds custom inventory management systems near Noblesville, Indiana?', a: 'Darsh does. We are a small custom software company based in Fishers, next to Noblesville, and we serve businesses in both cities and across Central Indiana. Other software firms in the area take on custom systems too, so compare scope, cost and code ownership.' },
      { q: 'Do we need special barcode scanners, or can we use phones?', a: 'Phones are fine for occasional scans. For long counting sessions, a handheld scanner is faster. Many act like a keyboard, so one you already own may work.' },
      { q: 'Can you import our inventory spreadsheet?', a: 'Yes. Send us a copy early, even if it is messy. We match its columns to the new system, and a physical count before going live gives you a clean start.' },
      { q: 'Can one system track stock at several locations and on service vans?', a: 'Yes. Each shop, warehouse or van has its own count and reorder levels. Managers see the total and where it is.' },
      { q: 'What does a custom inventory system cost?', a: 'It depends on the number of locations and user roles, scanning needs, connections to other software and the condition of your data. We quote after the scope is clear, and you approve the cost before we build. Starting with one location keeps the first release smaller.' },
      { q: 'Do we own the inventory software and its source code?', a: 'Yes. You own the source code and documentation, and your stock data stays yours. Another developer can work on it later.' },
      { q: 'Should we build an inventory system or buy one?', a: 'Try a ready-made product first if you buy, store and sell in a standard way. Building is worth a look when stock must connect to something specific to you, such as jobs, equipment or customer pricing.' },
      { q: 'Can inventory connect to our online store and accounting software?', a: 'Usually, if those products offer an API or an export. We check your exact plan first, then decide which system holds the official count so the two do not overwrite each other.' },
    ],
    related: ['ecommerce', 'contractor-software', 'admin-dashboards'],
  },

  'internal-software': {
    seoTitle: 'Internal Tools and Custom Company Software',
    metaDescription:
      'Custom internal tools to replace shared spreadsheets: employee records, job tracking, maintenance logs, inspections and safety checks your team can use.',
    h1: 'Custom internal tools and company software',
    answer:
      'Darsh builds internal software for teams whose daily work runs on spreadsheets, paper forms or one person’s memory. Typical tools track jobs, employees, equipment maintenance, inspections and safety checks. We work with small and growing companies in Fishers, Westfield, Indianapolis and nearby.',
    intro: [
      'Internal software is what your own team uses to get the work done. Customers may never see it, but they notice when it fails.',
      'Most companies already have a version of it: a folder of spreadsheets held together by one person’s habits. We build one that still works when that person is on vacation.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Spreadsheets are excellent until several people depend on one. Copies conflict, a formula breaks, and nobody can see who changed what. People then keep private versions, and the shared file stops being true.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Teams with a process of their own, and companies whose records may need to be shown to a customer, insurer or inspector later.',
    },
    featureNotes: {
      'Employee management':
        'Contact details, roles, training and certificate dates, with private fields limited to the right people.',
      'Job tracking':
        'Each job from creation to sign-off, with an owner, a status and its history.',
      'Maintenance tracking':
        'Planned and unplanned work logged against each piece of equipment, with the next due date.',
      'Inspection software':
        'Checklists filled in on a phone, with photos and times attached.',
      'Safety tracking':
        'Incidents, checks and sign-offs recorded as they happen, with open actions assigned to someone.',
    },
    outcomes: [
      { title: 'One current record', body: 'Everyone works from the same information, with permissions and a change history.' },
      { title: 'Evidence when you need it', body: 'Dated entries, photos and names can be found with a search.' },
      { title: 'Tools people will use', body: 'We design for where the job happens, which is often on a phone, outdoors and in a hurry.' },
    ],
    industries: [
      { name: 'Facilities teams', body: 'Work requests, equipment history and recurring checks by building.' },
      { name: 'Inspection companies', body: 'Repeatable forms, photos and a finished report from one visit.' },
      { name: 'Delivery and logistics', body: 'Vehicle checks, driver records and exceptions reported from the road.' },
      { name: 'Schools and training programs', body: 'Sessions, attendance, assignments and staff messages.' },
    ],
    technologies:
      'Internal tools usually run in the browser with Node.js, Express or Next.js and Firebase. An iOS or Android app can be added for work away from a desk.',
    examples: [
      { id: 'bilisan-qawmihi', text: 'Running classes meant keeping sessions, homework, exams and messages in order. The platform we built manages all four together.' },
    ],
    faqs: [
      { q: 'When should a company replace a spreadsheet with software?', a: 'When several people edit it, mistakes in it cost money, or you need to know who changed what. If one person uses it and it works, keep it.' },
      { q: 'Can we start with one department or process?', a: 'Yes, and we recommend it. A small first release shows what people need before other teams depend on it.' },
      { q: 'How do you get staff to use a new system?', a: 'We involve the people who do the work, let them try early versions and cut steps that slow them down. It also helps to choose a date when the old file becomes read-only.' },
      { q: 'Can sensitive employee records be restricted?', a: 'Yes. Access can be set by role and by field, so a supervisor might see training dates without seeing pay or personal details.' },
    ],
    related: ['custom-software-development', 'admin-dashboards', 'inventory-management'],
  },

  'loyalty-programs': {
    seoTitle: 'Customer Loyalty and Rewards Program Software',
    metaDescription:
      'Points, rewards, referrals and member portals built for your business, with one balance in store and online and reward rules that fit your margins.',
    h1: 'Customer loyalty program software',
    answer:
      'Darsh builds loyalty software for cafes, shops, salons and membership businesses in Noblesville, Carmel, Indianapolis and Central Indiana. Customers earn points, redeem rewards and refer friends using one balance in store and online. You set the rules and keep the member list.',
    intro: [
      'A loyalty program gives customers a clear reason to come back. It works best when joining is easy, the balance is obvious and redeeming a reward takes seconds at the counter.',
      'Before building, we work through the numbers with you: what a reward costs, how often regulars buy, and what happens to unused points.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Paper punch cards get lost and tell you nothing about who your regulars are. Many off-the-shelf programs keep that information in their own system or apply the same rules to every business. Happy customers also have no simple way to send a friend and get credit for it.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses built on repeat purchases, and any business with happy customers who would recommend it if asked.',
    },
    featureNotes: {
      'Points systems':
        'Earn by visit, amount or product, with a balance customers and staff can both check.',
      'Rewards':
        'Redeem in person or online, with limits, expiry dates and exclusions you choose.',
      'Referral programs':
        'A personal link or code, with credit given once the friend makes a qualifying purchase.',
      'Membership portals':
        'A signed-in page for status, history, perks and renewal.',
    },
    outcomes: [
      { title: 'A reason to return', body: 'Customers can see what they have earned and how close the next reward is.' },
      { title: 'Referrals you can count', body: 'You can see who sends new customers and thank them properly.' },
      { title: 'A member list you own', body: 'Sign-ups give you direct contact with people who agreed to hear from you.' },
    ],
    industries: [
      { name: 'Coffee shops and cafes', body: 'Quick earning at the counter, with the same balance for orders placed ahead.' },
      { name: 'Salons and wellness', body: 'Rewards for rebooking, prepaid packages and birthday offers.' },
      { name: 'Independent retail', body: 'Points by product type, so low-margin items do not cost you money.' },
      { name: 'Clubs and memberships', body: 'Tiers, renewals and members-only pricing.' },
    ],
    technologies:
      'Balances are stored in Firestore and shared by the counter screen, website and app through REST APIs. Paid memberships can bill through Stripe.',
    examples: [],
    faqs: [
      { q: 'Do customers have to download an app to join?', a: 'No. They can join with a phone number, email or QR code and check their balance in a browser. An app is an option if customers visit often.' },
      { q: 'Can a loyalty program work with our point of sale system?', a: 'It depends on whether your point of sale offers an API. If it does not, staff can use a separate screen or scan a code at the counter. We check this before quoting.' },
      { q: 'How do we avoid giving away too much?', a: 'Work out the cost of a reward as a share of the sales needed to earn it. Then set limits, exclusions and expiry before launch. Rules are easier to loosen later than to tighten.' },
      { q: 'Can you prevent fake referrals or shared accounts?', a: 'You can reduce them. Credit can wait for a completed purchase, repeat details can be flagged, and unusual balances can go to a manager for review.' },
    ],
    related: ['ecommerce', 'reviews-reputation', 'mobile-app-development'],
  },

  'reviews-reputation': {
    seoTitle: 'Google Review Request and Monitoring Software',
    metaDescription:
      'Ask each customer for a Google review after the job, send one polite reminder and see new reviews as they arrive. Fair to customers and easy on your staff.',
    h1: 'Review request and reputation management software',
    answer:
      'Darsh builds software that asks customers for a review after a job or visit, follows up once and alerts you to new reviews. It suits contractors, salons, restaurants and other local businesses in Fishers, Westfield, Indianapolis and Central Indiana. Every customer gets the same invitation, as Google’s rules expect.',
    intro: [
      'Many businesses have far more happy customers than reviews. Often nobody asked, or the request came weeks later. We tie the request to something you already do, such as closing a job, and include a direct link.',
      'Monitoring covers the other half. You hear about a new review when it appears, while there is still time to reply usefully.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'People read reviews before they call a local business. Asking in person is awkward and easy to forget, so a good company can end up with a few old reviews and an unanswered complaint at the top. A steady, polite request to everyone gives a truer picture.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Local businesses that finish a clear job, visit or order and whose public reviews lag behind the work they do.',
    },
    featureNotes: {
      'Google review requests':
        'A message after the job with a link that opens your Google review form.',
      'Automated follow-up emails':
        'One reminder for people who meant to write and forgot. Then it stops.',
      'Review monitoring':
        'New reviews gathered in one place, with an alert to whoever writes the replies.',
      'Customer feedback systems':
        'A private way to raise a problem, offered to everyone along with the public review link.',
    },
    outcomes: [
      { title: 'Requests go out consistently', body: 'Every completed job gets the same invitation, however busy the week is.' },
      { title: 'Problems reach you sooner', body: 'Alerts and private feedback give you a chance to respond while it matters.' },
      { title: 'Honest proof', body: 'Recent reviews from real customers help new ones decide.' },
    ],
    industries: [
      { name: 'Contractors and repair', body: 'A request sent when the technician marks the job complete.' },
      { name: 'Restaurants and cafes', body: 'A follow-up to an online or catering order, with receipt codes for walk-ins.' },
      { name: 'Salons and studios', body: 'A thank-you after the appointment, with frequent visitors asked only occasionally.' },
      { name: 'Auto and equipment service', body: 'Requests linked to the finished work order and pickup date.' },
    ],
    technologies:
      'Requests are sent by a Node.js service connected to your job, booking or order system through a REST API. Contacts and send history are kept in Firestore.',
    examples: [],
    faqs: [
      { q: 'Can you remove a bad Google review?', a: 'No. Only Google can remove one, and only when it breaks Google’s policies. We can help you notice it quickly, reply calmly and keep asking other customers for honest reviews.' },
      { q: 'Can we ask only happy customers for reviews?', a: 'No. Google’s policies prohibit selectively asking for positive reviews. We send the same request to every customer and offer a private feedback option beside it.' },
      { q: 'Can we offer a discount for a Google review?', a: 'No. Google does not allow incentives in exchange for reviews. A polite, well-timed request is the safe approach.' },
      { q: 'How soon after a job should the request go out?', a: 'Usually the same day or the next, once the customer has seen the result. For work that takes time to judge, such as a landscape or a new system, wait a little longer.' },
    ],
    related: ['process-automation', 'loyalty-programs', 'contractor-software'],
  },

  ecommerce: {
    seoTitle: 'Custom E-Commerce and Online Store Development',
    metaDescription:
      'Online stores, order-ahead pickup, subscriptions and wholesale portals built around your products and pricing. See our store for a Noblesville coffee house.',
    h1: 'E-commerce and online store development',
    answer:
      'Darsh builds online stores, pickup ordering, subscriptions and wholesale portals for businesses in Noblesville, Indianapolis and Central Indiana. We built the online store and pickup ordering for Yafa Golden Coffee in Noblesville. Each store follows your own pricing, stock and delivery rules.',
    intro: [
      'We build online selling that fits how you sell: a simple shop, a subscription, a trade portal with customer pricing, or quick reordering for regulars.',
      'The product page is the easy part. Pricing rules, stock, shipping, tax and what happens after the order decide whether a store saves you work or adds to it.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'Store templates handle simple orders well. Trade pricing, minimum quantities, deposits or a cart that mixes subscriptions and single items may need a plugin, then a workaround, then a manual step every day. We build those rules into the store.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Businesses moving from phone and email orders to self-service, and sellers whose pricing, packaging or delivery does not fit a standard checkout.',
    },
    featureNotes: {
      'Online stores':
        'A fast storefront designed for phones first, with a short checkout and products your staff can edit.',
      'Subscriptions':
        'Recurring orders with plan changes, pauses, skipped deliveries and failed-card reminders.',
      'Wholesale portals':
        'Trade accounts with agreed prices, minimum quantities and repeat orders.',
      'Customer ordering systems':
        'Saved lists, order-ahead pickup and account terms for people who buy often.',
    },
    outcomes: [
      { title: 'Orders ready to fulfill', body: 'Prices, quantities and pickup or delivery details are checked before the order reaches you.' },
      { title: 'Fewer calls to place an order', body: 'Regulars and trade customers can order when it suits them.' },
      { title: 'A store joined to the business', body: 'Stock, customers and orders can feed your other systems.' },
    ],
    industries: [
      { name: 'Food and drink', body: 'Pickup times, choices such as size and milk, catering requests and packaged goods.' },
      { name: 'Specialty retail', body: 'Products with many options, bundles and small-batch stock.' },
      { name: 'Suppliers and wholesalers', body: 'Customer price lists, case quantities and purchase order numbers.' },
      { name: 'Makers and local brands', body: 'Made-to-order items, deposits and clear lead times.' },
    ],
    technologies:
      'Stores are built with Next.js or Express on Node.js, with product data in Firestore. Stripe handles checkout and recurring payments, so card numbers are not stored in your store’s database.',
    examples: [
      { id: 'yafa-golden-coffee', text: 'A Noblesville coffee house sells online and takes orders ahead for in-store or drive-thru pickup. Catering, wholesale and franchise customers each have their own path.' },
    ],
    faqs: [
      { q: 'Do you build online stores for local pickup?', a: 'Yes. The store we built for Yafa Golden Coffee in Noblesville offers in-store and drive-thru pickup. Pickup hours, preparation time and order limits can follow your own rules.' },
      { q: 'Is a hosted store platform a better choice for us?', a: 'It often is for a standard catalog with ordinary shipping. A custom store suits unusual pricing, trade accounts, pickup rules or a close connection to your own systems.' },
      { q: 'Can retail and wholesale customers use the same store?', a: 'Yes. Trade customers can sign in to see their own prices and minimums, while the public sees retail prices.' },
      { q: 'Can you move products from our current store?', a: 'Usually. Most platforms export products and customers. We also redirect old page addresses, so existing links and search results still work.' },
    ],
    related: ['inventory-management', 'loyalty-programs', 'web-app-development'],
  },

  'contractor-software': {
    seoTitle: 'Contractor and Field Service Software, Indiana',
    metaDescription:
      'Custom software for HVAC, plumbing, roofing, landscaping and cleaning companies: estimates, invoices, job scheduling, routes and technician updates.',
    h1: 'Contractor and field service software',
    answer:
      'Darsh builds custom software for HVAC, plumbing, electrical, roofing, landscaping and cleaning companies in Indianapolis, Hamilton County and Central Indiana. It connects estimates, scheduling, routes, technician updates and invoices. We also build contractor websites, including the one for Infinite Comfort, a central Indiana HVAC company.',
    intro: [
      'A service business runs on a chain: a call comes in, someone quotes it, a technician goes out, the work is done and an invoice follows. When each step lives in a different place, details fall between them.',
      'We join the steps. The estimate becomes the job, the job goes on the schedule and the finished job becomes the invoice, with notes and photos attached throughout.',
    ],
    problem: {
      title: 'The problem it solves',
      body:
        'The costly mistakes are ordinary ones. A quote written on site is never typed up. An invoice goes out two weeks late. Two technicians cross town in opposite directions. A customer asks when someone will arrive, and the office does not know.',
    },
    audience: {
      title: 'Who it’s for',
      body:
        'Trade and service companies with crews on the road, where the office and the field both need to see the same job.',
    },
    featureNotes: {
      'Estimates & invoices':
        'Quotes built on site from your price list and turned into an invoice when the job is signed off.',
      'Route planning':
        'The day’s jobs put in a sensible order to cut driving between calls.',
      'Job scheduling':
        'A board showing who is where, what is unassigned and where an emergency call could fit.',
      'Technician tracking':
        'Status from the field, such as on the way, on site or complete, with notes and photos.',
    },
    outcomes: [
      { title: 'Quote to invoice without retyping', body: 'Details entered once follow the job, so billing can start when the work ends.' },
      { title: 'Better use of the day', body: 'A planned order of jobs leaves less time lost between them.' },
      { title: 'An office with answers', body: 'Staff can see job status and tell the customer without calling the van.' },
    ],
    industries: [
      { name: 'HVAC', body: 'Equipment history by address, maintenance plan visits and urgent no-heat calls.' },
      { name: 'Plumbing and electrical', body: 'On-site pricing, parts used and photos of the finished work.' },
      { name: 'Roofing', body: 'Measurements, material lists, project stages and weather delays.' },
      { name: 'Landscaping and cleaning', body: 'Recurring visits, crew routes, site instructions and seasonal contracts.' },
    ],
    technologies:
      'The office side runs in a browser with Node.js, Next.js and Firestore. Technicians can use a mobile web page or an iOS and Android app, and Stripe can take card payments.',
    examples: [
      { id: 'infinite-comfort', text: 'For this HVAC company we built the website and an admin dashboard. Emergency service comes first, the towns served are named, and the owner updates services and prices.' },
    ],
    faqs: [
      { q: 'Should we buy field service software or build our own?', a: 'Many contractors are well served by a ready-made product, so try one first. Build when you pay for several tools that do not connect, your pricing is unusual, or one missing step causes daily trouble.' },
      { q: 'Can you build one missing piece and keep our current system?', a: 'Yes, if your current system lets other software connect. An estimate tool or a customer status page can be a sensible first project.' },
      { q: 'Can technicians use it on the phones they already have?', a: 'Yes. A mobile web page works on most recent phones with nothing to install. We suggest an app when you need offline work or frequent notifications.' },
      { q: 'Does technician tracking mean following staff by GPS?', a: 'It does not have to. Many companies only need a status tap for on the way, on site and done. If you want location data, decide when it is collected and tell your staff.' },
    ],
    related: ['booking-scheduling', 'inventory-management', 'mobile-app-development'],
  },
};

/** One service by slug, or null. The route uses this for its 404 decision. */
export function getService(slug) {
  return services.find((s) => s.slug === slug) || null;
}

/**
 * Long-form copy for a service. Returns null when a service has no entry yet;
 * views/service.ejs falls back to the tagline and feature list.
 */
export function getServiceDetail(slug) {
  return serviceDetails[slug] || null;
}
