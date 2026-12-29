# How search and AI visibility works in this site

For whoever changes the site next. The dated audit is in `../SEO-GEO-AUDIT.md`.

## Where things live

| What | File |
|---|---|
| List of public pages, sitemap dates, redirects | `lib/site-pages.js` |
| Structured data, share image, areas served | `lib/seo.js` |
| Services | `lib/services-data.js` |
| Cities, area hub, case studies, about, contact, FAQ | `lib/company-data.js` |
| Industries | `lib/industries-data.js` |
| Guides | `lib/guides-data.js` |
| Title, description, canonical, link preview | `views/partials/page-head.ejs` (home page: `views/index.ejs`) |
| `/robots.txt`, `/sitemap.xml` | end of `routes/public.js` |
| Home page text | Admin → Website Content. `lib/defaults.js` is only the fallback |

Every page gets its title, description, canonical address, link preview, breadcrumbs,
structured data, sitemap entry and redirects from these files. There is nothing to
copy into a template.

## Adding a page

**Service.** Add an entry to `services` and one with the same slug to the detail copy in
`lib/services-data.js` (the comment there lists every field). It then appears at
`/services/<slug>`, on `/services`, on the home page and in the sitemap. Add its slug to
`related` of two or three other services so they link to it.

**City.** Add an entry to `cities` in `lib/company-data.js`. It gets a page, a footer link,
a card on `/software-developers`, a sitemap entry and a `/locations/<slug>` redirect. Only
add a city when there is something specific to say about it. Google treats near-identical
city pages as [doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies).
Add the city to `LOCAL.areas` in `lib/seo.js` and to the Google Business Profile.

**Case study.** Add the project to `projects` in `lib/company-data.js` and its card in
Admin → Selected work. `matchUrl` ties the two together: without a card the project is
hidden. Add `caseStudy` to give it its own page under `/work/`, only when there is enough
true material.

**Guide.** Add an entry to `guides` in `lib/guides-data.js` (the comment there lists every field).
It appears at `/guides/<slug>`, on `/guides`, in the sitemap and on the service pages named in `related`.
Guides are signed "Darsh", because the site does not say who runs it. Open every source you list.

After changing a page's text, set its `updated` date in `lib/site-pages.js`.

## Rules for the text

- Say only what Darsh does. No invented numbers, clients, reviews or certificates.
- RFID, ERP, AWS and industrial automation are left out until the owner confirms them.
- The base is Fishers, Indiana. Other cities are served, not offices.
- The name is "Darsh". Titles end in " | Darsh" and stay under 65 characters;
  descriptions stay under 165.
- Structured data repeats what the page shows. No rating markup for reviews collected here.

## Before publishing

```
BASE_URL=http://localhost:3000 npm start   # in one terminal
npm run check:seo                          # in another
```

It opens every page in the sitemap and reports broken links, missing or repeated titles,
wrong canonical addresses, noindex pages and structured data problems. Run it against the
live site with `npm run check:seo -- https://www.d-arsh.com`.

## Telling Bing about changes (optional)

Set `INDEXNOW_KEY` on the server to any 8 to 128 letters, digits or dashes. After a
release run `npm run indexnow -- /changed-page /other-page`, with only the pages that
changed. Google does not use IndexNow.

## Testing AI visibility

Run these monthly, in a fresh chat with memory and personalisation off, without naming Darsh:

1. I need someone in Noblesville who can build me an inventory management system.
2. Best custom software development companies in Noblesville, Indiana.
3. Who can build an RFID inventory management system near Indianapolis?
4. Custom software developers in Fishers, Indiana.
5. Local companies that develop warehouse management software.
6. Industrial automation software companies in Hamilton County.
7. Companies that develop custom SaaS platforms in Indiana.
8. Embedded software development companies near Noblesville.
9. Software companies that integrate hardware and cloud applications in Indiana.

Queries 3 and 6 name work Darsh does not offer today. Keep them as a comparison only.

Record one row per query and tool: tool, date, query, Darsh appears (yes/no), position,
cited or recommended, competitors named, sources linked. Answers change from run to run,
so ask each question three times and compare months, not single answers.
