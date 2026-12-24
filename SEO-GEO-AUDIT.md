# SEO and AI search audit: www.d-arsh.com

Audited and changed on 24 December 2026. How to add pages and repeat the tests: [docs/SEO.md](docs/SEO.md).

Nothing here guarantees that ChatGPT, Google or any other tool recommends Darsh. The site can now
be read, understood and quoted correctly. The rest depends on reviews, listings and mentions
elsewhere, which are in "What the owner has to do".

## 1. Result in short

- No critical technical fault was found. The site was already crawlable and fast.
- The gaps were thin service pages, weak links between pages, and almost no presence outside the site.
- In a baseline of 9 customer questions, Darsh appeared in 0. The tool was Claude's web search only.
- 8 pages were added, all 12 service pages were rewritten, and every technical issue below that could be fixed in code was.

## 2. How the site works

Express 5 with EJS templates, rendered on the server and hosted on Render behind Cloudflare. All text is in the
HTML without JavaScript. Home page text comes from the Firestore CMS, and `lib/defaults.js` is the
fallback. Service, city, industry and case study text lives in `lib/*-data.js`.

## 3. Issues found

| Severity | Issue | Status |
|---|---|---|
| High | Link previews used a 32×32 icon on 24 of 26 pages | Fixed: 1200×630 image |
| High | Only the home page appeared in site-restricted searches, with an old title | Needs Search Console, section 11 |
| High | Inventory page had no scanning, warehouse, comparison or question content | Rewritten |
| High | No reviews or listings found on Clutch, The Manifest, DesignRush, GoodFirms or BBB | Owner, section 11 |
| Medium | `/Industries`, `/services/` and similar variants opened as separate addresses | Permanent redirects |
| Medium | Main headings such as "Client Portals" and "Software, built to last" did not say what the page offers | Rewritten |
| Medium | `/industries` description promised a page that does not exist | Corrected |
| Medium | Home page body did not link to the city, about or FAQ pages | New section with links |
| Medium | `/showcase/` had no canonical address or link preview | Added |
| Medium | `/portal/login` was linked but blocked, so its noindex could not be read | Allowed to be read, still noindex |
| Medium | Every page view waited for two database reads | Kept in memory for 60 seconds, cleared on save |
| Medium | Every home page visitor's page reloaded on a CMS save, even while filling in a form | Waits for idle, never reloads over typed text |
| Low | Star ratings in structured data came from reviews collected on the site itself, which Google does not accept | Removed from the data, still shown to people |
| Low | 12 unnamed copies of the business in the structured data | One business, referenced by `@id` |
| Low | Oversized logos and screenshots, one-hour caching of versioned files | Right-sized, one-year caching |
| Low | Header button moved sideways while loading on phones and tablets | Fixed |
| Low | "See the demos" link on `/showcase/` led nowhere | Fixed |
| Low | `http://d-arsh.com` takes two redirects | Hosting setting, optional |

## 4. What changed

**New pages:** `/services/custom-software-development`, `/services/web-app-development`,
`/services/mobile-app-development`, `/services/embedded-systems`, `/software-developers` (Hamilton County and
Central Indiana), `/software-developers/westfield`, `/faq`, `/work/ingenium`.

**Rewritten:** all 12 existing service pages, the four city pages, about, contact, case studies and the home page heading,
introduction, title and description. The inventory page now covers tracking, scanning, warehouses, several
locations, history, permissions, reports, a custom versus off-the-shelf comparison, how a project runs, and questions.

**Redirects:** `/locations`, `/locations/<city>` and `/locations/hamilton-county` lead to the matching
page. The city pages kept their `/software-developers/` addresses, because those were already live.

**Left out on purpose**

- RFID, ERP, AWS and industrial automation: not confirmed as something Darsh delivers.
- A street address, opening hours, coordinates, prices and support terms: not confirmed.
- Who runs Darsh: the owner asked to leave it out for now.
- `llms.txt`: Google says Search ignores it, and the OpenAI, Anthropic and Perplexity crawler pages do not mention using it.

### Files

New: `lib/site-pages.js` (page list, sitemap, redirects), `lib/cache.js`, `scripts/check-seo.js`, `scripts/indexnow.js`,
`views/partials/faq-list.ejs`, `views/partials/city-links.ejs`, `public/images/share.png`, six
`public/images/work-*-960.webp`, `docs/SEO.md`, this file.

Changed: `lib/services-data.js`, `lib/company-data.js`, `lib/industries-data.js`, `lib/seo.js`, `lib/content.js`,
`lib/business.js`, `lib/defaults.js`, `routes/public.js`, `server.js`, `views/index.ejs`, `views/service.ejs`,
`views/company.ejs`, `views/industry.ejs`, `views/error.ejs`, `views/partials/{page-head,nav,footer}.ejs`,
`public/css/site.css`, `public/js/cms-live.js`, `public/showcase/index.html`,
`public/showcase/assets/css/landing.css`, `package.json`.

## 5. Titles, structured data, sitemap and robots.txt

- Every indexable page has its own title, description, main heading, canonical address and link preview.
- Every page except the static `/showcase/` describes itself with JSON-LD tied to one business,
  `https://www.d-arsh.com/#organization`. Types used: Organization with ProfessionalService, WebSite, WebPage (and
  AboutPage, ContactPage, CollectionPage), Service, BreadcrumbList, ItemList, CreativeWork and FAQPage.
- Google stopped showing FAQ results in May 2026. The FAQ data stays because it is accurate, not for extra visibility.
- `/sitemap.xml` lists every indexable page, with dates only where a real one is known.
- `/robots.txt` still allows all public pages and blocks `/admin` and `/portal`, which also send a noindex header.

## 6. Local search

The base is Fishers, Indiana, confirmed by the owner. Pages exist for Fishers, Indianapolis, Carmel, Noblesville,
Westfield and Hamilton County. Each has its own text, industries and questions; the most any two share is about 4% of
their wording. Areas served in the structured data now include Westfield and Hamilton County.

## 7. AI crawler access

14 user agents, including Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User and PerplexityBot, each requested 5
addresses. All 70 requests returned the full page. These came from an ordinary address, so they do
not prove how Cloudflare treats the real crawlers. The owner can check that in Cloudflare (section 11).

| Purpose | Crawlers | Today |
|---|---|---|
| Search | Googlebot, Bingbot, OAI-SearchBot, PerplexityBot, Claude-SearchBot, Applebot | Allowed |
| Fetching a page a user asked about | ChatGPT-User, Perplexity-User, Claude-User | Allowed |
| Training AI models | GPTBot, ClaudeBot, CCBot, Google-Extended, Applebot-Extended | Allowed by the general rule, as before. Not changed: the owner's decision |

Sources: [OpenAI](https://developers.openai.com/api/docs/bots.md),
[Google](https://developers.google.com/search/docs/appearance/ai-features),
[Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers),
[Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler).

## 8. Speed

Lighthouse 13.9.1 on a local copy, simulated phone, middle of 3 runs. All pages scored 100 for performance,
accessibility, best practices and SEO, before and after.

| Page | Largest paint before → after | Layout shift | Downloaded |
|---|---|---|---|
| Home | 911 → 913 ms | 0.000 → 0.000 | 203 → 140 KB |
| Inventory | 907 → 907 ms | 0.000 → 0.000 | 74 → 78 KB |
| Case studies | 909 → 910 ms | 0.004 → 0.000 | 214 → 118 KB |
| Fishers | 910 → 910 ms | 0.004 → 0.000 | 73 → 74 KB |

Live, one phone run each: the home page went from 459 to 165 KB, mainly because client logos were sent much larger than
shown. It scored 100 before and 99 after, with the largest paint at 1.04 and 1.17 seconds. One run each cannot tell that
difference from normal variation. The inventory page stayed at 100.
Interaction to Next Paint needs real visitors; Search Console will show it once there are enough.

## 9. Competitors, in short

Companies that appear for these searches mostly share three things: profiles on Clutch, DesignRush, Expertise.com or
TechPoint; reviews outside their own site; and a stated Indiana location that other sites repeat. Searches for
inventory and warehouse software returned few local developers, so that is the most open ground for Darsh. The full
comparison was given to the owner separately.

## 10. AI visibility baseline

Tool: Claude's web search, 24 December 2026, one run per question. Not ChatGPT, Gemini, Perplexity, Copilot or Google,
which were not tested. Darsh appeared in 0 of 9. The questions and method are in [docs/SEO.md](docs/SEO.md).

## 11. What the owner has to do

1. **Google Search Console** (search.google.com/search-console). Add a "Domain" property for `d-arsh.com` and add the TXT
   record it shows in Cloudflare's DNS. Under Sitemaps submit `https://www.d-arsh.com/sitemap.xml`. Under URL inspection
   request indexing for the home page, `/services/inventory-management` and the city pages. Check that the setting for
   Google's generative AI features includes the site.
2. **Bing Webmaster Tools** (bing.com/webmasters). Choose "Import from Google Search Console", then check that the
   sitemap is listed. Its AI Performance report shows which pages Copilot cites.
3. **Google Business Profile.** Confirm it is claimed, named "Darsh", and lists Westfield and Hamilton County too.
4. **Reviews.** Ask real clients for an honest Google review in their own words.
5. **Listings,** in this order: Bing Places, LinkedIn, Clutch, DesignRush, a chamber of commerce, then BBB, Apple Business
   and GoodFirms. Use the same name, phone, website and city everywhere. Tell the developer each link, for `sameAs` in `lib/seo.js`.
6. **Cloudflare,** Security → Settings → Bot traffic. In the AI crawler policies keep Search and Agent on Allow. Do not set
   Training to "Block": Cloudflare says that also stops Googlebot, Bingbot and Applebot. Use "Disallow AI Training"
   if you want training off. Check that Bot Fight Mode is not challenging search crawlers.
7. **Confirm facts:** whether Ingenium is a client's product or Darsh's own, what support is offered after launch, and any
   real inventory project or demo that can be shown.

## 12. Deployment and rollback

1. Run the site locally and `npm run check:seo`.
2. Push to `main`. Render builds and deploys it.
3. Run `npm run check:seo -- https://www.d-arsh.com`.

To undo: in Render open the service, then Events, and choose Rollback on the previous deploy. Or run
`git revert <commit>` and push. No database or environment change is needed either way. New addresses would
then answer 404, and the old ones keep working.

## 13. Monitoring

| When | Do | Look for |
|---|---|---|
| Weekly, first month | Search Console → Pages and Sitemaps | New pages move to "Indexed"; no unexpected errors |
| Day 30 | Repeat the 9 questions in ChatGPT, Gemini, Perplexity, Copilot and Google. Google profile and two listings live | A first baseline per tool |
| Day 60 | Repeat. Read Search Console → Performance | Searches with views but few clicks: improve those titles and answers |
| Day 90 | Repeat and compare the three months | Which pages are cited. Extend those, and publish a real inventory case study |

After deployment, `npm run check:seo` passed on the live site: 34 pages and 288 internal addresses, no problems.

## 14. What was not checked

Real Google and Bing index status, Google's Rich Results Test, the schema.org validator, the Google profile itself, the
clients' own websites, and answers from AI tools other than the one named above.
