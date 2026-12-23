// Content grounded in publicly published KME Communications material (kmecom.com, Nov-Dec 2026)
// and the company's Instagram profile. Nothing here is invented: where a fact is not published,
// it is left out rather than guessed. See /docs/research.md for sources.

export const contact = {
  email: 'projects@kmecom.com',
  phones: [
    { label: 'Egypt', value: '+20 111 390 0087', href: '+201113900087' },
    { label: 'Saudi Arabia', value: '+966 56 495 2818', href: '+966564952818' },
    { label: 'UAE', value: '+971 54 490 0946', href: '+971544900946' }
  ],
  instagram: 'https://www.instagram.com/kme_communications/',
  linkedin: 'https://www.linkedin.com/company/kmecommunications'
}

export const nav = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Work', to: '/work' },
  { label: 'Group', to: '/group' },
  { label: 'Industries', to: '/industries' },
  { label: 'Insights', to: '/insights' }
]

export const offices = [
  { city: 'Cairo', country: 'Egypt', note: 'Group headquarters · founded 2009', tz: 'GMT+2', lat: 30.0444, lon: 31.2357 },
  { city: 'Riyadh', country: 'Saudi Arabia', note: 'Dropad Advertising', tz: 'GMT+3', lat: 24.7136, lon: 46.6753 },
  { city: 'Dubai', country: 'United Arab Emirates', note: 'KME Exhibition Organizing & Conference', tz: 'GMT+4', lat: 25.2048, lon: 55.2708 },
  { city: 'Istanbul', country: 'Türkiye', note: 'Office market', tz: 'GMT+3', lat: 41.0082, lon: 28.9784 },
  { city: 'London', country: 'United Kingdom', note: 'Office market', tz: 'GMT+0', lat: 51.5072, lon: -0.1276 }
]

export const group = [
  {
    idx: '01',
    name: 'Dynamics Consulting & Advertising',
    market: 'Egypt',
    text: 'The full-service media agency KME was founded from in Cairo in 2009. A client-centric approach, built for brands that change fast.'
  },
  {
    idx: '02',
    name: 'Dropad Advertising',
    market: 'Saudi Arabia',
    text: 'The group’s advertising arm in the Kingdom, working across a market where healthcare and consumer communication move at their own pace.'
  },
  {
    idx: '03',
    name: 'KME Exhibition Organizing & Conference LLC',
    market: 'United Arab Emirates',
    text: 'The exhibition and conference company: stand design, fabrication and on-site delivery for congresses, launches and exhibitions.'
  }
]

export const services = [
  {
    slug: 'brand-strategy',
    n: '01',
    title: 'Brand, Strategy & Communications Planning',
    short: 'Positioning, message architecture and launch planning built on what the market actually needs.',
    summary:
      'Positioning, message architecture, launch planning, disease awareness campaign strategy and omnichannel communication frameworks. The work that decides what everything else has to say.',
    bullets: [
      'Positioning and message architecture',
      'Launch planning and campaign strategy',
      'Disease awareness campaign frameworks',
      'Omnichannel communication planning'
    ]
  },
  {
    slug: 'medical-communications',
    n: '02',
    title: 'Medical Communications & Scientific Content',
    short: 'Medical writing and scientific storytelling that holds up in front of a scientific audience.',
    summary:
      'Medical writing, scientific storytelling, HCP engagement content, training decks, congress materials, data visualisation and regulatory-compliant copy.',
    bullets: [
      'Medical writing and scientific storytelling',
      'HCP engagement content and training decks',
      'Congress materials and data visualisation',
      'Regulatory-compliant copy'
    ]
  },
  {
    slug: 'creative-studio',
    n: '03',
    title: 'Creative Studio & Content Production',
    short: 'Key visuals, campaign systems, motion, 3D and the design systems that keep them consistent.',
    summary:
      'Key visuals, campaign systems, motion graphics, 3D, animation, copywriting, social content, branded assets and design systems built for multichannel deployment.',
    bullets: [
      'Key visuals and campaign systems',
      'Motion graphics, 3D and animation',
      'Copywriting and social content',
      'Design systems for multichannel deployment'
    ]
  },
  {
    slug: 'digital-experiences',
    n: '04',
    title: 'Digital Experiences & Omnichannel Pharma Marketing',
    short: 'HCP portals, product microsites and interactive congress experiences.',
    summary:
      'Omnichannel pharma marketing platforms, HCP portals, product microsites and interactive congress experiences, designed to be used in the field, not just presented.',
    bullets: [
      'Omnichannel pharma marketing platforms',
      'HCP portals and product microsites',
      'Interactive congress experiences',
      'Field-ready digital toolkits'
    ]
  },
  {
    slug: 'events-exhibitions',
    n: '05',
    title: 'Events, Exhibitions & Live Experiences',
    short: 'Congresses, launches, roadshows, advisory boards and exhibitions, hybrid when they need to be.',
    summary:
      'Medical congresses, launches, roadshows, internal events, advisory boards, exhibitions and hybrid programmes — designed and then actually delivered on site.',
    bullets: [
      'Medical congresses and launches',
      'Roadshows and internal events',
      'Advisory boards and exhibitions',
      'Hybrid programme delivery'
    ]
  },
  {
    slug: 'production',
    n: '06',
    title: 'Production & Technical Delivery',
    short: 'Fabrication, vendor management and technical coordination with buildability decided early.',
    summary:
      'A production-first mindset covering fabrication, vendor management, technical coordination, patient support programme materials and installation.',
    bullets: [
      'Fabrication and installation',
      'Vendor and technical coordination',
      'Patient support programme materials',
      'Buildability and risk review'
    ]
  }
]

export const projects = [
  {
    slug: 'abbott-freestyle-ksa',
    title: 'FreeStyle',
    client: 'Abbott',
    category: 'Events',
    market: 'Saudi Arabia',
    art: 'a',
    overview:
      'A FreeStyle event delivered in Saudi Arabia: environment, staging and on-site coordination for a healthcare audience.',
    role: 'Concept, spatial design, production and on-site delivery.',
    note: 'Published by KME as selected work.'
  },
  {
    slug: 'abbott-freestyle-uae',
    title: 'FreeStyle — 5 Years',
    client: 'Abbott',
    category: 'Events',
    market: 'United Arab Emirates',
    art: 'b',
    overview:
      'The five-year FreeStyle anniversary event in the UAE, built around a milestone moment for the brand and the people who use it.',
    role: 'Event design, production and delivery.',
    note: 'Published by KME as selected work.'
  },
  {
    slug: 'abbvie-derm-forum',
    title: 'Derm Forum',
    client: 'AbbVie',
    category: 'Exhibitions',
    market: 'MENA',
    art: 'c',
    overview:
      'A registration booth and congress presence for the AbbVie dermatology forum, designed to move a high volume of delegates through without friction.',
    role: 'Stand design, fabrication and registration flow.',
    note: 'Published by KME as selected work.'
  },
  {
    slug: 'abbvie-event',
    title: 'Congress Stage',
    client: 'AbbVie',
    category: 'Events',
    market: 'MENA',
    art: 'd',
    overview:
      'An AbbVie event stage with a full LED environment: a room built so the content reads from the back row.',
    role: 'Stage design, LED environment and technical production.',
    note: 'Published by KME as selected work.'
  },
  {
    slug: 'janssen-cycle-meeting',
    title: 'Cycle Meeting',
    client: 'Janssen',
    category: 'Events',
    market: 'MENA',
    art: 'e',
    overview:
      'A cycle meeting for Janssen, with a registration area and environment built for a dense internal programme.',
    role: 'Environment design and on-site production.',
    note: 'Published by KME as selected work.'
  },
  {
    slug: 'novo-nordisk-dol-summit',
    title: 'Africa Digital Opinion Leader Summit',
    client: 'Novo Nordisk',
    category: 'Digital',
    market: 'Africa',
    art: 'f',
    overview:
      'The entrance environment for Novo Nordisk’s Africa Digital Opinion Leader Summit: a digital-first audience met by a physical brand moment.',
    role: 'Entrance design, fabrication and event delivery.',
    note: 'Published by KME as selected work.'
  }
]

export const clients = ['AbbVie', 'Abbott', 'Janssen', 'Pfizer', 'GSK', 'Sanofi', 'Gilead', 'Medtronic', 'Elekta', 'Duravit', 'RCREEE']

export const industries = [
  { name: 'Pharmaceuticals', text: 'Brand and launch communication, HCP engagement and congress programmes for pharma brands across MENA and Europe.' },
  { name: 'Medtech & devices', text: 'Product storytelling, demonstration environments and event delivery where the device has to be understood, not just seen.' },
  { name: 'Healthcare & life sciences', text: 'Medical communications, scientific content and disease awareness work that has to survive regulatory review.' },
  { name: 'Corporate communications', text: 'Group storytelling, internal engagement and corporate moments where execution quality carries the message.' },
  { name: 'Education & public sector', text: 'Programmes and events built for institutions, with the documentation and coordination that public work requires.' },
  { name: 'Consumer & destination', text: 'Consumer activations and destination experiences where the audience chooses to be there.' }
]

export const insights = [
  {
    slug: 'healthcare-first-communications',
    title: 'What “healthcare-first” changes about a creative brief',
    kicker: 'Practice',
    text: 'When the audience is a clinician, a regulator and a patient at once, the creative idea is only the beginning. This piece looks at how medical and regulatory understanding changes the shape of a campaign before anything is designed.'
  },
  {
    slug: 'production-realism',
    title: 'Production realism: deciding what is buildable before the pitch',
    kicker: 'Delivery',
    text: 'Most event concepts fail on site, not on the deck. A short argument for bringing fabrication, timing and site realities into the concept stage.'
  },
  {
    slug: 'one-accountable-partner',
    title: 'The cost of the handoff',
    kicker: 'Group',
    text: 'Strategy, content, production and live delivery usually sit with four suppliers. What changes when one team holds all four, and what it costs when they do not.'
  }
]

export const stats = [
  { value: '2009', label: 'Founded in Cairo' },
  { value: '5', label: 'Office markets' },
  { value: '6', label: 'Core services' },
  { value: '3', label: 'Group brands' }
]
