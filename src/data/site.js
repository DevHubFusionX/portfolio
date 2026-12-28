// ─────────────────────────────────────────────────────────────
// All site content lives here. Replace the placeholders with your own.
// Images: put files in /public/img and set e.g. `photo: "/img/me.webp"`.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Franklin Anyanwu', // shown lowercase in the big wordmark (also update the loader in index.html)
  initials: 'FA',
  role: 'Product Designer & Full-Stack Developer',
  status: 'Available for projects worldwide',
  location: 'Lagos · Remote',
  email: 'devhubfusionx@gmail.com',
  resumeUrl: '/resume.pdf', // the "Download PDF" file in the resume modal
  url: 'https://devhubfusionx.site', // the QR code on the back of the badge opens this
  phone: '+234 803 053 1624',
  // QR code on the back of the badge opens a WhatsApp chat with this message already typed
  whatsapp: {
    number: '2348030531624', // country code + number, no + or spaces
    message: 'Hi Franklin, I saw your portfolio and I’d like to talk about a project.',
  },
  photo: '/img/me-portrait.webp', // hero badge + small avatar
  aboutPhoto: '/img/me-about.webp', // About page portrait
  socials: [
    { label: 'GitHub', href: 'https://github.com/DevHubFusionX' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/anyanwu-franklin-07b1bb272' },
    { label: 'X', href: 'https://x.com/DevHubFusionX' },
    { label: 'WhatsApp', href: 'https://wa.me/2348030531624' },
    { label: 'TikTok', href: 'https://tiktok.com/@DevHubFusionX' },
  ],

  hero: {
    // Big claim, one entry per line
    claim: ['I design products', 'people can’t afford', 'to get wrong.'],
    // Keyword subhead directly below the claim
    subhead: 'Web designer in Lagos building booking websites, WhatsApp stores and business systems.',
    // Proof links under the claim (each opens a case study). Keep this to the two core
    // projects; the rest live in "Selected work" and the Projects page.
    proof: [
      { label: 'Darafort, freight rates on the page', project: 'darafort' },
      { label: 'Moderate’s Textile, fabric store with WhatsApp ordering', project: 'moderates-textile' },
    ],
    // Price line directly under the hero proof links
    priceLine: 'Focused sites from ₦150k · Booking & WhatsApp from ₦200k · Business sites from ₦250k',
    // One line of facts under the price line (desktop)
    stats: ['5+ years', '20+ web projects shipped', 'Lagos → worldwide'],
    // Short intro (shown on phones under the claim)
    more: '5+ years designing and building fast web products. Currently at',
    moreLink: { label: 'Nemvol', project: 'nemvol' },
  },

  // Approved client quotes only (add entries only after explicit client permission).
  testimonials: [],

  // Clear Nigerian (₦) + International ($) pricing used across /website-prices-nigeria, /contact, schema and llms.txt
  pricing: {
    heading: 'Clear starting prices. No guessing.',
    intro:
      'Every project gets a fixed quote before work starts. These are starting prices for the scope shown — if your project needs more, I will tell you exactly what changes the price before you pay anything.',
    currencyNote: '50% to start, 50% before launch. You own your domain, accounts and content. Domain, hosting and payment-provider fees are paid at cost in your name unless your quote says they are included.',
    depositRule: '50% to start, 50% before launch.',
    focusedNote: {
      ngn: 'Need a single-page focused site? One offer, WhatsApp CTA and basic SEO start from ₦150,000.',
      usd: 'Need a single-page focused site? One offer, design + build and basic SEO start from $500.',
    },
    careNote: {
      ngn: 'Optional care plan from ₦30,000/month (updates, backups, small edits). Store or booking care from ₦50,000/month.',
      usd: 'Optional care plan available for ongoing updates, backups and priority fixes.',
    },
    tiers: [
      {
        id: 'booking',
        name: 'Booking enquiry site',
        priceNgn: 'From ₦200,000',
        priceUsd: 'From $950',
        subNgn: '7–14 days · Live engine from ₦450,000',
        subUsd: '7–14 days · Live engine from $1,800',
        timeline: '7–14 days',
        summary: 'For shortlets, hotels and event centres. Your rooms, halls, photos, rates and amenities on one fast page, with a WhatsApp date-check button so guests message ready to book.',
        included: [
          'Units/halls, photos, rates & amenities clearly structured',
          'WhatsApp date-check & booking enquiry handoff',
          'No live availability, payment or calendar sync at this tier',
          'Upgrade to live booking engine + Paystack from ₦450k / $1,800',
        ],
      },
      {
        id: 'business-website',
        name: 'Business website',
        priceNgn: 'From ₦250,000',
        priceUsd: 'From $950',
        subNgn: 'Up to 5 pages · Custom design',
        subUsd: 'Up to 5 pages · Typical $950–$2,000',
        timeline: '7–14 days',
        summary: 'Built to make your business look serious and turn searches into enquiries. Custom-designed around how your customers decide — never a recycled template.',
        included: [
          'Up to 5 custom-designed pages, mobile-first',
          'WhatsApp & contact form lead capture',
          'Google & basic SEO setup (metadata, sitemap, schema)',
          '2 weeks of launch support & 100% code ownership',
        ],
      },
      {
        id: 'whatsapp-store',
        name: 'WhatsApp catalogue storefront',
        priceNgn: 'From ₦200,000',
        priceUsd: 'From $750',
        subNgn: 'Custom catalogue + admin & training',
        subUsd: 'Custom catalogue + admin & training',
        timeline: '7–14 days',
        summary: 'Your products priced and organised on one fast page. Customers pick what they want and order straight to your WhatsApp with the product and price already filled in.',
        included: [
          'Custom catalogue with categories, search & clear prices',
          'Prefilled one-tap WhatsApp order messages',
          'Easy admin page + owner training so you update prices yourself',
          'First products loaded, Google/SEO setup & launch support',
        ],
      },
      {
        id: 'full-store',
        name: 'Full online store',
        priceNgn: 'From ₦600,000',
        priceUsd: 'From $1,800',
        subNgn: 'Paystack / Flutterwave · 30 days support',
        subUsd: 'Typical $1,800–$3,500 · Checkout & admin',
        timeline: '4–8 weeks',
        summary: 'For businesses ready to take paid orders without chasing transfers in chat. Complete cart, checkout, order management, delivery rules and owner training.',
        included: [
          'Cart, checkout & Paystack / Flutterwave payments',
          'Order & inventory management dashboard',
          'Delivery zones, shipping rules & notifications',
          'Owner training & 30 days of launch support',
        ],
      },
      {
        id: 'web-app',
        name: 'Web app, dashboard or MVP',
        priceNgn: 'From ₦1,200,000',
        priceUsd: 'From $2,500',
        subNgn: 'One core workflow · Fixed scope first',
        subUsd: 'Typical $2,500–$5,000 · One core workflow',
        timeline: '6–12 weeks',
        summary: 'One core workflow built properly: sign-in, database, dashboard or admin, and deployment. Fixed scope first, so you know what ships and what it costs.',
        included: [
          'Product UX & interactive preview before full build',
          'Authentication, database & core workflow engineering',
          'Admin or customer dashboard built in React / Next.js / Node',
          'Deployment, documentation & full repository handover',
        ],
      },
      {
        id: 'agency',
        name: 'Agency overflow',
        priceNgn: 'From ₦300,000/month',
        priceUsd: 'From $1,500/build',
        subNgn: 'Limited monthly capacity · White-label',
        subUsd: 'Or $1,500/month part-time capacity',
        timeline: 'Defined queue · async',
        summary: 'Design-engineer capacity for agencies that need a client site shipped without hiring. White-label available, defined queue, direct communication.',
        included: [
          'Figma-to-production React, Next.js & Tailwind builds',
          'White-label delivery under your agency brand',
          'Clean PRs, responsive QA & performance polish',
          'Direct async Slack, Linear or WhatsApp updates',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why not ₦100,000 like some website offers?',
        a: 'Those are usually recycled template sites. They can be fine for a basic presence. My work is custom-designed around how your customers enquire, book or buy, with WhatsApp ordering, Google setup and support included in the scope shown.',
      },
      {
        q: 'What is the difference between a booking enquiry site and a booking engine?',
        a: 'A booking enquiry site (from ₦200,000 / $950) shows your rooms, halls, rates, photos and amenities with a WhatsApp date-check button. A live booking engine (from ₦450,000 / $1,800) adds live availability, online Paystack deposits, admin controls and automated confirmations.',
      },
      {
        q: 'What is the difference between a WhatsApp catalogue and a full online store?',
        a: 'A WhatsApp catalogue storefront (from ₦200,000 / $750) organises your products with prices, admin training, first products loaded and one-tap prefilled WhatsApp orders. A full online store (from ₦600,000 / $1,800) adds cart, online Paystack/Flutterwave checkout, order management and delivery rules.',
      },
      {
        q: 'Where are you based and do you work remotely?',
        a: 'I am based in Lagos, Nigeria and work remotely with businesses, founders and agencies worldwide over WhatsApp, email and video calls.',
      },
      {
        q: 'Can you reduce the price?',
        a: 'Yes — by reducing scope. Fewer pages, fewer products loaded, or enquiry-only instead of online payment. I will show you what comes out so the price stays honest.',
      },
      {
        q: 'Do you take payment before I see anything?',
        a: 'For shortlet, hotel, event and catalogue projects, I can prepare a short sample first so you see your own business on the page. Full build starts with 50% deposit after we agree scope and fixed price.',
      },
      {
        q: 'How does payment and ownership work?',
        a: '50% to start, 50% before launch for websites and stores. Larger web apps bill across clear milestones. You own your domain, accounts, design files and code. Domain, hosting and payment-provider fees are paid at cost in your name unless your quote says they are included.',
      },
      {
        q: 'How fast do you reply to enquiries?',
        a: 'Fixed quote within 24 hours after a quick scope call or WhatsApp message.',
      },
    ],
  },

  // "Work with me" page (/contact): project brief form + how I work + FAQ
  contact: {
    // Free key from https://web3forms.com (sent to your email). Empty = the form opens the
    // visitor's email app with the brief written out instead.
    web3formsKey: 'da11bfea-69b5-4365-9e39-8a338b943917',
    heading: 'Let’s build something people understand at first glance.',
    intro:
      'Tell me about your project and I’ll reply within 24 hours with questions, a clear plan and a fixed quote. Websites, booking pages, WhatsApp stores, e-commerce and web apps — in Lagos, across Nigeria and worldwide.',
    projectTypes: [
      'Focused one-page site',
      'Booking enquiry site (₦200k+)',
      'WhatsApp catalogue (₦200k+)',
      'Business website (₦250k+)',
      'Live booking engine (₦450k+)',
      'Full online store (₦600k+)',
      'Web app or MVP',
      'Agency overflow',
      'Redesign',
    ],
    budgets: [
      '₦150k – ₦200k (Focused / Booking enquiry / WhatsApp catalogue)',
      '₦250k – ₦400k (Business website)',
      '₦450k – ₦600k+ (Live booking engine / Full store)',
      '₦1.2m+ / $2,500+ (Web app / MVP)',
      '₦300k/mo / $1,500 (Agency overflow)',
      'Not sure yet',
    ],
    timelines: ['As soon as possible', 'Within a month', '1 – 3 months', 'Flexible'],
    steps: [
      { title: 'Brief and call', text: 'You send the form or WhatsApp me, I read it and reply within 24 hours to align on your goals, users and scope.' },
      { title: 'Plan and quote', text: 'You get a written plan: pages and features, timeline and a fixed price with a 50% deposit to start. No surprises later.' },
      { title: 'Design', text: 'I design the key screens first so you can see and react to the real thing early, then the rest of the site.' },
      { title: 'Build', text: 'I build it fast and responsive, with working previews you can open on your own phone as it comes together.' },
      { title: 'Launch and support', text: 'I handle the launch, domain and search basics, then stay on hand for fixes and improvements.' },
    ],
    durations: [
      { label: 'Focused / Business / Enquiry site', value: '7 – 14 days' },
      { label: 'WhatsApp catalogue storefront', value: '7 – 14 days' },
      { label: 'Full online store', value: '4 – 8 weeks' },
      { label: 'Web app or MVP', value: '6 – 12 weeks' },
    ],
    faqs: [
      {
        q: 'How much does a website cost?',
        a: 'In Nigeria: booking enquiry sites and WhatsApp catalogue storefronts start from ₦200,000, business websites from ₦250,000, live booking engines from ₦450,000, full online stores from ₦600,000, web apps/MVPs from ₦1,200,000, and agency overflow from ₦300,000/month. International pricing starts from $500 (focused landing), $750 (catalogue), $950 (business site), $1,800 (full store / booking engine), and $2,500 (web app/MVP).',
      },
      {
        q: 'How long will my project take?',
        a: 'Focused sites, business websites, booking enquiry pages and WhatsApp catalogues typically launch in 7–14 days once content is ready. Full online stores take 4–8 weeks, and web apps or MVPs take 6–12 weeks.',
      },
      {
        q: 'Do I own the website and the code?',
        a: 'Yes. Once the final balance is paid, the design, the code and the domain are 100% yours.',
      },
      {
        q: 'What types of products do you build?',
        a: 'I focus exclusively on fast, responsive web products — business websites, booking enquiry sites and engines, WhatsApp catalogue storefronts, full online stores, dashboards and web apps that work smoothly on every phone browser.',
      },
      {
        q: 'Do you work with clients outside Nigeria?',
        a: 'Yes. I’m based in Lagos and work remotely with clients worldwide, over email, WhatsApp and video calls.',
      },
      {
        q: 'How fast do you reply?',
        a: 'I reply to all project briefs and WhatsApp messages within 24 hours.',
      },
      {
        q: 'What technology do you use?',
        a: 'Mostly React and Next.js for the front end, Node.js and TypeScript for the back end, Tailwind CSS for styling, and Vercel for hosting — fast, maintainable and SEO-ready.',
      },
    ],
  },

  // ID badge hanging in the hero
  badge: {
    dept: 'Design pass',
    role: 'Designer & Full-Stack Developer',
    years: '5+ yrs',
    skills: ['UX & UI', 'Design systems', 'Prototyping', 'Web'],
    availability: 'Available for work',
    strapText: 'design pass · franklin anyanwu · ',
  },

  // Words light up one by one as you scroll
  statement:
    'I design and build websites for businesses where a confusing step costs money: a freight quote, a solar system, a bill payment, or the decision to hire a studio.',

  capabilities: [
    'Product strategy', 'Design systems', 'UX and UI design', 'Prototyping',
    'User research', 'Calculators & quote tools', 'Booking & WhatsApp flows', 'Web design',
    'Information architecture', 'Design engineering (HTML, CSS, React)',
  ],
  techStack: [
    'React', 'Next.js', 'TypeScript', 'Node.js', 'Express',
    'Tailwind CSS', 'PostgreSQL', 'MongoDB', 'MySQL', 'Supabase',
    'Firebase', 'Stripe', 'Paystack', 'Mapbox', 'Figma',
  ],
  deliveryProof: [
    { metric: '36 states', source: 'Darafort · Cold-Chain Logistics', detail: 'Instant freight-rate calculator, DaraOS platform UI and enterprise lead qualification.' },
    { metric: '1 tap', source: 'Moderate’s Textile · E-commerce', detail: 'From any of 68 products to a WhatsApp order with the product and price already typed.' },
    { metric: '36 + FCT', source: 'Dremcell · Solar Energy', detail: 'Solar load calculator with sun hours for every state, PDF spec sheets and WhatsApp booking.' },
  ],
  howIWork:
    'We start with a free 30-minute call. You get a fixed quote within 24 hours after scope, with 50% deposit to start and 50% before launch. I take 1–2 projects at a time, send weekly working previews you can open on your phone, include 2 weeks of post-launch support, and hand over 100% ownership of your code, design and domain.',
  mentoringText:
    'I mentor early-career designers through portfolio reviews, mock interviews and career sessions, and run workshops for design students.',

  // Shown in the resume modal (Resume button in the menu)
  resume: {
    headline: 'Product Designer & Full-Stack Developer · Web apps, platforms and automation',
    linkedin: { label: 'linkedin.com/in/anyanwu-franklin-07b1bb272', href: 'https://www.linkedin.com/in/anyanwu-franklin-07b1bb272' },
    github: { label: 'github.com/DevHubFusionX', href: 'https://github.com/DevHubFusionX' },
    summary:
      'Product designer and full-stack web developer with 5+ years and 20+ web projects shipped, based in Lagos and working with clients worldwide. I design and build fast websites, booking platforms, e-commerce stores and web apps with React, Next.js, Node.js and TypeScript, from the first screen to the production launch.',
    experience: [
      {
        company: 'Nemvol', domain: 'nemvol.com', role: 'Web Designer & Developer', dates: 'Present',
        meta: 'Product studio building web products and founder platforms, delivered in 8–12 weeks.',
        bullets: [
          'Build fast, responsive web applications and interactive UI components.',
          'Built the frontend of the Nemvol website: hero, scroll-focus story section, product showcase and enquiry flow.',
          'Implement and maintain the design system across builds.',
        ],
      },
      {
        company: 'Darafort', domain: 'darafort.com', role: 'Web Designer & Developer (client project)', dates: '2026',
        meta: 'Lagos · Cold-chain logistics & solar climate infrastructure (darafort.com & climate.darafort.com) across all 36 Nigerian states.',
        bullets: [
          'Designed and built the Darafort website, instant freight-rate calculator and DaraOS platform pages.',
          'Designed and built Darafort Climate (climate.darafort.com): Technology & Infrastructure pages, live hub telemetry UI and measurable climate impact.',
          'Built a lead-qualifying contact form, English/French switch and structured data for search.',
        ],
      },
      {
        company: 'Pango', domain: 'pango.ai', role: 'Web Designer & Developer', dates: '2026',
        meta: 'Y Combinator-backed Agentic OS for e-commerce operations across delivery, returns, tracking, support and 100+ carriers.',
        bullets: [
          'Designed and built the landing page: YC-backed hero, live Delivery Agent and Returns UI cards, and multi-agent bento showcase.',
          'Built the 7-module Agentic OS hub diagram, stack-and-carrier integration ribbon, brand testimonial carousel and 15-minute demo booking flow.',
        ],
      },
      {
        company: 'Bannerbear', domain: 'bannerbear.com', role: 'Web Designer & Developer', dates: '2026',
        meta: 'API & automation platform for generating template-based images, videos and PDFs via REST API, Zapier and MCP agents.',
        bullets: [
          'Designed and built the landing page: hero workflow pipeline, Image/PDF and Video API cards, and 50+ tool integration showcase.',
          'Built the live REST API code-to-banner preview, 2×2 industry solutions grid and 30-credit free trial conversion flow.',
        ],
      },
      {
        company: 'Moderate’s Textile', domain: 'moderatestextile.com', role: 'Web Designer & Developer (client project)', dates: '2025',
        meta: 'Kano · Fabric and clothing store in Kantin Kwari Market, delivering across Nigeria and Ghana.',
        bullets: [
          'Designed and built the online store: best-sellers home page, 68-product catalogue with categories, search, sorting and grid/list views.',
          'Built product pages with colour galleries, share links and one-tap WhatsApp ordering with the product and price pre-filled.',
        ],
      },
      {
        company: 'BillAfrique', domain: 'billafrique.com', role: 'Web Designer & Developer (client project)', dates: '2025',
        meta: 'Nigerian utility & bill-payment hub for electricity tokens, broadband, airtime and instant meter lookup.',
        bullets: [
          'Designed and built the web platform for fast prepaid meter lookup, electricity token purchases and utility payments.',
          'Focused on clear transaction flows, mobile responsiveness and straightforward error handling.',
        ],
      },
      {
        company: 'Independent (DevHubFusionX)', role: 'Freelance Designer & Developer', dates: '2020 – Present',
        meta: 'Remote · Contract work with startups and small businesses, alongside full-time roles.',
        bullets: ['Websites and product work for startups, logistics, e-commerce and service businesses.'],
      },
    ],
    skills: [
      { label: 'Engineering', text: 'React, Next.js, TypeScript, Node.js, REST APIs, PostgreSQL, MongoDB, authentication, payments, Vercel' },
      { label: 'Product & UX', text: 'Product strategy, end-to-end UX, user research (interviews, usability testing), information architecture' },
      { label: 'Design', text: 'Design systems, UI and visual design, interaction design, prototyping (Figma)' },
      { label: 'Collaboration', text: 'Cross-functional work with product, engineering and marketing; design–engineering handoff; written, async communication' },
    ],
    languages: 'English',
  },

  about: {
    statement: 'I make complex software feel simple to use.',
    lead: 'I care about the moment someone opens a product and immediately understands what to do next.',
    facts: [
      { label: 'Experience', value: '5+ years · 20+ projects shipped' },
      { label: 'Focus', value: 'Product design & full-stack development' },
      { label: 'Industries', value: 'Logistics, e-commerce, energy, fintech' },
      { label: 'Location', value: 'Lagos, Nigeria · Available worldwide' },
    ],
    sections: [
      {
        label: 'Why I design',
        heading: 'Products people depend on',
        paragraphs: [
          'I’m drawn to products where a confusing screen has a real cost: a failed payment, a missed appointment, a lost customer.',
          'That’s where clear design matters most, and where I do my best work.',
        ],
      },
      {
        label: 'What I believe',
        heading: 'Complexity is not the enemy. Confusion is.',
        paragraphs: [
          'Some products are complex because the work is complex. My job isn’t to hide that. It’s to organise it so people always know where they are and what to do next.',
        ],
      },
    ],
    beliefsIntro: 'Each of these changed a decision I made, and each one paid off.',
    beliefs: [
      {
        claim: 'Complexity can’t always be removed. It has to be organised.',
        text: 'Founders arrive at Nemvol carrying agency burnout and half-formed scopes. Organising the site into pain points, four timed services, live product proofs and a guided brief turned a noisy pitch into a clear sequence.',
        project: 'nemvol',
      },
      {
        claim: 'The support queue is a better brief than a brainstorm.',
        text: 'Instead of writing generic studio copy for Nemvol, every section answers the exact doubts founders raise before signing: delivery speed (8–12 weeks), weekly demos and 100% code ownership.',
        project: 'nemvol',
      },
      {
        claim: 'A design system is a way of working, not a Figma file.',
        text: 'Across Darafort’s cold-chain logistics site and Darafort Climate’s Technology and Infrastructure pages, shared tokens and components kept freight calculators, DaraOS previews and impact pages consistent as scope grew.',
        project: 'darafort',
      },
      {
        claim: 'Earn trust before you ask for anything.',
        text: 'Before asking homeowners or business owners to book a site survey on Dremcell, the interactive solar load calculator lets them size their own appliances, test blackout runtime and sanity-check quotes, so the enquiry step feels earned.',
        project: 'dremcell',
      },
    ],
    timeline: [
      { company: 'Nemvol', role: 'Web Designer & Developer', dates: 'Present', place: 'Nigeria', text: 'Fast, responsive web apps, interactive UI components and design-system work, including the studio’s own website.', project: 'nemvol' },
      { company: 'Darafort', role: 'Web Designer & Developer (client)', dates: '2026', place: 'Lagos', text: 'Designed and built the website, freight-rate calculator and DaraOS platform pages.', project: 'darafort' },
      { company: 'Moderate’s Textile', role: 'Web Designer & Developer (client)', dates: '2025', place: 'Kano', text: 'Designed and built the online fabric and clothing store, its filterable catalogue and WhatsApp ordering.', project: 'moderates-textile' },
      { company: 'Dremcell', role: 'Web Designer & Developer (client)', dates: '2026', place: 'Lagos', text: 'Designed and built the solar installation website, interactive 36-state appliance load calculator and WhatsApp site-survey flow.', project: 'dremcell' },
      { company: 'Brdgr', role: 'Web Designer & Developer (client)', dates: '2026', place: 'Remote', text: 'Designed and built the website for a B2B partnership platform, including the demo request and partner waitlist.' /* , project: 'brdgr' */ },
      { company: 'Zuwa', role: 'Web Designer & Developer', dates: '2026', place: 'Remote', text: 'Designed and built the launch website for a fintech app: bills, a personal wallet and escrow-protected shopping.', project: 'zuwa' },
      { company: 'Independent (DevHubFusionX)', role: 'Freelance Designer & Developer', dates: '2020 – Present', place: 'Remote', text: 'Websites and product work for small businesses.' },
    ],
  },
}

// Case studies. `base` = dark panel colour, `glow` = soft light behind the screenshot,
// `accent` = colour used for labels on the case study page.
const projectSource = [
  {
    slug: 'nemvol',
    company: 'Nemvol',
    role: 'Product design + build',
    sector: 'Product studio',
    years: '2026',
    status: 'Live',
    outcome: 'Shipped a founder-focused studio website with timed service tiers and a 24-hour brief flow.',
    title: 'A website that makes a new product studio feel like a safe bet',
    summary: 'Nemvol builds web products and founder platforms, with a working product in 8–12 weeks and full code ownership. I built the frontend of its website: the hero, a scroll-led story of founder pain points, a showcase of real products and an enquiry flow that does half the briefing.',
    stats: [
      { value: '8–12 wks', label: 'Delivery promise, made obvious' },
      { value: '5', label: 'Live products showcased' },
    ],
    base: '#05070d',
    glow: '#2563eb',
    accent: '#2563eb',
    image: '/img/nemvol/home-hero.jpg',
    device: 'desktop',
    href: 'https://www.nemvol.com',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Nemvol Limited' },
      { label: 'Built with', value: 'Vite, Tailwind CSS' },
      { label: 'Scope', value: 'Home, products, services, about, contact' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Selling speed without sounding like every agency',
        sections: [
          {
            label: 'The brief',
            heading: 'Founders have been burned before',
            paragraphs: [
              'Nemvol’s customers are founders who have usually tried the two obvious options already: an agency that took months, or a freelancer who disappeared halfway through. The studio’s promise is the opposite of both: weekly working demos, launch in 8–12 weeks and 100% code ownership from day one.',
              'The website had to make that promise believable in the first few seconds, then answer the doubts a founder would bring to a sales call before they ever book one.',
            ],
            image: '/img/nemvol/home-hero.jpg',
            imageAlt: 'Nemvol home page hero on a dark background with a blue light streak',
          },
          {
            label: 'The decision',
            heading: 'Name the failure before the services',
            paragraphs: [
              'I did not open with a services menu. Founders who have already been burned need to recognise the failure first. The home page names three of those failures and brings one into focus at a time. The four services come after that, each with its timeframe before the description.',
            ],
          },
          {
            label: 'Structure',
            heading: 'Every section answers one doubt',
            paragraphs: [
              'The home page reads like a conversation: the problem founders recognise, what Nemvol does about it, proof that it works, then a single clear way to get in touch.',
              '“Why founders come to us” names three common failures. As you scroll, one pain point comes into focus while the others blur, so the reader takes them in one at a time instead of skimming a wall of text.',
            ],
            image: '/img/nemvol/home-why-2.jpg',
            imageAlt: 'The “Why founders come to us” section with one pain point in focus',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'From first impression to enquiry',
        sections: [
          {
            label: 'Services',
            heading: 'Four services you can read in ten seconds',
            paragraphs: [
              'Discovery Sprint, MVP Express, Launch & Grow and Dedicated Tech Team sit in a numbered list, each with its timeframe first. A founder can see how long things take before reading anything else.',
            ],
            image: '/img/nemvol/home-services.jpg',
            imageAlt: 'Numbered list of Nemvol’s four services',
          },
          {
            label: 'Proof',
            heading: 'Real products instead of promises',
            paragraphs: [
              'The products section shows live work as large, browser-style previews: a fintech app with escrow payments, a dating app, a facility-management booking site, a photography portfolio and a cold-chain logistics platform. A founder’s testimonial follows, with the numbers that matter to the next founder: 10 weeks to launch and full ownership of the code.',
            ],
            image: '/img/nemvol/home-products-3.jpg',
            imageAlt: 'Product showcase cards for Lucis and Darafort',
          },
          {
            label: 'Contact',
            heading: 'An enquiry form that does half the briefing',
            paragraphs: [
              'The contact page asks which service the founder is after and what they want to achieve, and promises a reply from a senior tech lead within 24 hours. A “Copy AI Brief Prompt” helper gives founders a ready-made prompt to turn a rough idea into a clear brief before they write.',
            ],
            image: '/img/nemvol/contact.jpg',
            imageAlt: 'Nemvol contact page with the enquiry form',
          },
        ],
      },
    ],
  },
  {
    slug: 'darafort',
    company: 'Darafort',
    role: 'Product design + build',
    sector: 'Cold-chain logistics',
    years: '2026',
    status: 'Live',
    outcome: 'Replaced manual freight-rate calls with an instant 36-state calculator and live DaraOS dashboard preview.',
    title: 'Making cold-chain logistics in Nigeria easy to trust and easy to book',
    summary: 'Darafort moves medicines, frozen food and fresh produce across Nigeria in temperature-controlled trucks. I designed and built its website: a story-led home page, an instant freight-rate calculator, pages for its DaraOS platform and a contact form that qualifies enterprise leads.',
    stats: [
      { value: '36', label: 'States covered by the network' },
      { value: '800', label: 'Trucks presented (300 reefer, 500 dry)' },
    ],
    base: '#031a3a',
    glow: '#0056b8',
    accent: '#0056B8',
    image: '/img/darafort/home-hero.jpg',
    device: 'desktop',
    href: 'https://darafort.com',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Darafort, Lagos' },
      { label: 'Built with', value: 'Vite, Tailwind CSS' },
      { label: 'Scope', value: 'Website, rate calculator, platform pages' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Logistics where a warm truck means lost stock',
        sections: [
          {
            label: 'The business',
            heading: 'Goods that spoil if the cold chain breaks',
            paragraphs: [
              'Darafort runs a network of refrigerated and dry trucks across all 36 Nigerian states, with temperature monitoring to ±0.1°C, live GPS tracking and its own operations software, DaraOS. Its customers move vaccines, insulin, frozen food and fresh produce: cargo where one temperature spike can mean the whole load is lost.',
              'Its buyers are operations and procurement teams at pharma companies, food businesses and health agencies. They need to see scale, reliability and clear prices before they will talk to sales.',
            ],
            image: '/img/darafort/home-hero.jpg',
            imageAlt: 'Darafort home page hero: “The Digital Infrastructure Powering Africa’s Cold Chain”',
          },
          {
            label: 'The story',
            heading: 'Problem first, then the solution',
            paragraphs: [
              'Right after the hero and a strip of client logos (UNICEF, WHO, Emzor, Newrest), the home page names the three problems every buyer already knows: fragmented truck supply, temperature blind spots and opaque pricing. A blue “Dara Solution” card answers all three at once.',
            ],
            image: '/img/darafort/home-how-it-works.jpg',
            imageAlt: '“The problem today” section with three numbered challenges',
          },
          {
            label: 'The decision',
            heading: 'Show the rate, and still qualify the unusual job',
            paragraphs: [
              'I did not hide the price behind a demo request. A destination and a truck size return a rate on the page, which is enough for a standard lane. The contact form still asks for origin, monthly volume and cargo type, so a job that does not fit those corridors reaches sales with the facts they need.',
            ],
          },
        ],
      },
      {
        label: 'Key features',
        heading: 'From first look to booked demo',
        sections: [
          {
            label: 'Use cases',
            heading: 'One panel per kind of cargo',
            paragraphs: [
              'Pharmaceutical, refrigerated, cold-chain, enterprise and urban distribution each get an image panel that expands when chosen, so a buyer goes straight to their own case instead of reading about everyone else’s.',
            ],
            image: '/img/darafort/home-services.jpg',
            imageAlt: 'Expanding “Use cases” panels',
          },
          {
            label: 'Pricing',
            heading: 'Instant prices instead of a sales call',
            paragraphs: [
              'The booking calculator turns a destination city and truck size (5 to 30 tonnes) into an instant rate, and lists the popular corridors. Pricing that used to need a phone call is now a few taps.',
            ],
            image: '/img/darafort/booking-calculator.jpg',
            imageAlt: 'Freight rate calculator page',
          },
          {
            label: 'Platform',
            heading: 'DaraOS, shown rather than described',
            paragraphs: [
              'The platform page opens with a live-looking operations dashboard built in code, not a static picture: active shipments, fleet use, on-time rate, temperature compliance and a temperature alert. Buyers see what they would get before booking a demo.',
            ],
            image: '/img/darafort/platform.jpg',
            imageAlt: 'DaraOS platform page with an operations dashboard',
          },
          {
            label: 'Leads',
            heading: 'A contact form that qualifies the lead',
            paragraphs: [
              'The contact page asks for the things the sales team needs on the first call: origin region, monthly volume and type of requirement. The site also has an English/French switch, a customer login, a newsletter sign-up and structured data so search engines can show its FAQs and services.',
            ],
            image: '/img/darafort/contact.jpg',
            imageAlt: 'Darafort contact page with the enquiry form',
          },
        ],
      },
    ],
  },
  {
    slug: 'darafort-climate',
    company: 'Darafort Climate',
    role: 'Product design + build',
    sector: 'Climate infrastructure',
    years: '2026',
    status: 'Live',
    outcome: 'Unified two climate-tech sites into one clear story covering solar hubs, DaraOS and measurable impact.',
    title: 'Explaining solar cold-chain infrastructure so buyers and partners trust it fast',
    summary: 'Dara Climate Technologies pairs off-grid solar refrigeration, electric refrigerated transit and live IoT telemetry under DaraOS. I designed and built its two-part climate site, Technology and Infrastructure, so buyers and partners can follow a hardware-and-software network without a sales deck.',
    stats: [
      { value: '2', label: 'Sites in one system: Technology and Infrastructure' },
      { value: '6', label: 'DaraOS modules explained on one screen' },
    ],
    base: '#08142b',
    glow: '#0056b8',
    accent: '#0056B8',
    image: '/img/darafort-climate/home-hero.jpg',
    device: 'desktop',
    href: 'https://climate.darafort.com',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Darafort, Lagos' },
      { label: 'Built with', value: 'React, Vite, Tailwind CSS' },
      { label: 'Scope', value: 'Technology & Infrastructure pages, DaraOS & impact UI' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Clean energy, intelligent refrigeration and electric transit in one story',
        sections: [
          {
            label: 'The mission',
            heading: 'Building Africa’s climate-smart cold chain',
            paragraphs: [
              'Darafort’s climate division replaces diesel-heavy cold rooms and fragmented transport with off-grid solar refrigeration, electric refrigerated mobility and continuous IoT telemetry under DaraOS.',
              'Two kinds of visitor land here: shippers who want to move cargo now, and partners evaluating the technology. The hero gives each one their own button, one to ship cargo and one to explore the operating system, so neither has to read the other’s story first.',
            ],
            image: '/img/darafort-climate/home-hero.jpg',
            imageAlt: 'Darafort Climate home page hero: “Building Africa’s Climate-Smart Cold Chain.”',
          },
          {
            label: 'Problem & shift',
            heading: 'Fragmented operations vs. unified intelligence',
            paragraphs: [
              'Before any features, the page shows the gap side by side: cooling, transport and monitoring running as three separate systems on the left, and as one connected layer on the right. Buyers see their current setup before they see the product.',
            ],
            image: '/img/darafort-climate/home-problem-solution.jpg',
            imageAlt: 'Side-by-side diagram contrasting Fragmented Operations with Unified Intelligence',
          },
          {
            label: 'Core pillars',
            heading: 'Move temperature-sensitive products smarter',
            paragraphs: [
              'The stack is split into three pillars, Solar Cooling, Real-Time Visibility and Zero-Emission Transit, each with one clear outcome, so a buyer can scan the whole offer in a few seconds.',
            ],
            image: '/img/darafort-climate/home-pillars.jpg',
            imageAlt: 'Three frosted pillars for Solar Cooling, Real-Time Visibility and Zero-Emission Transit',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'From operating system to measurable climate impact',
        sections: [
          {
            label: 'DaraOS',
            heading: 'The intelligence connecting everything',
            paragraphs: [
              'Six cards cover what the software does: booking and dispatch, IoT monitoring, route optimisation, cold storage management, data and analytics, and fleet integration. One grid answers “what does DaraOS actually do?” without a demo.',
            ],
            image: '/img/darafort-climate/home-daraos.jpg',
            imageAlt: 'DaraOS six-card platform intelligence grid on royal blue',
          },
          {
            label: 'Industries',
            heading: 'Built for what can’t afford to fail',
            paragraphs: [
              'Each of the five sectors that depend on an unbroken cold chain gets its own photo: pharmaceuticals, food and agriculture, FMCG, hospitality and distributors. Four headline figures sit underneath, so a buyer finds their industry and the proof in one place.',
            ],
            image: '/img/darafort-climate/home-industries.jpg',
            imageAlt: 'Target industries photography grid and four headline metrics',
          },
          {
            label: 'Climate hubs',
            heading: 'Live hub operations shown as interface',
            paragraphs: [
              'The Infrastructure page shows hub operations as interface instead of claims: a live cold-room feed from the Lagos hub, a temperature-reliability gauge, cold dispatch and impact figures, built in code so they read like the real product.',
            ],
            image: '/img/darafort-climate/infrastructure-hub.jpg',
            imageAlt: 'Climate Hub Operations bento UI with telemetry feed and 99% optimal temperature gauge',
          },
          {
            label: 'Impact',
            heading: 'Turning commercial activity into climate impact',
            paragraphs: [
              'The page ends by turning shipments into environmental figures: cargo kept intact, solar energy used on site, electric kilometres driven, diesel displaced and temperature excursions prevented. Partners and funders get the numbers they report on.',
            ],
            image: '/img/darafort-climate/infrastructure-impact.jpg',
            imageAlt: 'Measurable climate impact cards showing cargo integrity, solar energy and diesel displaced',
          },
        ],
      },
    ],
  },
  /* {
    slug: 'brdgr',
    company: 'Brdgr',
    role: 'Web designer & developer',
    sector: 'B2B partnership platform',
    years: '2026',
    status: 'Pre-launch',
    title: 'A website that explains a complex B2B platform one rule at a time',
    seoDescription: 'Brdgr case study: B2B partnership platform designed and built for prop firms, brokers and fintechs to contract, track and pay affiliates.',
    summary: 'Brdgr helps prop firms, brokers and fintechs run partner programmes: recruit vetted affiliates, sign terms before any tracking link exists, track every conversion and pay from a ledger both sides can audit. I designed and built its website, which turns a two-sided platform with a lot of rules into a story a buyer can follow in one scroll.',
    stats: [
      { value: '6', label: 'Steps, from recruit to pay, each explained on the page' },
      { value: '2', label: 'Audiences served: companies and partners' },
    ],
    base: '#0b1224',
    glow: '#0364ff',
    accent: '#0364FF',
    image: '/img/brdgr/home-hero.jpg',
    device: 'desktop',
    href: 'https://www.getbrdgr.com',
    meta: [
      { label: 'Role', value: 'Web Designer & Developer' },
      { label: 'Client', value: 'BRDGR Solutions Ltd' },
      { label: 'Built with', value: 'Next.js' },
      { label: 'Scope', value: 'Website, demo request, partner waitlist' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Partnerships run on trust, and usually on spreadsheets',
        sections: [
          {
            label: 'The business',
            heading: 'Two sides who don’t fully trust each other',
            paragraphs: [
              'Companies in performance industries pay affiliates, introducing brokers and creators for the customers they bring in. Today the terms live in chat threads, tracking is patchy and every payout turns into a negotiation.',
              'Brdgr puts the whole deal in one place: terms are signed before a tracking link exists, contact details stay masked until both sides agree, and every payout moves through a ledger (Pending, Held, Confirmed, Paid) that either side can check.',
            ],
            image: '/img/brdgr/home-hero.jpg',
            imageAlt: 'Brdgr home page hero: “Every partner deal, signed, tracked, and paid.”',
          },
          {
            label: 'The problem',
            heading: 'Show the mess before selling the fix',
            paragraphs: [
              '“Why it breaks” walks through a partnership from day 1 to day 30 as a row of cards: the terms that live in a thread, the link that goes live before anyone signs, the payout where the two sides are a thousand dollars apart. Buyers recognise their own month before they see the product.',
            ],
            image: '/img/brdgr/home-problem.jpg',
            imageAlt: '“Why it breaks” card carousel',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'Making a rules-heavy product easy to follow',
        sections: [
          {
            label: 'The desk',
            heading: 'Scroll the story, the screen changes with it',
            paragraphs: [
              'The product section sticks in place while three short steps scroll past: the company desk, the brief before the link, and conversions with a clear state. Each step swaps in the matching product screen, so the copy and the interface always line up.',
            ],
            image: '/img/brdgr/home-desk-1.jpg',
            imageAlt: '“The company desk” step with the dashboard screen',
          },
          {
            label: 'How it works',
            heading: 'Six steps, one at a time',
            paragraphs: [
              'Recruit, Vet, Match, Contract, Track and Pay sit in a tabbed stepper. Each step shows what you do, what Brdgr does and what the step produces, so the order of the process explains itself: nothing can happen before the step that comes first.',
            ],
            image: '/img/brdgr/home-how-it-works.jpg',
            imageAlt: 'Six-step “How it works” stepper',
          },
          {
            label: 'The rules',
            heading: 'Rules the platform keeps, shown as interface',
            paragraphs: [
              'Four bento cards turn the platform’s guarantees into small pieces of UI: the ledger’s payment states, masked contact details, a signed server-to-server conversion and a checklist that keeps a campaign locked until both sides have signed.',
            ],
            image: '/img/brdgr/home-enforces.jpg',
            imageAlt: '“What the platform enforces” bento grid',
          },
          {
            label: 'Conversion',
            heading: 'One ask for each audience',
            paragraphs: [
              'Companies get “Request a demo”, with a short form that asks for their role (prop firm, broker and so on). Partners get “Join the partner waitlist”. The site also has a light and dark theme, a filterable FAQ and sign-in with Google or Apple.',
            ],
            image: '/img/brdgr/request-demo.jpg',
            imageAlt: 'Brdgr demo request form',
          },
        ],
      },
    ],
  }, */
  {
    slug: 'dremcell',
    company: 'Dremcell',
    role: 'Product design + build',
    sector: 'Solar energy & clean tech',
    years: '2026',
    status: 'Live · Preview',
    isPreview: true,
    outcome: 'Turned solar sizing into a self-serve 36-state + FCT calculator with PDF spec export and WhatsApp booking.',
    title: 'Turning solar sizing in Nigeria from guesswork into an honest interactive tool',
    seoDescription: 'Dremcell case study: solar installation website and interactive appliance load calculator designed and built for Nigerian homes and businesses.',
    summary: 'Dremcell designs and installs solar, inverter and battery systems across Lagos, Ogun, Oyo and Abuja. I designed and built its website and its solar load calculator, where homeowners and businesses pick their appliances, check how long the battery lasts at night, download a PDF spec sheet and book a free site survey on WhatsApp.',
    stats: [
      { value: '1 min', label: 'To request a site survey on WhatsApp' },
      { value: '36 + FCT', label: 'States with their own sun hours in the calculator' },
    ],
    base: '#0b241b',
    glow: '#2f8f5b',
    accent: '#2f8f5b',
    image: '/img/dremcell/home-hero.jpg',
    device: 'desktop',
    href: 'https://dremcell.vercel.app',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Dremcell, Lagos' },
      { label: 'Built with', value: 'React, Vite, Tailwind CSS' },
      { label: 'Scope', value: 'Website, solar load calculator, PDF export & WhatsApp survey flow' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Making solar easy to understand before an engineer visits',
        sections: [
          {
            label: 'The business',
            heading: 'Steady power without generator noise or fuel bills',
            paragraphs: [
              'Most Nigerian homeowners and shop owners looking into solar have heard two conflicting stories: systems that cost millions, or cheap inverter setups that die halfway through the night. Dremcell’s pitch is honest sizing by one in-house engineering team across Lagos, Ogun, Oyo and Abuja.',
              'The hero says it plainly, “Steady power for your home and business”, and offers three next steps: book a free site survey, chat on WhatsApp, or calculate your own load first.',
            ],
            image: '/img/dremcell/home-hero.jpg',
            imageAlt: 'Dremcell home page hero: “Steady power for your home and business.” over rooftop solar panels',
          },
          {
            label: 'The decision',
            heading: 'Let them size it before anyone visits the house',
            paragraphs: [
              'The hero could have led with “book a survey” alone. Buyers here have already heard two stories: systems that cost millions, and cheap inverters that die in the night. I put the calculator next to the survey ask, and again on its own page, so they can see a runtime before they let someone in. The WhatsApp form comes after, with the area, the property type and a visit window.',
            ],
          },
          {
            label: 'The case for solar',
            heading: 'Comparing real monthly fuel spend, not vague promises',
            paragraphs: [
              'Under the hero, a strip lists the hardware and the 12-month workmanship warranty. Then three cards make the case for solar in Nigerian terms instead of eco slogans.',
              'One card compares monthly energy spend for a 3-bedroom home in Lagos: ₦180,000 on a petrol generator, ₦120,000 on grid plus generator, and ₦0 on fuel with solar.',
            ],
            image: '/img/dremcell/home-why-solar.jpg',
            imageAlt: 'Hardware warranty strip and “Why go solar” bento with monthly fuel spend comparison',
          },
          {
            label: 'Services',
            heading: 'Four clear services from first panel to maintenance',
            paragraphs: [
              'Home solar, solar for shops and offices, inverter and battery systems, and maintenance and repairs sit in a numbered list next to photos of the team on site, so a visitor sees quickly whether their property or their existing setup fits.',
            ],
            image: '/img/dremcell/home-services.jpg',
            imageAlt: 'Two-column Services section listing Home Solar, Shops & Offices, Inverters and Maintenance',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'From self-serve load sizing to a booked site survey',
        sections: [
          {
            label: 'Load calculator',
            heading: 'Size your system or sanity-check an existing quote',
            paragraphs: [
              'The calculator page turns electrical sizing into something anyone can do. Visitors start from a preset (small flat, 3-bedroom home, shop or office) or add appliances from seven categories. The maths accounts for how often fridges and air conditioners actually run, and for the sun hours in each state.',
              'A panel beside the list updates as they go: inverter size, battery capacity, number of panels and how long the power lasts at night. “Size for me” builds a system; “Check a quote” tests one a buyer has already been offered. Results can be shared as a link, saved as a PDF or sent on WhatsApp.',
            ],
            image: '/img/dremcell/calculator.jpg',
            imageAlt: 'Interactive Dremcell solar load calculator showing appliance steppers and live 1.5 kVA setup recommendation',
          },
          {
            label: 'Recent work',
            heading: 'Real installations across Lagos, Ogun and Abuja',
            paragraphs: [
              'The About page lists recent jobs with system sizes and places: a 5kVA home system in Lekki, a lithium upgrade in Ikeja GRA, estate backup in Gwarinpa and rewiring in Abeokuta. It shows the team handles repairs and upgrades, not only new installs.',
            ],
            image: '/img/dremcell/about-installations.jpg',
            imageAlt: 'Recent installations grid showing systems in Lekki, Ikeja GRA, Gwarinpa and Abeokuta',
          },
          {
            label: 'Client proof',
            heading: 'Specific outcomes from homeowners and business owners',
            paragraphs: [
              'Three client stories speak to the buyers most worried about downtime: a Lekki homeowner who has not bought petrol in four months, an Ikeja pharmacy keeping medicine fridges cold overnight, and an Abuja homeowner who valued knowing the load before paying.',
            ],
            image: '/img/dremcell/home-testimonials.jpg',
            imageAlt: 'Dark-forest client testimonials section featuring homeowners and an Ikeja pharmacy owner',
          },
          {
            label: 'Booking flow',
            heading: 'A one-minute survey request built around WhatsApp',
            paragraphs: [
              'Solar buyers in Nigeria close on WhatsApp and phone calls, not email. The survey form asks for name, phone, area, property type and a visit window, shows what happens next, and sends the request straight to WhatsApp.',
            ],
            image: '/img/dremcell/contact-survey.jpg',
            imageAlt: 'Free site survey booking form paired with a three-step “What happens next” guide',
          },
        ],
      },
    ],
  },
  {
    slug: 'moderates-textile',
    company: 'Moderate’s Textile',
    role: 'Product design + build',
    sector: 'E-commerce · Fabrics & clothing',
    years: '2025',
    status: 'Live',
    outcome: 'Put 68 products online with clear prices and one-tap WhatsApp ordering prefilled with item and price.',
    title: 'An online fabric store where every product ends in a WhatsApp order',
    seoDescription: 'Moderate’s Textile case study: online fabric store with a 68-product filterable catalogue and one-tap WhatsApp ordering.',
    summary: 'Moderate’s Textile sells fabrics, traditional and casual wear from its shop in Kantin Kwari Market, Kano, and delivers across Nigeria and Ghana. I designed and built its online store: a catalogue of 68 products with categories, search and sorting, product pages with photo galleries, and an “Order Now” button that opens WhatsApp with the product and price already typed.',
    stats: [
      { value: '68', label: 'Products in a searchable, filterable catalogue' },
      { value: '1 tap', label: 'From any product to a WhatsApp order with the price filled in' },
    ],
    base: '#0a2618',
    glow: '#16a34a',
    accent: '#15803d',
    image: '/img/moderates-textile/home-hero.jpg',
    device: 'desktop',
    href: 'https://www.moderatestextile.com',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Moderate’s Textile, Kano' },
      { label: 'Built with', value: 'React, Vite, Tailwind CSS, Firebase' },
      { label: 'Scope', value: 'Store front, product catalogue, product pages, WhatsApp ordering' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Taking a market stall’s best sellers online',
        sections: [
          {
            label: 'The business',
            heading: 'A busy shop that already sells on WhatsApp',
            paragraphs: [
              'Moderate’s Textile sells fabrics by the yard (cotton, wool, lycra, shadda) and ready-to-wear traditional and casual clothing from Kantin Kwari Market in Kano, one of the biggest textile markets in West Africa. Most of its customers already ordered by sending photos and prices back and forth on WhatsApp.',
              'The website had to show the whole range with clear prices, so customers anywhere in Nigeria could choose a fabric before they message, and the shop would stop answering “how much is this one?” all day.',
            ],
            image: '/img/moderates-textile/home-hero.jpg',
            imageAlt: 'Moderate’s Textile home page hero with stripe fabric outfits and 5K+ customers, 36 states and 100+ products',
          },
          {
            label: 'The decision',
            heading: 'Keep WhatsApp as the checkout',
            paragraphs: [
              'A cart and card payment would have looked more like a “real” online store. But this shop’s customers trust a conversation: they want to confirm the colour, ask about bulk prices and arrange delivery with a person. So I kept WhatsApp as the checkout and made the website do the slow part. Every “Order Now” button opens WhatsApp with a message like “Hi, I’m interested in Diamond Dust for ₦6,500 per yard”, so the shop knows the product and price from the first message.',
            ],
          },
          {
            label: 'Best sellers',
            heading: 'Prices on the cards, not behind a click',
            paragraphs: [
              'The home page goes straight from the hero to the best sellers. Each card shows the category, a swipeable photo set with a count of extra colours, the material, the quality grade and the price per yard, so a shopper can compare without opening anything.',
            ],
            image: '/img/moderates-textile/home-best-sellers.jpg',
            imageAlt: 'Best sellers grid with fabric cards showing category, material, quality, price per yard and an Order Now button',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'From browsing the range to a WhatsApp order',
        sections: [
          {
            label: 'Catalogue',
            heading: 'Find the right fabric in a few taps',
            paragraphs: [
              'The products page holds the full range: 68 products across Traditional, Premium, Fabrics, Casual and Accessories. Shoppers can pick a category, search by name and sort by newest, name or price, and switch between a grid and a list.',
            ],
            image: '/img/moderates-textile/products-catalog.jpg',
            imageAlt: 'Our Collection catalogue page with category chips, search, sorting and product grid',
          },
          {
            label: 'Filtering',
            heading: 'Filters that show what they are doing',
            paragraphs: [
              'Chosen filters appear as removable chips with a “Clear all filters” link, and the count updates as you go (“Showing 12 of 15 Products”), so nobody wonders why a fabric they saw earlier has disappeared.',
            ],
            image: '/img/moderates-textile/products-filter.jpg',
            imageAlt: 'Catalogue filtered to Premium and sorted by price, with an active filter chip',
          },
          {
            label: 'Product page',
            heading: 'Every colour, then one clear button',
            paragraphs: [
              'Each product has its own page with a photo gallery of every colour, stock status, texture and quality details, and share buttons for WhatsApp or a copied link, because fabric is often chosen together with family or a tailor. The page ends in one large “Order via WhatsApp” button.',
            ],
            image: '/img/moderates-textile/product-detail.jpg',
            imageAlt: 'Florida fabric product page with photo gallery, price per yard, share buttons and Order via WhatsApp',
          },
          {
            label: 'Trust',
            heading: 'Reasons to order from a shop you have not visited',
            paragraphs: [
              'Below the products, four promises (quality, delivery across Nigeria, WhatsApp support and prices) and reviews from customers in Lagos, Abuja, Kano and Kaduna answer the worry of buying fabric you cannot touch first.',
            ],
            image: '/img/moderates-textile/home-testimonies.jpg',
            imageAlt: 'Customer testimonies from Lagos, Abuja, Kano and Kaduna',
          },
          {
            label: 'Wholesale',
            heading: 'A separate door for bulk buyers',
            paragraphs: [
              'Tailors and resellers buy in bulk, so the contact section speaks to them directly: WhatsApp and phone lines, the shop address in Kantin Kwari Market, business hours, delivery to all 36 states, the FCT and Ghana, and wholesale terms such as an account manager and flexible payment.',
            ],
            image: '/img/moderates-textile/contact-business.jpg',
            imageAlt: 'Contact Our Business Team section with WhatsApp, phone, shop address and business hours',
          },
        ],
      },
    ],
  },
  {
    slug: 'zuwa',
    company: 'Zuwa',
    role: 'Product design + build',
    sector: 'Fintech · Bills & escrow',
    years: '2026',
    status: 'Pre-launch · Preview',
    isPreview: true,
    outcome: 'Built a pre-launch fintech site with live-coded bill, wallet and escrow safety previews for early access.',
    title: 'A launch site that makes a money app feel safe before it ships',
    seoDescription: 'Zuwa case study: launch website for a Nigerian fintech app covering instant bill payments, personal wallets and escrow-protected shopping.',
    summary: 'Zuwa is a Nigerian money app: pay for airtime, data, TV and electricity in seconds, get a personal account number, track spending, and buy and sell with escrow protection. I designed and built its launch website, which has to win early sign-ups for an app that isn’t out yet, so it shows the product working and explains the safety rules plainly.',
    stats: [
      { value: '4', label: 'Bill types shown working: power, data, TV and subscriptions' },
      { value: '3', label: 'Layers of protection explained: verified tiers, 2-factor, escrow' },
    ],
    base: '#0d2b20',
    glow: '#1f8a5b',
    accent: '#0B5E42',
    image: '/img/zuwa/home-hero.jpg',
    device: 'desktop',
    href: 'https://zuwauy.vercel.app',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Client', value: 'Zuwa' },
      { label: 'Audience', value: 'Everyday users in Nigeria' },
      { label: 'Scope', value: 'Launch website, early-access sign-up' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'One app for bills, money and safe shopping',
        sections: [
          {
            label: 'The product',
            heading: 'Pay bills. Shop safely.',
            paragraphs: [
              'Zuwa puts three everyday jobs in one app: paying bills, holding money in your own account, and buying from other people without the risk of being scammed. The hero says that in four words and backs it with three promises: bank-grade security, verified accounts and escrow protection.',
              'The app is not out yet, so the site’s job is early access. Every section ends in the same ask, and a light pop-up invites people to join the community.',
            ],
            image: '/img/zuwa/home-hero.jpg',
            imageAlt: 'Zuwa home page hero: “Pay bills. Shop safely.” with the app on a phone',
          },
          {
            label: 'Bills',
            heading: 'Show the result, not the feature list',
            paragraphs: [
              '“Data, airtime and power. Done before your kettle boils.” Instead of icons, each card shows what the person actually gets: a prepaid meter token ready to copy, a data plan with a 0% fee, a TV renewal receipt and an auto-subscription that renews on the 1st of the month.',
            ],
            image: '/img/zuwa/home-bills.jpg',
            imageAlt: 'Bill-payment cards with a meter token and data top-up',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'Making a money app easy to trust',
        sections: [
          {
            label: 'Wallet',
            heading: 'Your own account number, your spending in sight',
            paragraphs: [
              'The wallet section explains four features in four cards: a personal account number you can fund from any Nigerian bank app, ₦25 fixed withdrawals, an automatic spending tracker, and budget alerts at 50%, 80% and 100% of a monthly limit.',
            ],
            image: '/img/zuwa/home-wallet.jpg',
            imageAlt: 'Wallet section with four feature cards',
          },
          {
            label: 'Security',
            heading: 'The safety rules, said plainly',
            paragraphs: [
              '“Built to keep your money safe.” Three panels with progress bars cover the rules people worry about: tiered accounts verified against BVN and NIN (₦50,000 to ₦25,000,000 a day), a separate login and transaction PIN plus Face ID, and marketplace escrow that only pays the seller after the buyer confirms delivery.',
            ],
            image: '/img/zuwa/home-security.jpg',
            imageAlt: 'Security section with tier limits, 2-factor and escrow panels',
          },
          {
            label: 'Sign-up',
            heading: 'One clear ask at the end',
            paragraphs: [
              'The closing banner shows the app’s home screen (wallet balance, quick bill buttons and a flash-sale strip) next to “Zuwaa, your partner in everyday money.” and a single “Join for early access” button, with a note that iOS and Android are coming soon.',
            ],
            image: '/img/zuwa/home-cta.jpg',
            imageAlt: 'Closing early-access banner with the app’s home screen',
          },
        ],
      },
    ],
  },
  {
    slug: 'pango',
    company: 'Pango',
    role: 'Product design + build',
    sector: 'AI · E-commerce operations',
    years: '2026',
    status: 'Live',
    outcome: 'Translated a 7-module AI e-commerce operating system into concrete workflow previews and a 15-minute demo flow.',
    title: 'Making an AI operating system for e-commerce operations feel concrete on one page',
    seoDescription: 'Pango case study: Agentic OS website for e-commerce operations, covering AI delivery rules, returns, tracking, support and 100+ carriers.',
    summary: 'Pango is a Y Combinator-backed Agentic OS for e-commerce operations, giving brands AI agents to run checkout delivery rules, returns, shipment tracking, customer service, warehouse pick-and-pack and carrier booking across 100+ carriers. I designed and built its landing page so operations teams can see each agent working in real workflows before booking a 15-minute demo.',
    stats: [
      { value: '7', label: 'Operational AI modules connected inside one Agentic OS' },
      { value: '100+', label: 'Carriers & shop, ERP, WMS and MCP tools integrated' },
    ],
    base: '#0f1115',
    glow: '#3b82f6',
    accent: '#18181b',
    image: '/img/pango/home-hero.jpg',
    device: 'desktop',
    href: 'https://pango.ai',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Company', value: 'Pango (YC-backed)' },
      { label: 'Sector', value: 'AI · E-commerce Operations' },
      { label: 'Scope', value: 'Landing page, interactive agent showcase, integrations & demo flow' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Showing autonomous operations instead of abstract AI promises',
        sections: [
          {
            label: 'The product',
            heading: 'Superintelligence for e-commerce operations',
            paragraphs: [
              'Fast-growing retail brands spend half their week stitching together checkout shipping rules, carrier portals, return labels, warehouse cut-offs and “where is my order?” tickets. Pango replaces that patchwork with AI agents that work directly inside a brand’s existing shop, ERP and warehouse tools.',
              'The hero pairs the Y Combinator badge and a crisp headline (“Superintelligence for e-commerce”) with a single “Book a demo” call to action, then drops straight into two live interface cards: a Delivery Agent compiling eight natural-language rules into a UK delivery flow, and an automated Returns exchange card.',
            ],
            image: '/img/pango/home-hero.jpg',
            imageAlt: 'Pango home page hero: “Superintelligence for e-commerce” with Delivery Agent and Returns cards',
          },
          {
            label: 'The bento grid',
            heading: 'Every agent shown doing real operational work',
            paragraphs: [
              'Rather than listing generic bullet points, the bento grid shows each module mid-task: Tracking setting up a 24-hour late-parcel SMS alert with a VIP code, Customer service drafting a USPS claim for a missing parcel, and Warehouse and packing auto-fixing a failed DHL address label before carrier cut-off.',
              'Two full-width strips underneath introduce Transport (“Book every carrier with AI”) and Repairs (“Automate repairs with AI”), followed by a clean logo strip of retail teams already using the platform, including Eytys, Ortopedbutiken, Understatement, Happy Golfer, Coat and Switch Nails.',
            ],
            image: '/img/pango/home-bento-brands.jpg',
            imageAlt: 'Pango interactive agent bento grid for Tracking, Customer service, Warehouse, Transport and Repairs above brand logos',
          },
          {
            label: 'Agentic OS',
            heading: 'Seven modules in one circular system',
            paragraphs: [
              'After the individual cards, a hub-and-spoke diagram zooms out to show how the seven modules connect around one core (“Agentic OS for e-commerce”): Delivery management, Shipment tracking, Transport management, Pick and pack, AI customer service, Repairs and Returns.',
              'Each node uses a distinctive dot-matrix icon so visitors can scan the entire operational loop in a single glance and see where their biggest bottleneck sits.',
            ],
            image: '/img/pango/home-agentic-os.jpg',
            imageAlt: 'Circular Agentic OS for e-commerce hub diagram connecting seven operational modules',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'Proving compatibility, customer outcomes and low-friction onboarding',
        sections: [
          {
            label: 'Your stack',
            heading: 'Plugs into the tools your team already runs',
            paragraphs: [
              'Operations leads worry that adopting a new platform means ripping out their ERP or switching carriers. “Built to fit your stack” answers that objection visually by weaving 100+ carriers (DHL, FedEx, UPS, DPD, PostNord, Royal Mail, USPS) and shop, ERP, WMS, REST API and MCP tools (Shopify, WooCommerce, Magento, BigCommerce, SAP, Oracle) into Pango’s ribbon mark.',
              'Compliance badges (ISO 27001 and SOC 2 Type II in progress, plus GDPR compliance) and a warehouse card (“Your team keeps its tools. Pango works inside them.”) sit right underneath.',
            ],
            image: '/img/pango/home-integrations.jpg',
            imageAlt: 'Built to fit your stack section showing 100+ carriers, ERP/WMS/MCP tools and compliance badges',
          },
          {
            label: 'Customer proof',
            heading: 'Measured outcomes from real retail operators',
            paragraphs: [
              'The testimonial carousel pairs editorial quotes with hard operational metrics from named operators: Eytys (“88% of returns handled automatically”), Switch Nails (“30% fewer support tickets”) and Understatement (“92% of returns automated”).',
            ],
            image: '/img/pango/home-testimonials.jpg',
            imageAlt: 'Customer testimonial carousel featuring Eytys COO quote and 88% returns automation metric',
          },
          {
            label: 'Our vision',
            heading: 'A founder note on why the back-end of retail needs fixing',
            paragraphs: [
              'An editorial letter from Co-founder & CEO Steve Rahimi slows the pace before the final call to action, explaining why brands should spend their energy on products and customer experience while Pango handles the logistics underneath.',
            ],
            image: '/img/pango/home-vision.jpg',
            imageAlt: 'Our vision editorial founder letter from Pango Co-founder & CEO Steve Rahimi',
          },
          {
            label: 'Demo & FAQ',
            heading: 'A 15-minute demo booking paired with honest answers',
            paragraphs: [
              'The page closes with a two-column demo section: a brand photography collage on the left and a five-field form on the right (“Book a 15-minute demo with a specialist”), followed directly by a seven-question FAQ covering onboarding time, carrier support, human fallback and pricing.',
            ],
            image: '/img/pango/home-demo-faq.jpg',
            imageAlt: 'Book a 15-minute demo form next to a brand collage, followed by the Questions, answered FAQ accordion',
          },
        ],
      },
    ],
  },
  {
    slug: 'bannerbear',
    company: 'Bannerbear',
    role: 'Product design + build',
    sector: 'API · Media automation',
    years: '2026',
    status: 'Live',
    outcome: 'Made an image, video and PDF automation API scannable for both developers and marketers in one scroll.',
    title: 'Showing developers and marketers how automated media rendering works in one scroll',
    seoDescription: 'Bannerbear case study: API & automation platform for generating branded images, videos and PDFs via REST API, Zapier and MCP agents.',
    summary: 'Bannerbear is an API and automation platform for generating template-based social media videos, e-commerce banners, images and PDFs at scale — whether through a REST API, 50+ no-code integrations or AI agents via MCP. I designed and built its landing page so both engineers and marketing teams immediately see how one template turns raw data into finished media.',
    stats: [
      { value: '50+', label: 'Direct app integrations, Zapier & MCP support for AI agents' },
      { value: '30', label: 'Free API credits to test templates with no credit card' },
    ],
    base: '#161b26',
    glow: '#16a34a',
    accent: '#16a34a',
    image: '/img/bannerbear/home-hero.jpg',
    device: 'desktop',
    href: 'https://www.bannerbear.com',
    meta: [
      { label: 'Role', value: 'Product design + build' },
      { label: 'Company', value: 'Bannerbear' },
      { label: 'Sector', value: 'API · Media Automation' },
      { label: 'Scope', value: 'Landing page, workflow visuals, developer API & industry solutions' },
    ],
    parts: [
      {
        label: 'Overview',
        heading: 'Visualising an API product before anyone reads the docs',
        sections: [
          {
            label: 'The product',
            heading: 'Automate and scale your marketing',
            paragraphs: [
              'Bannerbear serves two very different buyers on the same page: developers who want a clean REST endpoint and marketers who want to turn a spreadsheet or article into branded visuals without opening a design tool. The hero bridges both audiences immediately — Product Hunt laurels and a clear “Get Started for Free” offer on the left, paired with a five-step video pipeline diagram on the right.',
              'Instead of abstract promises, the pipeline diagram shows a landscape video being resized, subtitled, animated, scored and framed into a vertical social clip.',
            ],
            image: '/img/bannerbear/home-hero.jpg',
            imageAlt: 'Bannerbear home page hero: “Automate & Scale Your Marketing” with video workflow pipeline',
          },
          {
            label: 'Core APIs',
            heading: 'Images, PDFs and video explained side by side',
            paragraphs: [
              'Right below the hero, two equal cards split the platform’s two main rendering engines: “Generate Images & PDFs” (showing a strip of e-commerce sale banner variations) and “Generate On-Brand Video” (showing vertical video frames with animated title cards and burned-in subtitles).',
              'Each card ends in a direct route into the docs — Image API on the left, Workflow API on the right — so visitors can jump straight to the capability they need.',
            ],
            image: '/img/bannerbear/home-generation-apis.jpg',
            imageAlt: 'Two-column core API cards for Generate Images & PDFs and Generate On-Brand Video',
          },
          {
            label: 'Templates & data',
            heading: 'One template, infinite variations from your existing tools',
            paragraphs: [
              'A second two-column row answers the next two questions: “What do the templates look like?” and “Where does the data come from?”. On the left, three real-estate listing cards demonstrate template consistency across prices and photos; on the right, a 5×3 grid showcases direct connections to Airtable, Notion, Shopify, HubSpot, Stripe, Webflow, Zapier and more.',
            ],
            image: '/img/bannerbear/home-templates-integrations.jpg',
            imageAlt: 'Template Based Automation real estate previews next to the 50+ app integrations grid',
          },
        ],
      },
      {
        label: 'Key sections',
        heading: 'From AI agents and REST payloads to industry verticals',
        sections: [
          {
            label: 'AI & Zapier',
            heading: 'Built for AI agents and no-code workflows',
            paragraphs: [
              'A dedicated split section speaks directly to teams automating repetitive creative work with AI assistants and Zapier, showing a three-step workflow (Resize Video, Add Intro Animation, Add Subtitles) transforming raw footage into a captioned vertical clip.',
            ],
            image: '/img/bannerbear/home-ai-automation.jpg',
            imageAlt: 'Works With AI & Automation Tools You Already Use section with 3-step video workflow',
          },
          {
            label: 'For developers',
            heading: 'Input photo, POST request, finished banner',
            paragraphs: [
              'Developers evaluate an API by looking at the payload. “REST API & Libraries for Developers” pairs a clean `fetch` call to `api.bannerbear.com/v5/batches` with dotted arrows linking a source portrait directly to a rendered “FLASH SALE” e-commerce banner, making the input-to-output contract unmistakable.',
            ],
            image: '/img/bannerbear/home-rest-api.jpg',
            imageAlt: 'REST API & Libraries for Developers section with POST /v5/batches code snippet and output banner',
          },
          {
            label: 'Solutions',
            heading: 'Four industry verticals with clear use cases',
            paragraphs: [
              'A 2×2 bordered grid translates the same rendering engine into four specific buyer stories: multi-region ads for E-commerce, personalised property cards for Real Estate, article-to-video automation for Publishing, and animated intros and subtitles for Podcasts.',
            ],
            image: '/img/bannerbear/home-solutions.jpg',
            imageAlt: '2x2 industry solutions grid for E-commerce, Real Estate, Publishing and Podcasts',
          },
          {
            label: 'Free trial',
            heading: 'Closing with a zero-friction 30-credit trial',
            paragraphs: [
              'The closing banner mirrors the hero’s promise without making visitors scroll back up: “Start a Free Trial” with 30 API credits, no credit card required, and transparent starting pricing from $49/month.',
            ],
            image: '/img/bannerbear/home-trial-cta.jpg',
            imageAlt: 'Bottom Start a Free Trial banner with 30 free API credits and workflow diagram',
          },
        ],
      },
    ],
  },
]

// Lead with the two core projects (also in the hero), then the tools and launch sites.
const projectOrder = ['darafort', 'moderates-textile', 'pango', 'bannerbear', 'dremcell', 'zuwa', 'darafort-climate', 'nemvol']
export const projects = [...projectSource].sort((a, b) => {
  const rank = (slug) => {
    const i = projectOrder.indexOf(slug)
    return i === -1 ? projectOrder.length : i
  }
  return rank(a.slug) - rank(b.slug)
})

// Websites & web apps. status: 'live', 'preview', or 'wip'
export const websites = [
  { name: 'Darafort', kind: 'Cold-chain logistics network across all 36 Nigerian states with live freight rates.', status: 'live', href: 'https://darafort.com', base: '#0056b8', image: '/img/darafort/home-hero.jpg' },
  { name: 'Moderate’s Textile', kind: 'Online fabric & clothing store with a 68-product catalogue and one-tap WhatsApp ordering.', status: 'live', href: 'https://www.moderatestextile.com', base: '#0a2618', image: '/img/moderates-textile/home-hero.jpg' },
  { name: 'Pango', kind: 'YC-backed Agentic OS for e-commerce operations across delivery, returns, tracking and 100+ carriers.', status: 'live', href: 'https://pango.ai', base: '#0f1115', image: '/img/pango/home-hero.jpg' },
  { name: 'Bannerbear', kind: 'API & automation platform for generating branded images, videos and PDFs via REST API, Zapier and MCP.', status: 'live', href: 'https://www.bannerbear.com', base: '#161b26', image: '/img/bannerbear/home-hero.jpg' },
  { name: 'Dremcell', kind: 'Solar installation company & interactive appliance load calculator across 4 Nigerian states.', status: 'preview', href: 'https://dremcell.vercel.app', base: '#0f3a2c', image: '/img/dremcell/home-hero.jpg' },
  { name: 'Zuwa', kind: 'Nigerian fintech app for instant bill payments, personal wallets and escrow shopping.', status: 'preview', href: 'https://zuwauy.vercel.app', base: '#0d2b20', image: '/img/zuwa/home-hero.jpg' },
  { name: 'Darafort Climate', kind: 'Solar refrigeration & electric cold-chain infrastructure powered by DaraOS.', status: 'live', href: 'https://climate.darafort.com', base: '#08142b', image: '/img/darafort-climate/home-hero.jpg' },
  { name: 'Nemvol', kind: 'Product studio building web products & founder platforms with 8–12 week delivery.', status: 'live', href: 'https://www.nemvol.com', base: '#000000', image: '/img/nemvol/home-hero.jpg' },
  // { name: 'Brdgr', kind: 'B2B partnership & affiliate ledger platform for vetting, contracting and payouts.', status: 'wip', href: 'https://www.getbrdgr.com', base: '#0b1224', image: '/img/brdgr/home-hero.jpg' },
  { name: 'blynQe', kind: 'Values-based dating app built around guided onboarding, paced introductions and safe first meet-ups.', status: 'live', href: 'https://blynqe.online', base: '#2a1f2b', image: '/img/blynqe/home-hero.jpg' },
  { name: 'BillAfrique', kind: 'Nigerian utility & bill-payment hub for electricity tokens, broadband, airtime and instant meter lookup.', status: 'live', href: 'https://billafrique.com', base: '#0f3d2e', image: '/img/billafrique/home-hero.jpg' },
]
