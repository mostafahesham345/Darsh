/* =============================================================================
   Guides: /guides/<slug>
   -----------------------------------------------------------------------------
   Each guide answers one question a business owner asks before hiring anyone.

   To add one, copy an entry in `guides` and change every field:
     slug, path        path is always '/guides/<slug>'. Never change a live one.
     crumb, eyebrow    Short breadcrumb label, and the label above the heading.
     seoTitle          Ends in " | Darsh", 62 characters at most.
     metaDescription   120-158 characters, unique on the site.
     h1, lede          The question, then a direct 40-60 word answer that still
                       makes sense when quoted alone.
     published         Never changes. `updated` changes when the text does.
     sections[]        { title, body[], list?[], table?{ head[], rows[][] },
                       link?{ href, label } }. Link only to pages that exist.
     faqs[]            Three { q, a }. A question may appear once on the site.
     sources[]         { title, url }. Only pages someone opened and used.
     related[]         2-3 service slugs from lib/services-data.js.

   Before writing, check that no service page or /faq already answers the
   question. All text is plain text, not HTML. American spelling, short
   sentences, no em dashes. No invented clients or numbers, no Darsh prices or
   timelines, and no legal statement without an official source. Say when the
   reader should not hire us.
   ============================================================================= */

/** The list page at /guides. */
export const guidesIndex = {
  path: '/guides',
  crumb: 'Guides',
  type: 'CollectionPage',
  seoTitle: 'Software Buying Guides for Small Businesses | Darsh',
  metaDescription:
    'Plain guides for small business owners: when to replace a stock spreadsheet, whether to buy or build software, and how to choose a developer.',
  eyebrow: 'Guides',
  h1: 'Guides to buying and building software',
  lede: 'Straight answers to questions owners ask before they spend money on software, including when not to hire anyone.',
};

export const guides = [
  {
    slug: 'when-to-replace-inventory-spreadsheet',
    path: '/guides/when-to-replace-inventory-spreadsheet',
    crumb: 'When to replace an inventory spreadsheet',
    eyebrow: 'Guide',
    published: '2026-12-29',
    updated: '2026-12-29',
    seoTitle: 'When to Replace Your Inventory Spreadsheet | Darsh',
    metaDescription:
      'Signs your stock has outgrown a spreadsheet, signs it has not, a simple shelf test to run first, and how to switch without carrying bad counts across.',
    h1: 'When should you move inventory out of a spreadsheet?',
    lede: 'Move when the sheet is regularly wrong about what is on the shelf and those errors cost you sales, time or extra buying. That usually happens once several people, places or sales channels change the stock. If one person keeps a short list and the counts match, stay with the spreadsheet.',
    sections: [
      {
        title: 'Start with a shelf test',
        body: [
          'Before you look at any software, find out how wrong the sheet is. Pick about 20 items: some fast sellers, some expensive ones and some that rarely move. Write down what the sheet says, then count the shelf.',
          'For each mismatch, try to find the cause. A sale nobody recorded is a different problem from a delivery typed in twice, or from one item listed under two names. Repeat the test a couple of weeks later.',
          'If nearly everything matches, you do not have an inventory software problem. If the same kinds of mistakes come back, you now have a list of what a new system must prevent. That list is more useful than any feature chart.',
        ],
      },
      {
        title: 'Signs it is time to move',
        body: [
          'One of these on a bad day is normal. Two or three every week is a pattern.',
        ],
        list: [
          'You sell or promise items that turn out not to be there.',
          'You reorder something, then find a box of it in another room, shop or van.',
          'People walk to the shelf because nobody trusts the number on the screen.',
          'More than one copy of the file is in use, and they disagree.',
          'Stock sits in several places, or sells both online and at a counter.',
          'Only one person understands the file, and ordering stops when they are away.',
          'You cannot say who changed a count, or why.',
        ],
      },
      {
        title: 'When to keep the spreadsheet',
        body: [
          'A spreadsheet is cheap, familiar and easy to change. Those are real advantages, and a new system takes them away in exchange for structure. Keep the sheet if one person updates it, the list is short, everything is in one place and an occasional mistake does little harm.',
          'Also wait if the way you handle stock is about to change, for example because you are moving, dropping a product line or opening a second shop. Settle the process first. Software set up around the old one will need setting up again.',
          'And wait if the real trouble is that people do not record what they take. A new system can make recording quicker, but it cannot make anyone do it. Fix the habit with a clipboard or a simple form, and see how far that gets you.',
        ],
      },
      {
        title: 'Try fixing the sheet first',
        body: [
          'Many spreadsheet problems are really setup problems. Repairing the sheet may be all you need, and it makes a later move easier.',
          'You may already have a change log, too. In current versions of Excel, the Show Changes feature lists who edited a cell, when, and what it held before. Microsoft says it covers the past 365 days.',
        ],
        list: [
          'Keep one shared online file and delete or lock the old copies.',
          'Give every item one code that never changes, and one row.',
          'Pick one unit for each item, such as each, box or case.',
          'Use dropdown lists for locations and reasons, so spelling cannot split a total.',
          'Record movements on their own tab, with a date, person and reason, and let a formula work out the count.',
          'Count a few items each week and correct the sheet, instead of saving it all for one big count.',
        ],
      },
      {
        title: 'Which next step fits',
        body: ['Leaving a spreadsheet does not have to mean a custom system. Match the step to the problem.'],
        table: {
          head: ['What is going wrong', 'Sensible next step'],
          rows: [
            ['Duplicate names, old copies, messy units', 'Clean up the sheet and keep it'],
            ['Shop sales do not reduce the count', 'Check whether your point of sale or online store already tracks stock'],
            ['Several people and locations, ordinary buying and selling', 'Try a ready-made inventory product'],
            ['Stock is tied to jobs, vans, equipment or your own unusual rules', 'Try a ready-made product, then compare it with a custom system'],
            ['Nobody records what they take', 'Fix the routine before buying anything'],
          ],
        },
        link: { href: '/services/inventory-management', label: 'Compare custom, ready-made and spreadsheet inventory' },
      },
      {
        title: 'How to switch without carrying the mess over',
        body: [
          'Most of the work is in the data. A new system filled with old mistakes will lose people’s trust in its first week.',
          'Clean the item list first, and leave out things you no longer stock. Start with one location or one product group. Do a physical count right before the new system goes live there, and enter that count instead of the old number.',
          'Choose a date when the spreadsheet becomes read-only. Running both for long means neither one is right. Then repeat the shelf test from the start of this guide. If the numbers are not better, find out why before you add the next location.',
        ],
      },
      {
        title: 'When not to call us',
        body: [
          'Darsh builds custom inventory systems, so we have an interest in the answer. If your buying, storing and selling work much like any other shop’s, try a ready-made product before paying anyone to build one. Talk to a developer when you have tried that and can name the step it could not handle.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How many items are too many for an inventory spreadsheet?',
        a: 'There is no fixed number. A long list that one person updates can work well, while a short list changed by five people in three places can fail. Judge it by how often the sheet and the shelf disagree.',
      },
      {
        q: 'Is Google Sheets better than Excel for tracking stock?',
        a: 'For a small shared list, either can work. What matters is that everyone edits one online file and nobody emails copies around. Choose the one your staff already use.',
      },
      {
        q: 'Should we count everything before switching inventory systems?',
        a: 'Count whatever is going live. If you start with one location or product group, count that part just before it moves over. You do not have to close the whole business to count it all at once.',
      },
    ],
    sources: [
      {
        title: 'Capterra: Inventory Management (Excel vs. Software) for Small Businesses',
        url: 'https://www.capterra.com/resources/inventory-management-excel/',
      },
      {
        title: 'Microsoft Support: Show changes made in a workbook',
        url: 'https://support.microsoft.com/excel/show-changes-that-were-made-in-a-workbook',
      },
    ],
    related: ['inventory-management', 'internal-software', 'process-automation'],
  },
  {
    slug: 'custom-software-or-off-the-shelf',
    path: '/guides/custom-software-or-off-the-shelf',
    crumb: 'Custom software or off-the-shelf',
    eyebrow: 'Guide',
    published: '2026-12-29',
    updated: '2026-12-29',
    seoTitle: 'Custom Software or Off-the-Shelf? How to Decide | Darsh',
    metaDescription:
      'A practical way to choose between buying software and having it built: test a product with real work, compare the full cost, and know when to do neither.',
    h1: 'Custom software or off-the-shelf: how do you decide?',
    lede: 'Buy off-the-shelf software when your process is common and a product handles the steps that matter. Consider custom software when you have tried real products, can name the important step they all miss, and expect to need it for years. If only one piece is missing, build that piece and keep the rest.',
    sections: [
      {
        title: 'Buying is the right starting point',
        body: [
          'Accounting, payroll, email and basic scheduling work much the same way in most companies. Products for those jobs already exist, someone else keeps them running, and you can start soon. Having your own version built would mean paying to solve a solved problem.',
          'So the useful question is not which option is better. It is whether your business has a step that ordinary products handle badly, and whether that step matters enough to pay for.',
        ],
      },
      {
        title: 'Test a product with real work',
        body: [
          'Sales demos show the easy path. Your own work has exceptions, so test with those.',
          'Write down the five to ten things the software must do. Mark the ones you cannot work without. Then take two or three products that offer a trial and run last week’s actual orders, jobs or bookings through each one, including the most awkward one.',
          'Sort whatever goes wrong into three groups. Some gaps are only unfamiliar, and will pass. Some are annoying but harmless. A few stop the work or force staff to keep a second record somewhere else. Only that last group is a reason to think about custom software.',
        ],
      },
      {
        title: 'What points each way',
        body: ['Few businesses land entirely in one column. Look at which side holds the rows you care about most.'],
        table: {
          head: ['Question', 'Points to buying', 'Points to building'],
          rows: [
            ['Is the process common in your trade?', 'Yes, others do it the same way', 'No, and customers choose you partly because of it'],
            ['What do products miss?', 'Small preferences', 'A step the work depends on'],
            ['Could you change your process instead?', 'Yes, with little harm', 'No, or it would make the service worse'],
            ['How settled is the process?', 'Still changing', 'Stable enough to describe step by step'],
            ['How soon do you need it?', 'Right away', 'You can wait for it to be designed and tested'],
            ['Can someone on your side give it time?', 'Not at the moment', 'Yes, to answer questions and try early versions'],
            ['How long will you use it?', 'Not sure yet', 'For years'],
          ],
        },
      },
      {
        title: 'Compare the whole cost',
        body: [
          'A subscription looks cheap by the month, and a build looks expensive on day one. Neither figure is the whole cost. Pick a period, such as five years, and add up both sides.',
          'Custom software also costs money after launch. It needs hosting, security updates and changes when a connected service changes. One Entrepreneur article suggests budgeting roughly a fifth of the original build cost each year for upkeep. That is one writer’s rule of thumb, so ask any developer what they expect for your project.',
        ],
        list: [
          'For a product: the plan you would really need, every user, paid add-ons, setup, training, and the staff time spent on workarounds.',
          'For a build: design and development, moving your data, hosting, upkeep, later changes, and your own team’s time during the project.',
          'For both: what it would take to leave. Ask how you get your data out, and in what format.',
        ],
        link: { href: '/services/custom-software-development', label: 'How we approach custom software' },
      },
      {
        title: 'The middle options people skip',
        body: [
          'The choice is often presented as all or nothing. These steps usually come first, because they are smaller and easier to undo.',
        ],
        list: [
          'Use more of what you have. Check whether a tool you already pay for has the feature switched off or sitting unused.',
          'Connect two products. If the trouble is typing the same thing twice, a link between them may be enough.',
          'Build only the missing piece. Keep the accounting or booking product, and add one screen or report it lacks. This depends on whether the product lets other software connect.',
          'Change one step. Sometimes the unusual rule is only a habit, and dropping it costs nothing.',
        ],
        link: { href: '/services/process-automation', label: 'About connecting and automating steps' },
      },
      {
        title: 'When not to build anything yet',
        body: [
          'Do not hire Darsh, or any other developer, if you have not tried an existing product, if the process changes every month, or if nobody on your team has time to answer questions and test. The money would go on guesses.',
          'Hold off too if you could not afford to keep the software running after paying to build it. An unmaintained system can leave you worse off than the tool it replaced.',
          'Building starts to make sense when you can finish this sentence: we tried these products, and none of them can do this one step, which costs us this much each month. Bring that sentence to a developer and the first conversation will be a useful one.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is custom software more secure than off-the-shelf software?',
        a: 'Not automatically. Either can be safe or careless. With a product, ask how the vendor protects your data. With custom work, ask who installs security updates after launch and how access and backups are handled.',
      },
      {
        q: 'Can we start with off-the-shelf software and go custom later?',
        a: 'Yes, and it is often the better order. Using a product teaches you what you really need. Before signing up, check that you can export your data in a common format such as CSV, so moving later is possible.',
      },
      {
        q: 'Are no-code tools a good alternative to hiring a developer?',
        a: 'They can be, for a simple form, list or approval used by a small team. Check the limits on users and records, what the price becomes as you grow, and who will maintain it if the person who built it leaves.',
      },
    ],
    sources: [
      {
        title: 'Entrepreneur: Before You Build Custom Software, Answer These 5 Questions',
        url: 'https://www.entrepreneur.com/building-a-business/before-you-build-custom-software-answer-these-5-questions',
      },
      {
        title: 'DEV Community: Is custom software a good idea for a small business?',
        url: 'https://dev.to/grahamcodefirst/is-custom-software-a-good-idea-for-a-small-business-4bcg',
      },
    ],
    related: ['custom-software-development', 'process-automation', 'internal-software'],
  },
  {
    slug: 'how-to-choose-a-software-developer',
    path: '/guides/how-to-choose-a-software-developer',
    crumb: 'How to choose a software developer',
    eyebrow: 'Guide',
    published: '2026-12-29',
    updated: '2026-12-29',
    seoTitle: 'Choosing a Software Developer Near Indianapolis | Darsh',
    metaDescription:
      'For business owners in Fishers, Hamilton County and Indianapolis: what to ask a software developer, what to check, and what to get in writing before you pay.',
    h1: 'How do you choose a software developer near Indianapolis?',
    lede: 'Talk to two or three developers, open software they have already shipped, and meet the person who would write yours. Then get the scope, cost, code ownership, account access and handover in writing before you pay. Being near Fishers or Indianapolis helps with site visits, but it does not replace those checks.',
    sections: [
      {
        title: 'Does the developer need to be local?',
        body: [
          'Not always. Much of the work can happen over calls and shared screens. A nearby developer is most useful when the software depends on a physical place: a stockroom, a shop floor, a front counter or a van. Watching the work for an hour can show things nobody thinks to mention.',
          'If your project is a simple website or a well-understood app, choose on the quality of the work and the terms. A strong developer in another state is a better choice than a weak one in Hamilton County.',
        ],
      },
      {
        title: 'Check the basics first',
        body: [
          'Ask for live work and use it yourself on your phone. Ask which parts this developer built, because a portfolio can include projects where they did only a small piece.',
          'If a company says it is registered in Indiana, look it up. The state’s INBiz business search is open to the public and shows a status for each business. According to the state, Active means the business is current on its entity reports and has a valid registered agent. It says nothing about the quality of the work.',
        ],
      },
      {
        title: 'Questions to ask before you sign',
        body: ['Ask every developer the same questions, so you can compare the answers.'],
        list: [
          'Can I speak with a past client whose project was like mine?',
          'Who will write the software, and can I talk to them now?',
          'What would you leave out of the first version?',
          'Is there a product I could buy instead?',
          'How often will I see working software, and where can I try it?',
          'What happens when I want a change that is not in the scope?',
          'What will I pay other companies for, such as hosting, app stores or text messages?',
          'If you stopped working on this tomorrow, what would the next developer need?',
        ],
      },
      {
        title: 'What to get in writing',
        body: ['A clear agreement protects both sides. Cover at least these points, in words you understand.'],
        table: {
          head: ['Topic', 'What the document should say'],
          rows: [
            ['Scope', 'What is included, what is not, and how changes are agreed and priced'],
            ['Payment', 'Amounts, and the finished piece of work each payment is tied to'],
            ['Acceptance', 'How you test the work and what counts as done'],
            ['Code ownership', 'Who owns the code, when ownership passes to you, and which parts are reused or open source'],
            ['Accounts', 'That the domain, hosting, app store and payment accounts belong to your business'],
            ['Handover', 'The code, the documentation, the data export and the list of logins you will receive'],
            ['After launch', 'Who fixes faults, who installs updates, and what that costs'],
          ],
        },
      },
      {
        title: 'Code ownership: do not assume',
        body: [
          'Paying for software does not by itself settle who owns it. US copyright law says a transfer of copyright ownership is not valid unless it is in writing and signed by the owner of the rights or their agent.',
          'The phrase “work made for hire” may not settle it either. For commissioned work, the US Copyright Office lists nine kinds that can qualify, along with a signed agreement. Software is not named on that list. Ask for wording that clearly transfers the rights to you, and have an attorney read the contract. This guide is general information, not legal advice.',
          'Ask about reused parts as well. Most software includes open source libraries or code the developer brings from earlier work. You will not own those, but you should have the right to keep using and changing them.',
        ],
      },
      {
        title: 'Keep the keys in your name',
        body: [
          'Owning the code helps less if someone else controls the accounts. ICANN, which coordinates internet domain names, explains that the registrant holds the rights to a domain, and that a developer who registers it for you may be listed as that registrant even though you paid.',
          'Open the accounts yourself, with a company email address, and invite the developer in. That covers the domain, hosting, code repository, payment processor and app stores. For an app published for an organization, Apple says the organization should enroll and add the contract developer to its team.',
          'Near the end, test the handover. Sign in to each account without help, and ask the developer to show you where the code and the setup instructions are.',
        ],
      },
      {
        title: 'Warning signs, and where Darsh fits',
        body: [
          'Be careful if a developer quotes without asking how you work, avoids the ownership question, will not let you meet the person doing the work, or wants the full amount before you have seen anything.',
          'Darsh is a small company in Fishers, and it is one of the developers you could put these questions to. We may be the wrong choice if you need a large team on several projects at once, staff on site every day, or a standard product installed. If you are not sure what you need, the Indiana Small Business Development Center offers no-cost business advising, and an outside opinion before you spend is worth having.',
        ],
        link: { href: '/work', label: 'Open the projects we have published' },
      },
    ],
    faqs: [
      {
        q: 'Should I hire a freelancer or a software company?',
        a: 'Either can do good work. A freelancer may suit a small, clear job. A company may suit work that needs several skills. In both cases, ask who takes over if the main person is ill or leaves, and get the same terms in writing.',
      },
      {
        q: 'How many software developers should I get quotes from?',
        a: 'Two or three is usually enough to compare. Give each one the same short description. If one quote is far lower, ask what it leaves out before you treat it as a bargain.',
      },
      {
        q: 'What if my current developer controls my domain or hosting?',
        a: 'Ask in writing for the accounts to be moved to your business, and gather your invoices. ICANN suggests checking with the registrar to see who is listed as registrant, and says you may need proof of payment. If the developer refuses, talk to an attorney.',
      },
    ],
    sources: [
      {
        title: 'US Copyright Office: Copyright Law, Chapter 2, Ownership and Transfer',
        url: 'https://copyright.gov/title17/92chap2.html',
      },
      {
        title: 'US Copyright Office: Circular 30, Works Made for Hire',
        url: 'https://www.copyright.gov/circs/circ30.pdf',
      },
      {
        title: 'ICANN: Frequently asked questions about domain names',
        url: 'https://www.icann.org/resources/pages/faqs-84-2012-02-25-en',
      },
      {
        title: 'Apple Developer: Enrollment support',
        url: 'https://developer.apple.com/support/enrollment/',
      },
      {
        title: 'State of Indiana: How to look up information about a business',
        url: 'https://faqs.in.gov/hc/en-us/articles/360034160191-How-can-I-look-up-information-about-a-business-registered-agent-status-address-etc',
      },
      {
        title: 'Indiana Small Business Development Center',
        url: 'https://www.in.gov/isbdc/',
      },
      {
        title: 'Fast Company: 4 questions to ask an app developer',
        url: 'https://www.fastcompany.com/91587416/4-questions-to-ask-an-app-developer',
      },
      {
        title: 'Martech Zone: How to avoid being held hostage by your developer',
        url: 'https://martech.zone/tips-for-finding-a-developer',
      },
    ],
    related: ['custom-software-development', 'web-app-development', 'mobile-app-development'],
  },
];
