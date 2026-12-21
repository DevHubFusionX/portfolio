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
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devhubfusionx' },
    { label: 'X', href: 'https://x.com/DevHubFusionX' },
    { label: 'WhatsApp', href: 'https://wa.me/2348030531624' },
    { label: 'TikTok', href: 'https://tiktok.com/@DevHubFusionX' },
  ],

  hero: {
    // Big claim, one entry per line
    claim: ['I design products', 'people can’t afford', 'to get wrong.'],
    // Proof links under the claim (each opens a case study)
    proof: [
      { label: 'Darafort, freight rate on the page', project: 'darafort' },
      { label: 'Dremcell, solar load calculator', project: 'dremcell' },
      { label: 'Zuwa, bills and escrow', project: 'zuwa' },
      { label: 'Darafort Climate, clean cold-chain infra', project: 'darafort-climate' },
      { label: 'Nemvol, product studio', project: 'nemvol' },
    ],
    // Short intro (shown on phones under the claim)
    more: 'Designing and building since 2020. Now building at',
    moreLink: { label: 'Nemvol', project: 'nemvol' },
  },

  // "Work with me" page (/contact): project brief form + how I work + FAQ
  contact: {
    // Free key from https://web3forms.com (sent to your email). Empty = the form opens the
    // visitor's email app with the brief written out instead.
    web3formsKey: 'da11bfea-69b5-4365-9e39-8a338b943917',
    heading: 'Let’s build something people understand at first glance.',
    intro:
      'Tell me about your project and I’ll reply with questions, a plan and a clear quote. Websites, web apps and redesigns for startups and growing businesses, in Nigeria and worldwide.',
    projectTypes: ['Website', 'Landing page', 'Web app or platform', 'Redesign', 'Design only (UI/UX)', 'Something else'],
    budgets: [
      'Under ₦500k (about $350)',
      '₦500k – ₦1.5m ($350 – $1,000)',
      '₦1.5m – ₦5m ($1,000 – $3,500)',
      '₦5m+ ($3,500+)',
      'Not sure yet',
    ],
    timelines: ['As soon as possible', 'Within a month', '1 – 3 months', 'Flexible'],
    steps: [
      { title: 'Brief and call', text: 'You send the form, I read it and we have a short call about your goals, your users and what success looks like.' },
      { title: 'Plan and quote', text: 'You get a written plan: pages and features, timeline and a fixed price. No surprises later.' },
      { title: 'Design', text: 'I design the key screens first so you can see and react to the real thing early, then the rest of the site.' },
      { title: 'Build', text: 'I build it fast and responsive, with working previews you can open on your own phone as it comes together.' },
      { title: 'Launch and support', text: 'I handle the launch, domain and search basics, then stay on hand for fixes and improvements.' },
    ],
    durations: [
      { label: 'Landing page', value: '1 – 2 weeks' },
      { label: 'Business website', value: '2 – 4 weeks' },
      { label: 'Web app or platform', value: '6 – 12 weeks' },
      { label: 'Redesign', value: '2 – 6 weeks' },
    ],
    faqs: [
      {
        q: 'How much does a website cost?',
        a: 'It depends on the number of pages, the features (bookings, payments, dashboards, logins) and whether the content is ready. Pick a budget range in the form and I’ll reply with a fixed quote for your exact project.',
      },
      {
        q: 'How long will my project take?',
        a: 'A landing page usually takes 1–2 weeks, a business website 2–4 weeks and a web app 6–12 weeks. The plan you get before we start has the exact timeline.',
      },
      {
        q: 'Do I own the website and the code?',
        a: 'Yes. Once the project is paid for, the design, the code and the domain are yours.',
      },
      {
        q: 'Do you work with clients outside Nigeria?',
        a: 'Yes. I’m based in Lagos and work remotely with clients worldwide, over email, WhatsApp and video calls.',
      },
      {
        q: 'What do you need from me to start?',
        a: 'Your goals, your logo or brand if you have one, the text and photos you have, and examples of sites you like. If something is missing, I’ll help you put it together.',
      },
      {
        q: 'What technology do you use?',
        a: 'Mostly React and Next.js for the front end, Node.js and TypeScript for the back end, and Vercel for hosting, so the sites are fast and easy to maintain.',
      },
      {
        q: 'Do you help after launch?',
        a: 'Yes. I fix any issues after launch and can stay on for updates, new features and improvements.',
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
    'I design the screens and ship the code for businesses where a confusing step costs money: a freight quote, a solar system, a payment, or the decision to hire someone.',

  capabilities: [
    'UX and UI design', 'Information architecture', 'Prototyping',
    'Design systems', 'Web design', 'Design engineering (HTML, CSS, React)',
  ],
  techStack: [
    'React', 'Vite', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Figma', 'Vercel',
  ],
  deliveryProof: [
    { metric: 'Rate on the page', source: 'Darafort · Cold chain', detail: 'A destination and a truck size return a freight rate before anyone talks to sales.' },
    { metric: 'Size it first', source: 'Dremcell · Solar', detail: 'A buyer tests appliance load and night runtime before booking a site survey.' },
    { metric: 'Doubt, then brief', source: 'Nemvol · Product studio', detail: 'The page answers the objections founders usually save for a sales call, then asks for the brief.' },
  ],
  howIWork:
    'I design the key screens first, then build them. You get a working preview on your own phone before the rest of the site exists. Scope, timeline and price are written down before I start, and you own the design and the code when it’s paid for.',
  mentoringText:
    'I mentor early-career designers through portfolio reviews, mock interviews and career sessions, and run workshops for design students.',

  // Shown in the resume modal (Resume button in the menu)
  resume: {
    headline: 'Product Designer & Full-Stack Developer · Web apps, platforms and automation',
    linkedin: { label: 'linkedin.com/in/devhubfusionx', href: 'https://www.linkedin.com/in/devhubfusionx' },
    github: { label: 'github.com/DevHubFusionX', href: 'https://github.com/DevHubFusionX' },
    summary:
      'Product designer and full-stack developer based in Lagos, working with clients worldwide since 2020. I design the screens and ship the code for products where a confusing step costs money: freight quotes, solar sizing, payments and the decision to hire. React, Next.js, Node.js and TypeScript, from the first screen to launch.',
    experience: [
      {
        company: 'Nemvol', domain: 'nemvol.com', role: 'Web Designer & Developer', dates: 'Present',
        meta: 'Product studio building websites and mobile apps for founders, delivered in 8–12 weeks.',
        bullets: [
          'Build fast, responsive web applications and interactive UI components.',
          'Built the frontend of the Nemvol website: hero, scroll-focus story section, product showcase and enquiry flow.',
          'Implement and maintain the design system across builds.',
        ],
      },
      {
        company: 'Darafort', domain: 'darafort.com', role: 'Web Designer & Developer (client project)', dates: '2026',
        meta: 'Lagos · Cold-chain logistics network covering all 36 Nigerian states.',
        bullets: [
          'Designed and built the website, including a story-led home page and expandable use-case panels.',
          'Built the instant freight-rate calculator and the DaraOS platform pages.',
          'Built a lead-qualifying contact form, English/French switch and structured data for search.',
        ],
      },
      {
        company: 'Brdgr', domain: 'getbrdgr.com', role: 'Web Designer & Developer (client project)', dates: '2026',
        meta: 'B2B platform for running partner and affiliate programmes. Pre-launch.',
        bullets: [
          'Designed and built the website: sticky scroll product story, six-step stepper, bento “rules” grid and filterable FAQ.',
          'Built the demo request form, partner waitlist and light/dark theme.',
        ],
      },
      {
        company: 'Dremcell', domain: 'dremcell.vercel.app', role: 'Web Designer & Developer (client project)', dates: '2026',
        meta: 'Lagos · Solar, inverter and lithium battery installation company across Lagos, Ogun, Oyo and Abuja.',
        bullets: [
          'Designed and built the website: story-led home page, petrol-vs-solar monthly spend comparison, service pages and recent installations showcase.',
          'Built the interactive solar load & quote calculator across all 36 Nigerian states + FCT, with live runtime estimates, shareable links and PDF spec sheet export.',
          'Built the one-minute WhatsApp site-survey booking flow.',
        ],
      },
      {
        company: 'Zuwa', domain: 'zuwauy.vercel.app', role: 'Web Designer & Developer', dates: '2026',
        meta: 'Nigerian fintech app for bill payments, a personal wallet and escrow-protected shopping. Pre-launch.',
        bullets: [
          'Designed and built the launch website: product hero, bill-payment feature cards, wallet and security sections.',
          'Built interface previews in code (meter token, data top-up, auto-subscriptions) and the early-access sign-up flow.',
        ],
      },
      {
        company: 'Independent (DevHubFusionX)', role: 'Freelance Designer & Developer', dates: '2020 – Present',
        meta: 'Remote · Contract work with startups and small businesses, alongside full-time roles.',
        bullets: ['Websites and product work for restaurants, cleaning companies and stores.'],
      },
    ],
    skills: [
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
      { label: 'Experience', value: 'Since 2020 · design and front-end build' },
      { label: 'Focus', value: 'Screens and the code that ships them' },
      { label: 'Industries', value: 'Logistics, energy, fintech' },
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
        claim: 'Earn trust before you ask for anything.',
        text: 'Before asking homeowners or business owners to book a site survey on Dremcell, the interactive solar load calculator lets them size their own appliances, test blackout runtime and sanity-check quotes — so the enquiry step feels earned.',
        project: 'dremcell',
      },
      {
        claim: 'A design system is a way of working, not a Figma file.',
        text: 'Across Darafort’s cold-chain logistics site and Darafort Climate’s Technology and Infrastructure pages, shared tokens and components kept freight calculators, DaraOS previews and impact pages consistent as scope grew.',
        project: 'darafort',
      },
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
    ],
    timeline: [
      { company: 'Nemvol', role: 'Web Designer & Developer', dates: 'Present', place: 'Nigeria', text: 'Fast, responsive web apps, interactive UI components and design-system work, including the studio’s own website.', project: 'nemvol' },
      { company: 'Darafort', role: 'Web Designer & Developer (client)', dates: '2026', place: 'Lagos', text: 'Designed and built the website, freight-rate calculator and DaraOS platform pages.', project: 'darafort' },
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
    role: 'Web designer & developer',
    sector: 'Product studio',
    years: '2026',
    status: 'Live',
    title: 'A website that makes a new product studio feel like a safe bet',
    summary: 'Nemvol builds websites and mobile apps for founders, with a working product in 8–12 weeks and full code ownership. I built the frontend of its website: a cinematic hero, a scroll-led story of founder pain points, a showcase of real products and an enquiry flow that does half the briefing.',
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
      { label: 'Role', value: 'Web Designer & Developer' },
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
    role: 'Web designer & developer',
    sector: 'Cold-chain logistics',
    years: '2026',
    status: 'Live',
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
      { label: 'Role', value: 'Web Designer & Developer' },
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
    role: 'Web designer & developer',
    sector: 'Climate infrastructure',
    years: '2026',
    status: 'Live',
    title: 'Explaining solar cold-chain infrastructure so buyers and partners trust it fast',
    summary: 'Dara Climate Technologies pairs off-grid solar refrigeration, electric refrigerated transit and live IoT telemetry under DaraOS. I designed and built its two-part climate site — Technology and Infrastructure — turning a complex hardware-plus-software network into a clear story with live hub visuals and measurable climate impact.',
    stats: [
      { value: '99%', label: 'Optimal temperature reliability across climate hubs' },
      { value: '5+', label: 'Mission-critical industries served across Africa' },
    ],
    base: '#08142b',
    glow: '#0056b8',
    accent: '#0056B8',
    image: '/img/darafort-climate/home-hero.jpg',
    device: 'desktop',
    href: 'https://climate.darafort.com',
    meta: [
      { label: 'Role', value: 'Web Designer & Developer' },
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
              'The hero opens with an atmospheric sky backdrop, a floating glass navigation pill separating Technology and Infrastructure, and two direct actions: ship cargo immediately or explore the operating system.',
            ],
            image: '/img/darafort-climate/home-hero.jpg',
            imageAlt: 'Darafort Climate home page hero: “Building Africa’s Climate-Smart Cold Chain.”',
          },
          {
            label: 'Problem & shift',
            heading: 'Fragmented operations vs. unified intelligence',
            paragraphs: [
              'Before pitching features, the page diagrams the operational gap side by side: disconnected cooling, transport and monitoring on the left contrasted against one unified intelligence layer on the right.',
            ],
            image: '/img/darafort-climate/home-problem-solution.jpg',
            imageAlt: 'Side-by-side diagram contrasting Fragmented Operations with Unified Intelligence',
          },
          {
            label: 'Core pillars',
            heading: 'Move temperature-sensitive products smarter',
            paragraphs: [
              'A deep royal-blue showcase breaks the hardware and software stack into three scannable pillars — Solar Cooling, Real-Time Visibility and Zero-Emission Transit — each paired with emerald status indicators and clear outcomes.',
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
              'Six modular capability cards present the DaraOS orchestration layer at a glance: Booking & Dispatch, IoT Monitoring, Route Optimisation, Cold Storage Management, Data & Analytics and Fleet Integration.',
            ],
            image: '/img/darafort-climate/home-daraos.jpg',
            imageAlt: 'DaraOS six-card platform intelligence grid on royal blue',
          },
          {
            label: 'Industries',
            heading: 'Built for what can’t afford to fail',
            paragraphs: [
              'An editorial photography bento highlights the five sectors relying on unbroken cold chains — pharmaceuticals, food and agriculture, FMCG, hospitality and distributors — anchored by a four-column proof strip.',
            ],
            image: '/img/darafort-climate/home-industries.jpg',
            imageAlt: 'Target industries photography grid and four headline metrics',
          },
          {
            label: 'Climate hubs',
            heading: 'Live hub operations shown as interface',
            paragraphs: [
              'On the Infrastructure page, a high-contrast bento turns operational promises into tangible UI: live cold-room telemetry feeds (CAM-01 · Lagos Cold Hub at +3.8°C), a 99% optimal temperature reliability gauge, instant cold dispatch and real-time impact analytics.',
            ],
            image: '/img/darafort-climate/infrastructure-hub.jpg',
            imageAlt: 'Climate Hub Operations bento UI with telemetry feed and 99% optimal temperature gauge',
          },
          {
            label: 'Impact',
            heading: 'Turning commercial activity into climate impact',
            paragraphs: [
              'The closing metrics section translates every shipment into auditable environmental outcomes: 100% cargo integrity maintained, on-site solar energy consumed, electric kilometres driven, diesel displaced and temperature excursions prevented.',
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
    role: 'Web designer & developer',
    sector: 'Solar energy & clean tech',
    years: '2026',
    status: 'Live · Preview',
    isPreview: true,
    title: 'Turning solar sizing in Nigeria from guesswork into an honest interactive tool',
    seoDescription: 'Dremcell case study: solar installation website and interactive appliance load calculator designed and built for Nigerian homes and businesses.',
    summary: 'Dremcell designs and installs solar, inverter and battery systems across Lagos, Ogun, Oyo and Abuja. I designed and built its website and flagship solar load calculator — letting homeowners and businesses pick their appliances, check real battery runtime, export a PDF spec sheet and book a free site survey on WhatsApp.',
    stats: [
      { value: '300+', label: 'Installations highlighted across 4 Nigerian states' },
      { value: '36 + FCT', label: 'States modelled in the live solar load calculator' },
    ],
    base: '#0b241b',
    glow: '#2f8f5b',
    accent: '#2f8f5b',
    image: '/img/dremcell/home-hero.jpg',
    device: 'desktop',
    href: 'https://dremcell.vercel.app',
    meta: [
      { label: 'Role', value: 'Web Designer & Developer' },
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
              'The hero states that plainly — “Steady power for your home and business” — paired with a direct path to book a free site survey, chat on WhatsApp, or calculate your own load first, anchored by a 300+ installations proof card.',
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
              'Right below a hardware trust strip (Tier-1 Mono PERC panels, lithium and tubular batteries, pure sine-wave inverters and a 12-month workmanship warranty), a three-card bento frames solar around Nigerian power realities.',
              'Instead of abstract eco claims, a dark-forest spend card compares typical monthly energy costs for a 3-bedroom home in Lagos: ₦180,000 on a petrol generator versus ₦120,000 on grid-plus-generator versus ₦0 fuel on Dremcell solar.',
            ],
            image: '/img/dremcell/home-why-solar.jpg',
            imageAlt: 'Hardware warranty strip and “Why go solar” bento with monthly fuel spend comparison',
          },
          {
            label: 'Services',
            heading: 'Four clear services from first panel to maintenance',
            paragraphs: [
              'Home Solar Installation, Solar for Shops & Offices, Inverter & Battery Systems, and Maintenance & Repairs sit in a numbered editorial list beside real on-site technician photography, so buyers immediately see whether their property or existing setup fits.',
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
              'The flagship /calculator page turns complex electrical sizing into an interactive tool anyone can use. Visitors start from one-tap Nigerian property presets (Small flat, 3-bedroom home, Shop / office) or add appliances across seven categories, complete with compressor duty cycles and state-by-state sun hours across all 36 states and Abuja.',
              'A live sticky panel updates the recommended inverter kVA, running-load percentage, lithium or tubular battery capacity, 550W panel array and estimated night runtime — with dual modes (“Size for me” and “Check a quote”), shareable links, a downloadable PDF spec sheet and one-tap WhatsApp handoff.',
            ],
            image: '/img/dremcell/calculator.jpg',
            imageAlt: 'Interactive Dremcell solar load calculator showing appliance steppers and live 1.5 kVA setup recommendation',
          },
          {
            label: 'Recent work',
            heading: 'Real installations across Lagos, Ogun and Abuja',
            paragraphs: [
              'On the About page, recent builds are shown with exact system capacities and locations — a 5kVA home system in Lekki, a lithium upgrade in Ikeja GRA, an estate backup system in Gwarinpa and rewiring work in Abeokuta — proving the team handles both fresh installs and rescues.',
            ],
            image: '/img/dremcell/about-installations.jpg',
            imageAlt: 'Recent installations grid showing systems in Lekki, Ikeja GRA, Gwarinpa and Abeokuta',
          },
          {
            label: 'Client proof',
            heading: 'Specific outcomes from homeowners and business owners',
            paragraphs: [
              'Three client stories cover the buyers who worry most about downtime: a Lekki homeowner four months without buying petrol, an Ikeja pharmacy keeping vaccine and medicine fridges cold overnight, and an Abuja homeowner highlighting upfront load clarity and post-install check-ups.',
            ],
            image: '/img/dremcell/home-testimonials.jpg',
            imageAlt: 'Dark-forest client testimonials section featuring homeowners and an Ikeja pharmacy owner',
          },
          {
            label: 'Booking flow',
            heading: 'A one-minute survey request built around WhatsApp',
            paragraphs: [
              'Nigerian solar buyers close deals on WhatsApp and phone calls, not slow email threads. The /contact survey form captures name, phone, area or estate, property type and preferred visit window, outlines the three-step follow-up process on the right, and compiles the request directly into WhatsApp for same-day confirmation.',
            ],
            image: '/img/dremcell/contact-survey.jpg',
            imageAlt: 'Free site survey booking form paired with a three-step “What happens next” guide',
          },
        ],
      },
    ],
  },
  {
    slug: 'zuwa',
    company: 'Zuwa',
    role: 'Web designer & developer',
    sector: 'Fintech · Bills & escrow',
    years: '2026',
    status: 'Pre-launch · Preview',
    isPreview: true,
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
      { label: 'Role', value: 'Web Designer & Developer' },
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
]

// Lead with the tools (a quote, a calculator), then the launch sites.
const projectOrder = ['darafort', 'dremcell', 'zuwa', 'darafort-climate', 'nemvol']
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
  { name: 'Dremcell', kind: 'Solar installation company & interactive appliance load calculator across 4 Nigerian states.', status: 'preview', href: 'https://dremcell.vercel.app', base: '#0f3a2c', image: '/img/dremcell/home-hero.jpg' },
  { name: 'Zuwa', kind: 'Nigerian fintech app for instant bill payments, personal wallets and escrow shopping.', status: 'preview', href: 'https://zuwauy.vercel.app', base: '#0d2b20', image: '/img/zuwa/home-hero.jpg' },
  { name: 'Darafort Climate', kind: 'Solar refrigeration & electric cold-chain infrastructure powered by DaraOS.', status: 'live', href: 'https://climate.darafort.com', base: '#08142b', image: '/img/darafort-climate/home-hero.jpg' },
  { name: 'Nemvol', kind: 'Product studio building founder websites & mobile apps with 8–12 week delivery.', status: 'live', href: 'https://www.nemvol.com', base: '#000000', image: '/img/nemvol/home-hero.jpg' },
  // { name: 'Brdgr', kind: 'B2B partnership & affiliate ledger platform for vetting, contracting and payouts.', status: 'wip', href: 'https://www.getbrdgr.com', base: '#0b1224', image: '/img/brdgr/home-hero.jpg' },
  { name: 'blynQe', kind: 'Values-based dating app built around guided onboarding, paced introductions and safe first meet-ups.', status: 'live', href: 'https://blynqe.online', base: '#2a1f2b', image: '/img/blynqe/home-hero.jpg' },
  { name: 'BillAfrique', kind: 'Nigerian utility & bill-payment hub for electricity tokens, broadband, airtime and instant meter lookup.', status: 'live', href: 'https://billafrique.com', base: '#0f3d2e', image: '/img/billafrique/home-hero.jpg' },
]
