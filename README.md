# RootWard SEO help site

Static help site for Rootward (store: https://payhip.com/Rootward), built with Astro.
One Markdown file per page in `src/content/guides/`. First batch: 10 guide pages
(5 daycare contract / enrolment pages, 5 "how to get cleaning clients" pages),
plus the homepage, two topic pages (/daycare/, /cleaning/) and a 404 page.

## Build

- Install: `npm install`
- Local dev: `npm run dev`
- Build: `npm run build`
- Output directory: `dist/`
- Verify links, sitemap, titles, canonicals and noindex: `npm run check:links` (run after build)

## Site URL (canonicals and sitemap)

The base URL comes from the `SITE_URL` environment variable and falls back to
`https://rootward-seo.pages.dev` (a placeholder; the real *.pages.dev address is only
known once the Cloudflare Pages project exists). Before launch:

1. Set `SITE_URL` in Cloudflare Pages to the project's real address, or
2. When the custom domain is connected, set `SITE_URL=https://<your-domain>`.

Also update the `Sitemap:` line in `public/robots.txt` to the same domain.

## Cloudflare Pages settings

| Setting | Value |
| --- | --- |
| Framework preset | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/` |
| Environment variable | `NODE_VERSION=22` (Astro 7 needs Node 20+) |
| Environment variable | `SITE_URL=https://<project>.pages.dev` (later the custom domain) |

Connect the GitHub repo `mbappe1233345-debug/RootWard-SEO`, branch `main`.

## Adding the next batch

1. Create one Markdown file per problem in `src/content/guides/`, named after the URL slug,
   e.g. `daycare-late-pickup-fee-policy.md` -> `/daycare/daycare-late-pickup-fee-policy/`.
2. Copy the front matter of an existing file. Required fields: `title`, `seoTitle`,
   `description`, `keyword`, `topic` (`daycare` or `cleaning`), `answer` (2 sentences),
   `updated`, `product` (name, real Payhip URL, blurb, cta), `related` (2-3 slugs of
   existing pages), `faq` (4-6 Q&As), `sources` (only sources actually opened and checked).
3. Page checklist: direct 2-sentence answer at top (from `answer`), copy-ready wording in
   blockquotes, at least one cited fact, one natural product link, 2-3 related links.
   One page per real problem; do not split a problem into how-to / template / example pages.
4. Add links from older related pages where useful, then run `npm run build && npm run check:links`.
5. Have a person read each page before it is published. Publish about 10 pages per batch.
6. Mark the topics done in the list below.

Product URLs (from the Payhip store, checked 19 Dec 2026):

- Home Daycare Policy & Parent Scripts Kit: https://payhip.com/b/j23qH
- Cleaning Business Client Scripts: https://payhip.com/b/oqQUZ
- First Customers Starter Kit: https://payhip.com/b/hVbQ7
- Get Customers Bundle: https://payhip.com/b/6NhFA
- Free Guide: 10 Ways to Get First Customers: https://payhip.com/b/S98zc
- Free 40-Point Business Growth Audit: https://payhip.com/b/Ma2qx
- Organic Growth Blueprint toolkit: https://payhip.com/b/5C8iS
- Organic Growth Blueprint e-book: https://payhip.com/b/5vh86

## Planned topics (~131)

The brief gives category counts and example topics, but not a full list of 131 titles.
The titles below fill each category to its planned count with distinct problems; they are
placeholders to refine with keyword data, and some may be merged if they turn out to be
the same problem.

### Daycare enrolment and contracts (12)

- [x] Daycare contract template guide — /daycare/daycare-contract-template/
- [x] What should be in a daycare contract — /daycare/what-should-be-in-a-daycare-contract/
- [x] In-home daycare contract — /daycare/in-home-daycare-contract/
- [x] Daycare contract for parents — /daycare/daycare-contract-for-parents/
- [x] Daycare enrolment forms — /daycare/daycare-enrolment-forms/
- [ ] Daycare parent handbook
- [ ] Authorized pickup policy
- [ ] Daycare attendance policy
- [ ] Changing a daycare contract (amendment)
- [ ] Daycare trial period
- [ ] Daycare waitlist policy
- [ ] Photo and media release for daycare

### Cleaning: getting clients (15)

- [x] How to get cleaning clients — /cleaning/how-to-get-cleaning-clients/
- [x] How to get cleaning clients fast — /cleaning/how-to-get-cleaning-clients-fast/
- [x] How to get cleaning clients with no experience — /cleaning/get-cleaning-clients-with-no-experience/
- [x] First 10 cleaning clients — /cleaning/first-10-cleaning-clients/
- [x] Recurring cleaning clients — /cleaning/recurring-cleaning-clients/
- [ ] How to get cleaning clients with no money
- [ ] How to get commercial cleaning clients
- [ ] How to get move-out cleaning clients
- [ ] How to get Airbnb / short-term rental cleaning clients
- [ ] Cleaning business flyer wording
- [ ] Cleaning quote follow-up message
- [ ] How to price a cleaning quote to win the client
- [ ] Cleaning business Google Business Profile setup
- [ ] Referral program for a cleaning business
- [ ] How to get office cleaning contracts

### Daycare illness policies (15)

- [ ] Daycare fever policy
- [ ] Hand, foot and mouth daycare policy
- [ ] Pink eye daycare policy
- [ ] Lice daycare policy
- [ ] Daycare illness exclusion policy
- [ ] When a child can return after illness
- [ ] Vomiting and diarrhea daycare policy
- [ ] Daycare medication policy
- [ ] Daycare immunization records
- [ ] Respiratory illness daycare policy
- [ ] Rash daycare policy
- [ ] Stomach bug daycare policy
- [ ] Sick child pickup message
- [ ] Illness outbreak notification to parents
- [ ] Daycare allergy policy

### Daycare fees and payments (12)

- [ ] Late pickup fee policy
- [ ] Late payment policy
- [ ] Daycare rate increase letter
- [ ] How much to charge for daycare
- [ ] Daycare deposit policy
- [ ] Returned payment policy
- [ ] Daycare vacation payment policy
- [ ] Sibling discount
- [ ] Registration fee
- [ ] Daycare payment reminder message
- [ ] Holiday payment policy
- [ ] Part-time daycare rates

### Ending care and hard conversations (12)

- [ ] Termination letter from provider
- [ ] Termination for behavior
- [ ] Biting incident letter
- [ ] Termination for non-payment
- [ ] Parent ending care notice
- [ ] Two weeks' notice letter to daycare
- [ ] Daycare closing letter to parents
- [ ] Talking to parents about behavior concerns
- [ ] Incident report for parents
- [ ] Injury report letter
- [ ] Last day of care goodbye message
- [ ] Handling a parent complaint

### Daycare parent messages (15)

- [ ] What to text a parent who is always late
- [ ] Holiday closure notice
- [ ] First-day welcome message
- [ ] Late payment reminder text
- [ ] Daily report message
- [ ] Snow day closure message
- [ ] Provider vacation notice
- [ ] Supply request message
- [ ] Toilet training update
- [ ] Nap trouble message
- [ ] Potty accident message
- [ ] Reminder about pickup person change
- [ ] Parent-provider meeting request
- [ ] Birthday celebration note
- [ ] End-of-year thank you to parents

### Starting a home daycare (10)

- [ ] How to start a home daycare
- [ ] Home daycare setup checklist
- [ ] Questions parents ask a daycare provider
- [ ] Home daycare supplies checklist
- [ ] Home daycare daily schedule
- [ ] Home daycare insurance basics
- [ ] Home daycare business name ideas
- [ ] Home daycare taxes and record keeping
- [ ] Advertising a home daycare
- [ ] Home daycare safety checklist

### Cleaning: policies and messages (20)

- [ ] Cleaning cancellation policy
- [ ] Lockout fee policy
- [ ] Price increase message
- [ ] Review request text
- [ ] Cleaning service agreement
- [ ] Rescheduling message
- [ ] Running late message
- [ ] Payment reminder for cleaning clients
- [ ] Key holding and access policy
- [ ] Damage or breakage message
- [ ] Client complaint response
- [ ] Satisfaction guarantee wording
- [ ] Pet policy for cleaners
- [ ] Supplies and products policy
- [ ] Holiday schedule message
- [ ] Tip thank-you message
- [ ] Ending service with a client
- [ ] Move-out cleaning checklist for clients
- [ ] Deep clean vs standard clean explanation
- [ ] Referral thank-you message

### First customers, any service business (20)

- [ ] First clients without ads
- [ ] Referral request message
- [ ] Follow-up after a quote
- [ ] How to ask for reviews
- [ ] Introduction message to local businesses
- [ ] Social media post for a new service business
- [ ] Networking message for local business owners
- [ ] Re-engaging past customers
- [ ] Loyalty offer wording
- [ ] Partnership proposal message
- [ ] Community event promotion
- [ ] Google Business Profile posts
- [ ] Responding to a negative review
- [ ] Responding to a positive review
- [ ] Follow-up after first appointment
- [ ] Win-back message for inactive customers
- [ ] Word-of-mouth marketing ideas
- [ ] Pricing your services as a beginner
- [ ] Service business elevator pitch
- [ ] Customer thank-you message

Done: 10 of ~131.
