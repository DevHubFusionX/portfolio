# BRDGR (getbrdgr.com): case study notes

Captured 2026-12-05 from the live site https://www.getbrdgr.com/ (1440x900 desktop, 390x844 @2x mobile).

## Overview
- **Name:** BRDGR (legal entity: BRDGR Solutions Ltd, "© 2026 BRDGR Solutions Ltd.")
- **What it is:** Partnership infrastructure for performance industries. A B2B platform that runs the whole partner/affiliate lifecycle: recruit and vet partners, agree terms in a bilateral contract before any tracking link exists, track conversions server to server (signed postbacks, idempotency keys), and pay partners from an auditable ledger (Pending → Held → Confirmed → Paid).
- **Who it's for:** Two sides. (1) Companies: prop trading firms, brokers, fintechs ("BRDGR starts with proprietary trading firms, brokers, and fintechs"). (2) Growth partners: affiliates, IBs (introducing brokers), media buyers, influencers/content creators.
- **Location:** Not stated. The site uses UK spelling ("programme", "organisations") and "Ltd". The FAQ says it serves "companies and partners across many markets".
- **Stage:** Pre-launch / early access. The CTAs are "Request a demo" (companies) and "Join the partner waitlist" (partners). There is no public pricing ("Pricing is set with your team in the demo").
- **Tech:** Next.js (Turbopack chunks under `/_next/static`), Tailwind-style utility classes, light/dark theme toggle.

## Page title and meta
- **Title:** Brdgr — The Partnership Infrastructure for Performance Industries
- **Meta description:** Brdgr — The Partnership Infrastructure for Performance Industries. Recruiting, vetting, agreements, tracking, and payments — fully managed.
- Other titles: About = "About BRDGR | The Growth Partnerships Infrastructure | Brdgr"; Login = "Log In | BRDGR | Brdgr"; Sign-up = "Create Account | BRDGR | Brdgr"; Privacy = "Privacy Policy | Brdgr".

## Headline / tagline
- Eyebrow: "for companies and the partners who grow them"
- H1: **"Every partner deal, signed, tracked, and paid."**
- Sub: "Recruit vetted partners, agree the terms before a link goes live, track every conversion server to server, and pay from a ledger you can audit."
- Proof bullets (mono): "Terms signed before links go live", "Contact masked until both agree", "Every payout on the ledger"
- Other taglines: "Better partnerships. Fully managed." (login), "Where better partnerships get built." (sign-up), "Growth partnerships shouldn't run on promises." (about), "Reach is not results. Promises are not proof." (about)

## Home page sections
1. **Sticky header:** BRDGR logo, nav (About, How it works, For companies, For partners, FAQ), dark-mode toggle, Log in, "Request demo" button.
2. **Hero:** headline above, two CTAs ("Request a demo", "Join the partner waitlist"), and a large company-dashboard mockup in a browser frame (getbrdgr.com/dashboard/company; "Good Afternoon, Amara", Total Programme Volume $185,000, BYOP Partners 6, Team Members 3, accounts-summary gauge).
3. **Why it breaks:** "The work around the partnership is the problem." / "Here is how a partner deal usually goes, one month in." A horizontal carousel of 5 cards with arrow controls and a progress bar, each with a small illustrated UI vignette:
   - Day 1, "The terms live in a thread." (chat bubbles: "20% rev share works for us. What is the hold?")
   - Day 3, "The list is a spreadsheet."
   - Day 9, "Traffic shows up early." (1,240 clicks, "source unchecked")
   - Day 21, "The argument starts at the conversion." ("Who sent signup #4400?")
   - Day 30, "The payout is a negotiation." (Their sheet $4,200 vs Our sheet $3,150, disputed $1,050)
   - Then: "Another way: Write it down once. Run the rest from the record." with a "See the desk" link.
4. **The desk (#desk):** a sticky scroll-telling section. The text steps change while a product screenshot swaps beside them:
   - 01 "The company desk": "What you owe, who is live, and what is still held. One screen instead of a folder of sheets."
   - 02 "The brief, before the link": "CPA, revenue share, a hybrid, or a retainer. The campaign is written down before anyone sends traffic." (Campaigns screen)
   - 03 "Every conversion has a state": "Each amount moves Pending, Held, Confirmed, Paid, with the fraud check result beside it." (Conversions ledger screen)
5. **How it works (#how-it-works):** "Six steps, each one a precondition for the next." An interactive tab stepper (01 Recruit, 02 Vet, 03 Match, 04 Contract, 05 Track, 06 Pay). Each panel shows a big blue number, a YOU / BRDGR split and a "PRODUCES" chip (e.g. "A shortlist, or a list of invited partners"), with a segmented progress bar.
6. **For companies / For partners:** two columns.
   - Companies: "We find them, or you bring your own." 01 Send a brief, 02 Bring your own, 03 Run it on the contract. Campaigns screenshot, "Request a demo".
   - Partners: "Terms in writing. A link. A payout date." "Brokers, affiliates, and media buyers see the commercial terms before they send any traffic." 01 Read the terms first, 02 Stay private until you agree, 03 Get paid on the schedule. Partner "Inbound Offers" screenshot, "Join the partner waitlist".
7. **What the platform enforces:** "Rules the platform keeps, so nobody has to police them." A bento grid of four cards with mini UI illustrations:
   - The ledger is the record (status pills plus a reversal entry of -$350.00)
   - Contact stays masked (M•••••• M••••••• / "Visible after both sign")
   - Conversions are signed (dark code block: POST /postback, x-signature, idempotency-key)
   - Nothing goes live early (Partner vetted: Done, Terms signed: Waiting, Tracking link: Locked)
8. **FAQ (#faq):** "What people ask before they book a demo." Filter chips (All / Getting started / Money / Trust), an accordion of 10 questions and a side card "Something we did not cover?" with a demo CTA. Key answers:
   - Cost: "Pricing is set with your team in the demo… there is no public rate card."
   - Deal types: "Cost per acquisition, revenue share, hybrid, and cost per lead. BRDGR starts with proprietary trading firms, brokers, and fintechs."
   - Disputes: "The ledger is never edited. A dispute writes a reversing entry."
   - Fraud: "click ID, a masked IP, a device fingerprint, and a risk score… non-circumvention terms."
9. **Book a demo (dark navy band):** "Tell us the brief. We'll show you the desk." Checklist: 01 A live brief or a list of partners / 02 The terms you use today / 03 The questions you still have. A white "Request a demo" button, a "Join the partner waitlist" link and a dashboard mockup that fades out at the bottom.
10. **Footer:** four link columns (Platform, For companies, For partners, About; some links are greyed out as not live), a newsletter signup ("Sign up for our monthly newsletter", email field plus Subscribe), X / Instagram / LinkedIn icons, "Legal policies", copyright and a back-to-top button.

## Other pages
- **/about:** "Growth partnerships shouldn't run on promises." A Status quo vs "The BRDGR standard" comparison table (Discovery, Reputation, Contracting, Attribution, Payouts). "What we do" has 7 capabilities (Discovery, Vetting, Campaign Management, Contracting, Tracking, Analytics, Payouts). "Our approach: Find. Vet. Match. Contract. Track. Pay." "Built for both sides" (For businesses / For growth partners). "What we believe: Reach is not results. Promises are not proof." (Trust, ...)
- **/login:** split layout. The left is a dark navy brand panel ("Better partnerships. Fully managed."). The right has an email/password form, Remember me, Forgot password, and Google and Apple sign-in.
- **/sign-up** (redirects to /register): "How will you use BRDGR?" Account-type picker: Company or Growth Partners/Affiliates.
- **/privacy:** long-form legal page with a sticky numbered table of contents (12 sections). Last updated 28 September 2026.

## Notable site features
- **Request-a-demo modal:** work email, phone, company, a "What best describes you?" chip selector (Prop Firm / Broker / Growth Partner / Affiliate / Other) and a message field.
- **Partner waitlist modal:** two panels ("Get on the list." / "No charge to join."). Fields: name, email, "I am a…" chips (Broker, Prop Firm, Affiliate / Growth Partner, Influencer / Content Creator, IB, Agency, Other), company and "What are you looking for?"
- Light/dark theme toggle on every page.
- Sticky scroll-telling "desk" section with swapping product screenshots.
- Carousel (Day 1 to Day 30 storytelling), a tabbed 6-step stepper, a filterable FAQ accordion.
- Product UI is shown inside browser-chrome frames with URL bars (getbrdgr.com/dashboard/...).
- Bento "rules" cards with code/ledger micro-illustrations.
- Newsletter signup, social links, auth flows (Google/Apple OAuth).
- Fully responsive. On mobile the CTAs go full width and the nav becomes a hamburger.

## Credits
No credit naming who designed or built the site was found (no "designed/built by" link, no generator meta).

## Brand colours (computed)
| Role | Value |
|---|---|
| Primary blue (buttons, eyebrows, links, active states) | `rgb(3,100,255)` / **#0364FF** |
| Headings / body text / dark band / auth panel (slate-900) | `rgb(15,23,42)` / **#0F172A** |
| Hero / page background | **#FFFFFF** |
| Alternate section background (soft blue-grey) | **#F2F4F9** |
| Borders | **#E2E8F0** |
| Dark-mode background | **#090E1A** |
| Logo | blue gradient app-icon tile with white line glyph |

## Fonts (computed)
- **Headings (h1/h2):** Newsreader (serif), weight 500. H1 is 88px, H2 is 48px, set tight.
- **UI / body copy / h3 / buttons:** IBM Plex Sans
- **Labels, data, URLs, numbers:** IBM Plex Mono
- (The `body` element falls back to Mulish; it shows on the old "Under Construction" placeholder page.)

## Images
| File | Shows |
|---|---|
| **home-hero.jpg** | **RECOMMENDED COVER.** Hero: serif headline "Every partner deal, signed, tracked, and paid.", CTAs, and the dashboard mockup |
| home-problem.jpg | "Why it breaks" carousel: Day 1/3/9/21 cards (bottom of the hero mockup visible at top) |
| home-desk-1.jpg | Desk step 01 "The company desk" with the dashboard screenshot |
| home-desk-2.jpg | Desk step 02 "The brief, before the link" with the Campaigns screen |
| home-desk-3.jpg | Desk step 03 "Every conversion has a state" with the Conversions ledger |
| home-how-it-works.jpg | Six-step tab stepper (Recruit selected) |
| home-companies-partners.jpg | For companies / For partners two-column copy and step lists |
| home-companies-partners-2.jpg | The two product screenshots (company campaigns, partner offers) with CTAs, and the start of "What the platform enforces" |
| home-enforces.jpg | Bento grid "Rules the platform keeps…" (ledger, masked contact, signed conversions, nothing goes live early) |
| home-faq.jpg | FAQ with filter chips and the open accordion |
| home-demo.jpg | Dark navy "Tell us the brief. We'll show you the desk." band with mockup |
| home-footer.jpg | Footer link columns, newsletter signup, socials |
| home-full.jpg | Full-page capture (~780 KB). Caveat: the sticky desk section shows its mockup only once, leaving large empty areas. Use for overview only. |
| request-demo.jpg | Request-a-demo modal form |
| partner-waitlist.jpg | Partner waitlist modal (two-panel form with role chips) |
| about.jpg | About page hero and the status quo vs BRDGR standard table |
| login.jpg | Login page (dark brand panel, form, Google/Apple sign-in) |
| sign-up.jpg | Sign-up account-type chooser (Company vs Growth Partner) |
| privacy.jpg | Privacy policy page with sticky TOC |
| mobile-hero.jpg | Mobile hero (390x844 @2x) |

## Issues observed on the live site
- The hero dashboard mockup overflows its section by ~100px and partly covers the "Why it breaks" eyebrow label (it reads "Why it…").
- `/partner` (footer "Overview" / "Affiliates" under For partners) returns **404** and shows an old "Under Construction" page in a different style (Mulish font, gradient background).
- Several footer links point to placeholders: "Why partnerships", "Contact" and "Legal policies" go to /sign-in; "Discover and Recruit", "Contract and Pay" and "Affiliate marketing" go to /sign-up. Some footer items are greyed out (Optimize, Managed services: Influencer, Analytics and attribution, Services, Help center).
- The nav "For companies" and "For partners" links target `#companies` and `#partners`, but no sections with those ids were found. Only `#desk`, `#how-it-works` and `#faq` exist, so these anchors may not scroll anywhere.
- Copy inconsistency: the desktop eyebrow reads "for companies and the partners who grow them", while the mobile one reads "For companies and Partners".
- There was no cookie banner and no floating widgets.
