/* =============================================================================
   Sample website pages: /samples/<name>.

   A draft under /drafts/ is always hidden from search engines. A page here is
   the part they can read: it describes one sample, shows pictures of it and
   links to it. Say only what the sample really does, and that its shop is made up.

   path, updated, draft (address of the live sample), crumb, seoTitle (without the
   brand), metaDescription, h1, lede, industry { name, path }, business (who the
   contact form is for), pictures { laptop, phone[] }, parts[] { title, body },
   changes[] { title, body }, faqs[] { q, a }.

   Everything else (route, sitemap, structured data) follows from the entry.
   ============================================================================= */

export const samples = [
  {
    path: '/samples/coffee-shop-website',
    updated: '2027-01-02',
    draft: '/drafts/coffee-shop',
    crumb: 'Website sample',
    seoTitle: 'Coffee Shop Website Design Sample and Draft',
    metaDescription:
      'A coffee shop website draft you can open and scroll: a moving coffee pour, a menu, order ahead and an owner screen. A sample by Darsh in Fishers, Indiana.',
    eyebrow: 'Website sample',
    h1: 'A coffee shop website draft you can open and try',
    lede:
      'Scroll, and the cup tips, the coffee runs down the page and lands in a mug. We designed this sample to show what a website for your coffee shop could look like.',
    industry: { name: 'Coffee Shop', path: '/industries/coffee-shops' },
    business: 'coffee shop',
    pictures: {
      laptop: { src: '/images/samples/coffee-shop-laptop.webp', alt: 'The sample on a laptop: coffee pouring into a stoneware cup beside the words Poured for you' },
      phone: [
        { src: '/images/samples/coffee-shop-phone-1.webp', alt: 'The top of the sample on a phone, with a button to start an order' },
        { src: '/images/samples/coffee-shop-phone-2.webp', alt: 'Coffee running past the espresso, flat white and caramel latte cards on a phone' },
        { src: '/images/samples/coffee-shop-phone-3.webp', alt: 'Coffee pouring into a mug next to a bag of house roast on a phone' },
      ],
    },
    partsTitle: 'What is in the sample',
    parts: [
      { title: 'A pour that follows your scroll', body: 'The coffee moves with the page on a laptop and on a phone. Visitors who ask their device for less motion get a calm version.' },
      { title: 'A menu with prices', body: 'Coffee, pastries and bags of beans, each with a price and a button that adds it to an order.' },
      { title: 'Order ahead', body: 'Pick the drinks, pick a time, leave a name. In the sample nothing is sent and nothing is charged.' },
      { title: 'An owner screen', body: 'The orders in one list, with a button to mark each one ready. The names and numbers there are made up.' },
    ],
    changesTitle: 'What changes for your shop',
    changes: [
      { title: 'Your name and logo', body: 'On the site, and on the coffee bag in the picture too.' },
      { title: 'Your menu, hours and address', body: 'Everything shown in the sample is a placeholder.' },
      { title: 'The look', body: 'Colors, pictures and layout can all change if this style is not you.' },
      { title: 'The parts you need', body: 'Keep order ahead, leave it out, or link to the ordering service you already use.' },
    ],
    faqs: [
      { q: 'Is Amber Pour a real coffee shop?', a: 'No. The name, menu, prices, hours and phone number are made up for this sample.' },
      { q: 'Can I get this design with my own coffee shop on it?', a: 'Yes. Send us your shop name and what you want the website to do, and we will talk through what to keep and what to change.' },
      { q: 'Have you built a website for a real coffee shop?', a: 'Yes. We built the website and pickup ordering for Yafa Golden Coffee in Noblesville, Indiana.' },
    ],
  },
];
