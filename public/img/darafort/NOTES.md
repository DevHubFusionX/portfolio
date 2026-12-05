# Darafort — site notes (captured 2026-12-05 from https://darafort.com)

## Business
- **Name:** Darafort (brand "Dara"; also "DaraFort Global", "Darafort Global Services"; copyright line "DarafortLogistics")
- **What it does:** Technology-enabled cold-chain logistics / climate-tech platform. Aggregates 300 refrigerated (reefer) trucks and 500 dry trucks, with IoT temperature monitoring (±0.1°C), real-time GPS visibility, automated dispatch and digital proof of delivery. Own software platform: **DaraOS** (fleet aggregation, telemetry, operations dashboard) plus a mobile app.
- **Who it serves:** Enterprises moving temperature-sensitive goods — pharma (vaccines, insulin, biologics, 2–8°C), frozen food (-18°C), agri/perishables, retail chains, supermarkets, pharmacies, cold storage. Client logos shown: Newrest, Emzor, UNICEF, WHO, NPHCDA.
- **Location:** 3 Kudirat Abiola Way, Oregun, Ikeja, Lagos, Nigeria. Coverage: all 36 Nigerian states (Lagos, Abuja, Port Harcourt, Kano corridors).
- **Contact:** +234 811 577 9007, +234 912 116 8485, hello@darafort.com, contact@darafort.com. LinkedIn, Instagram.
- **Headline:** "The Digital Infrastructure Powering Africa's Cold Chain"
- **Sub-headline:** "Dara combines technology, real-time visibility and temperature-controlled logistics to help businesses safely move temperature-sensitive goods across Nigeria."
- **Quote:** "We are not just moving goods. We are digitising how temperature-sensitive goods move across Africa." — Dara leadership team

## Meta
- **Title:** Darafort — Best Cold-Chain Logistics & Reefer Trucks in Nigeria
- **Description:** Darafort is Nigeria's leading climate-tech and cold-chain logistics platform. 300+ refrigerated reefer trucks and 500 dry trucks for pharmaceutical supply chains, frozen food transport Lagos to Abuja, IoT temperature monitoring, and enterprise haulage across all 36 states.
- Rich JSON-LD: LocalBusiness/MovingCompany, FAQPage, WebSite (SearchAction), Service with Offers. Note: JSON-LD URLs point to daraexpress.com (not darafort.com) and the FAQ schema lists a different phone (+234 703 065 9111) — possible inconsistency worth flagging to the client.

## Home page sections (top to bottom)
1. **Header** — fixed nav (Platform, Services, Solutions, Network, Technology, Resources, Company dropdowns), EN | FR switch, Login, "Book a Demo" CTA. Hides on scroll down; turns white on light pages.
2. **Hero** — full-screen 3-slide background slideshow (solar-powered cold room, etc.) with dark overlay, headline with animated underline, CTAs "Calculate Freight Rates" / "Schedule a Demo" / "Explore Tech →", scrolling "Trusted by our clients" logo marquee.
3. **Stats strip** — 300 Reefer Trucks | 500 Dry Trucks | Real-Time Visibility | Temperature Monitoring | 36-State Coverage.
4. **Mobile app showcase** (#app-showcase) — "Logistics & tracking, right in your pocket." three phone mockups; GPS route visibility, IoT telemetry & excursion alerts, instant reefer dispatch & e-POD.
5. **Trust marquee divider** (repeats between sections) — ±0.1°C precision, GIT insured, 300 reefer, 500 dry, 36-state coverage, pharma grade.
6. **The problem today** (#how-it-works) — 01 Fragmented truck supply, 02 Temperature blind spots, 03 Opaque pricing & delays; then blue "The Dara Solution" card with reefer truck image and CTA.
7. **Why enterprises choose Dara** (#why-us) — image card grid with expandable (+) cards: ±0.1°C integrity, 36-state coverage, 99.8% safe arrival, 24/7 enterprise SLA, etc.
8. **Use cases** (#services) — expanding accordion image panels: Pharmaceutical, Refrigerated, Cold-Chain, Enterprise, Urban Cold-Chain Distribution (with "Book" button); "Get a custom quote" bar.
9. **Our journey** (#journey) — "Building Africa's Cold-Chain Infrastructure", warehouse image, leadership quote, timeline: solving cold-chain gaps (40%+ losses), IoT telemetry & DaraOS, pan-African network & corridors.
10. **FAQ** (#faq) — accordion of 6 questions (SEO-oriented).
11. **CTA band** — "The digital infrastructure for Africa's cold chain." Book a Demo / Speak to Dara.
12. **Footer** — blue (#0056B8), newsletter signup, link columns (Company, Services, Contact), giant "DaraFort Global" wordmark with truck icon, privacy/terms.

## Internal pages
- **/platform** — "DARAOS by Darafort": coded operations dashboard mockup (active shipments, fleet utilisation, on-time rate, temp compliance, shipment list, temp excursion alert).
- **/services** — "Precision logistics, tailored to your cargo." Service cards: Pharma Logistics (2–8°C), Frozen Food Transport (-18°C), Refrigerated Transport, Haulage.
- **/technology** — "Technology built for the complexity of cold-chain logistics" — problem, software, 30-second temperature monitoring, journey transparency, operational intelligence.
- **/booking-calculator** — Refrigerated truck hire & haulage price calculator (destination city + truck size 5T/10T/15T/30T → instant rate), popular corridors, truck sizes.
- **/contact** — "Speak to our cold chain experts." Lead form: name, work email, phone, website, origin region, monthly volume, requirement type, marketing opt-in.
- Also: /auth/login (customer login), external blog at resources.darafort.com.

## Key services
Pharma logistics (2–8°C, GDP), frozen food transport (-18°C), refrigerated truck hire (on-demand/dedicated, -20°C to +25°C), enterprise haulage / dry freight, urban last-mile cold distribution, solar-powered cold storage, IoT temperature monitoring, DaraOS platform, mobile app.

## Notable site features
- Instant freight rate calculator (booking flow)
- Demo booking CTAs throughout; detailed lead-qualification contact form
- Customer login portal; mobile app promo
- Floating chat widget (bottom-right bubble)
- EN/FR language switch (Google Translate based)
- Newsletter subscribe form
- Cookie consent banner ("Accept All")
- Hero background slideshow, logo marquee, scrolling trust strips, hide-on-scroll header, accordion use-case panels, expandable cards, FAQ accordion, scroll reveal animations
- Extensive SEO: JSON-LD schema, keyword-rich FAQ
- No WhatsApp button found
- Built with Tailwind CSS (Vite-style hashed assets)

## Brand colours (computed)
- **Primary blue:** #0056B8 (rgb 0,86,184) — primary buttons, footer, CTA band, solution card
- **White:** #FFFFFF — secondary buttons (blue text), hero text
- **Hero:** black/near-black (#000) background with dark gradient overlay over photos
- **Headings dark navy:** Tailwind slate-900 (oklch 0.208 0.042 265.8 ≈ #0F172A); slate-800 for h3
- **Light surfaces:** slate-50 / slate-100 (#F8FAFC / #F1F5F9)
- **Accent:** light sky blue (~#38BDF8) for hero underline / slider indicator; logo has a green accent arrow on light backgrounds

## Fonts (computed)
- **Headings:** Space Grotesk (600)
- **Body / paragraphs:** Outfit (300)
- **Base/nav:** Mulish

## Image files
| File | Shows |
|---|---|
| home-hero.jpg | Desktop hero: solar cold-room slide, headline, CTAs, client logo marquee (**recommended cover**) |
| home-app.jpg | Mobile app showcase section with three phone mockups |
| home-how-it-works.jpg | "The problem today" — three numbered challenges, top of blue solution card |
| home-solution.jpg | Blue "The Dara Solution" card with reefer truck, plus trust strip |
| home-why-us.jpg | "Why enterprises choose Dara" image card grid |
| home-services.jpg | "Use cases" expanding accordion panels (Urban Cold-Chain Distribution open) |
| home-journey.jpg | "Our journey" — warehouse image, quote, timeline |
| home-faq.jpg | FAQ accordion |
| home-cta-footer.jpg | Blue CTA band and footer with giant "DaraFort Global" wordmark |
| home-full.jpg | Full-page home screenshot 1440x7970 (~1.1 MB; hero captured on dark slide) |
| platform.jpg | /platform — DaraOS hero with operations dashboard mockup |
| services.jpg | /services — "Precision logistics, tailored to your cargo." + pharma/frozen cards |
| technology.jpg | /technology — blue hero "Technology built for the complexity of cold-chain logistics" (right side is empty in capture) |
| booking-calculator.jpg | /booking-calculator — price calculator form |
| contact.jpg | /contact — "Speak to our cold chain experts." + lead form |
| mobile-hero.jpg | Mobile (390x844 @2x) home hero, cold-room slide |
