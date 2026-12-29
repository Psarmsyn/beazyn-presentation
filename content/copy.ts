/**
 * ON-SCREEN CONTENT (Layer A). Short by design: the presenter notes carry the explanation.
 *
 * Claim status, shown as small tags on screen where it matters:
 *  - "brief"    : stated in Keystone's Agency Pitch Brief (verified by the bank's own document)
 *  - "design"   : visible in the KeyMobile design screens supplied to us; release status to confirm
 *  - "proposed" : Beazyn recommendation
 *  - "confirm"  : needs Keystone confirmation before it is used in market
 */

export type Status = "brief" | "design" | "proposed" | "confirm";

export const PLATFORM = "The key to every moment that matters.";
export const LINE = "KeyMobile. Your life. Your moments. Your money.";
export const SIGNOFF = "One app. More ways to make life’s important moments happen.";
export const CTA = "Download or upgrade KeyMobile today";

export const IMG = {
  family: "/img/family-school.webp",
  boutique: "/img/business-boutique.webp",
  orders: "/img/business-orders.webp",
  couple: "/img/couple-planning.webp",
  traveller: "/img/traveller.webp",
  shopping: "/img/everyday-shopping.webp",
  future: "/img/future-planning.webp",
  father: "/img/father-support.webp",
  embrace: "/img/family-embrace.webp",
  studentLagos: "/img/student-lagos.webp",
  students: "/img/students-friends.webp",
  studentAbuja: "/img/student-abuja.webp",
  professional: "/img/professional.webp",
  marketSunset: "/img/lagos-market-sunset.webp",
  market: "/img/market-crowd.webp",
  traffic: "/img/lagos-traffic.webp",
  skyline: "/img/lagos-skyline.webp",
  aerial: "/img/lagos-aerial.webp",
  billboard: "/img/lagos-billboard.webp",
  hands: "/img/phone-hands.webp",
  expo: "/img/expo-hall.webp",
  expoCrowd: "/img/expo-crowd.webp",
  fabric: "/img/fabric-seller.webp",
} as const;

export const APP = {
  home: "/app/home.webp",
  splash: "/app/splash.webp",
  transfer: "/app/transfer.webp",
  airtime: "/app/airtime.webp",
  lifestyle: "/app/lifestyle.webp",
  flights: "/app/flights-search.webp",
  flightResults: "/app/flights-results.webp",
  hotel: "/app/hotel.webp",
} as const;

// ---------------------------------------------------------------- 01 Opening
export const OPENING = {
  moments: [
    { img: IMG.family, label: "The school run", pos: "30% 40%" },
    { img: IMG.boutique, label: "The first big order", pos: "50% 30%" },
    { img: IMG.traveller, label: "The trip of the year", pos: "60% 30%" },
    { img: IMG.studentLagos, label: "The final semester", pos: "50% 30%" },
  ],
};

// ---------------------------------------------------------------- 02 Opportunity
export const OPPORTUNITY = {
  lead: "The upgrade is the beginning. The goal: KeyMobile in everyday life.",
  pillars: [
    { n: "01", title: "Awareness", body: "Know what has changed.", icon: "eye", task: "Make the upgrade visible." },
    { n: "02", title: "Trust", body: "Feel confident it’s secure and reliable.", icon: "shield", task: "Explain approved security clearly." },
    { n: "03", title: "Adoption", body: "A reason to download and explore.", icon: "download", task: "Simplify first use." },
    { n: "04", title: "Habit", body: "A reason to come back.", icon: "repeat", task: "Lead to the next useful service." },
  ],
  launch: { label: "An app launch", focus: ["Availability"] },
  adoption: { label: "An adoption campaign", focus: ["Discovery", "Confidence", "First use", "Repeat use", "Deeper use"] },
};

// ---------------------------------------------------------------- 03 Insight
export const INSIGHT = {
  statement: "Less time worrying about money. More time enjoying the moments.",
  moments: [
    { key: "Family", img: IMG.family, pos: "30% 40%", items: "School fees. Household. Loved ones.", whisper: "“Mummy, have you paid my school fees?”" },
    { key: "Business", img: IMG.boutique, pos: "50% 25%", items: "Payments. Suppliers. Cash flow.", whisper: "The order came in before 9am." },
    { key: "Travel", img: IMG.traveller, pos: "55% 30%", items: "Flights. Hotels. Staying connected.", whisper: "Abuja on Friday. Home by Sunday." },
    { key: "Everyday life", img: IMG.shopping, pos: "55% 35%", items: "Shopping. Bills. Airtime and data.", whisper: "Groceries, light bill, data. Before lunch." },
    { key: "The future", img: IMG.future, pos: "50% 30%", items: "Planning ahead with confidence.", whisper: "Next year starts with a plan." },
  ],
};

// ---------------------------------------------------------------- 04 Audience
export const AUDIENCE = {
  people: [
    { n: "01", who: "Families", img: IMG.family, pos: "30% 40%", need: "School fees, household, family support.", thought: "Be there for the people who matter." },
    { n: "02", who: "Entrepreneurs", img: IMG.fabric, pos: "40% 30%", need: "Payments and cash flow.", thought: "Less admin. More business." },
    { n: "03", who: "Students", img: IMG.studentLagos, pos: "50% 20%", need: "Transfers, airtime, data.", thought: "Your life is moving. Your banking should too." },
    { n: "04", who: "Young professionals", img: IMG.professional, pos: "45% 25%", need: "Speed and lifestyle services.", thought: "Your money should keep up with your life." },
    { n: "05", who: "Travellers", img: IMG.traveller, pos: "60% 25%", need: "Flights, hotels, eSIMs.", thought: "Your next adventure has a key." },
  ],
  states: [
    { name: "The unaware", body: "Hasn’t found the new app.", job: "Discovery" },
    { name: "The hesitant", body: "Aware, but has concerns.", job: "Reassurance" },
    { name: "The newly activated", body: "Installed, not yet exploring.", job: "First use" },
    { name: "The active or dormant", body: "Needs a reason to return.", job: "Return & explore" },
  ],
  split: [
    { label: "Existing customers", body: "What’s new, and a reason to return." },
    { label: "New customers", body: "Fintech ease, bank strength." },
  ],
};

// ---------------------------------------------------------------- 05 Big idea
export const BIG_IDEA = {
  support: "Everyday banking and lifestyle services, in one app.",
  meanings: ["Access", "Convenience", "Possibility", "Protection", "Moving forward"],
  keyTo: [
    { line: "The key to supporting family.", img: IMG.father, pos: "50% 30%" },
    { line: "The key to growing a business.", img: IMG.orders, pos: "50% 30%" },
    { line: "The key to everyday convenience.", img: IMG.shopping, pos: "55% 35%" },
    { line: "The key to moving forward.", img: IMG.couple, pos: "50% 40%" },
  ],
  why: [
    "Built on the product name.",
    "Benefits, not features.",
    "Works for every audience.",
    "Works in every channel.",
  ],
};

// ---------------------------------------------------------------- 06 Campaign world
export const WORLD = {
  stages: [
    { n: "01", title: "The moment", body: "A human experience." },
    { n: "02", title: "The need", body: "The money behind it." },
    { n: "03", title: "The key", body: "The KeyMobile service." },
    { n: "04", title: "The resolution", body: "Life moves on." },
  ],
  territories: [
    { title: "Everyday money, made easier", body: "Transfers, bills, airtime, data.", screen: APP.transfer, img: IMG.shopping, status: "brief" as Status },
    { title: "More life in one app", body: "Flights, hotels, eSIMs, vouchers.", screen: APP.lifestyle, img: IMG.couple, status: "brief" as Status },
    { title: "Confidence in every transaction", body: "Enhanced authentication.", screen: APP.home, img: IMG.hands, status: "confirm" as Status, overlay: "auth" as const },
    { title: "More control over your money", body: "Cards, accounts, government payments.", screen: APP.airtime, img: IMG.future, status: "brief" as Status },
  ],
};

// ---------------------------------------------------------------- 07 Hero film
export const FILM = {
  title: "The moments that matter",
  format: "30″ TV · YouTube · paid social (15″ and 6″ cut-downs)",
  frames: [
    { t: [0, 5], scene: "Mother prepares her child for school.", vo: "Life is made up of moments that matter.", camera: "Handheld, eye-level. Soft morning light in the hallway mirror.", img: IMG.family, pos: "30% 40%" },
    { t: [5, 9], scene: "Entrepreneur receives an order.", vo: "The moments we work hard for.", camera: "Push-in on her face as the order notification lands.", img: IMG.orders, pos: "50% 30%" },
    { t: [9, 13], scene: "Young couple plans a holiday.", vo: "The memories we look forward to.", camera: "Over-the-shoulder to the screen, then to their smiles.", img: IMG.couple, pos: "50% 35%" },
    { t: [13, 17], scene: "Father supports a loved one.", vo: "The people we show up for.", camera: "Close two-shot; warm, unhurried.", img: IMG.father, pos: "55% 30%" },
    { t: [17, 23], scene: "Approved KeyMobile demonstrations: transfer, lifestyle, bills.", vo: "And the everyday things that keep life moving.", camera: "Clean screen inserts; match-cut on each tap.", app: [APP.transfer, APP.lifestyle, APP.flightResults] },
    { t: [23, 27], scene: "Customer completes an authenticated transaction.", vo: "With convenient banking and enhanced security, you can move with greater confidence.", camera: "Macro on thumb and screen; the key icon locks into place.", img: IMG.hands, pos: "50% 50%", auth: true },
    { t: [27, 30], scene: "KeyMobile end frame.", vo: "KeyMobile. The Key to Every Moment That Matters.", camera: "Key resolves into the logo. CTA and store badges.", end: true },
  ],
};

// ---------------------------------------------------------------- 08 Executions
export const EXECUTIONS = {
  social: [
    { name: "Business Moments", head: "Life doesn’t wait. Neither does business.", copy: "Every order and supplier payment matters. Handle them on KeyMobile.", cta: "Explore KeyMobile", format: "Reel · Facebook · LinkedIn", img: IMG.orders, pos: "50% 30%" },
    { name: "People Who Matter", head: "Being there matters.", copy: "Supporting family should feel simple.", cta: "Make every moment count", format: "Carousel · Facebook · WhatsApp", img: IMG.embrace, pos: "50% 35%" },
    { name: "More Than Banking", head: "Your next adventure starts here.", copy: "Flights, hotel bookings, eSIMs and more, inside KeyMobile.", cta: "Explore more with KeyMobile", format: "Instagram · TikTok · YouTube Shorts", img: IMG.traveller, pos: "55% 25%" },
  ],
  outdoor: [
    { name: "Brand awareness", head: "Your life has many moments. There’s one key.", sub: "KeyMobile. The Key to Every Moment That Matters.", cta: "Download KeyMobile", where: "Building wrap · Lagos Island" },
    { name: "Everyday banking", head: "School fees? Handled.", sub: "Take care of everyday payments with KeyMobile.", cta: "Get the app", where: "48-sheet roadside · commuter routes" },
    { name: "Lifestyle services", head: "Your next trip has a key.", sub: "Explore flights and hotel bookings on KeyMobile.", cta: "Explore KeyMobile", where: "Digital screen · airports & malls" },
  ],
  radio: [
    { name: "Life Happens", style: "Emotional storytelling", len: "45″", lines: ["SFX: Morning. A child getting ready.", "CHILD: Mummy, have you paid my school fees?", "MOTHER: Yes, my dear. You’re all set!", "VO: Life is full of moments that matter…"] },
    { name: "More Than Banking", style: "Fast-paced product demonstration", len: "45″", lines: ["SFX: Upbeat music.", "V1: Need to send money?  V2: KeyMobile!", "V1: Pay a bill?  V2: KeyMobile!", "V1: Planning your next trip?  V2: KeyMobile!"] },
  ],
  variants: ["New customers", "Returning customers", "Families", "Entrepreneurs", "Students", "Professionals", "Travellers"],
};

// ---------------------------------------------------------------- 09 Growth
export const GROWTH = {
  funnel: [
    { n: "01", stage: "Awareness", channels: "TV · radio · outdoor · YouTube · creators · social" },
    { n: "02", stage: "Consideration", channels: "Demos · landing pages · education" },
    { n: "03", stage: "Acquisition", channels: "Meta & Google app campaigns · deep links · QR codes" },
    { n: "04", stage: "Activation", channels: "Onboarding · first-use guidance · support" },
    { n: "05", stage: "Retention", channels: "CRM · email · SMS · WhatsApp · push" },
  ],
  channels: [
    { name: "Meta", role: "Reels, app campaigns" },
    { name: "Google", role: "App campaigns, search" },
    { name: "YouTube", role: "Hero film, short edits" },
    { name: "TikTok", role: "Creator-led discovery" },
    { name: "LinkedIn", role: "Business audiences" },
    { name: "Creators", role: "Lifestyle & finance voices" },
  ],
  direct: "Consent-based WhatsApp, SMS, push.",
  principle: "Optimise for active users, not cheap downloads.",
};

// ---------------------------------------------------------------- 10 Experiential
export const EXPERIENTIAL = {
  title: "The KeyMobile Discovery Experience",
  activations: [
    { n: "01", name: "KeyMobile Discovery Days", where: "Branches and high-footfall spots", img: IMG.marketSunset, pos: "50% 60%", kit: "kiosk", items: ["Product demonstrations", "Assisted installation and upgrades", "Customer education", "Security awareness", "Lifestyle service discovery"] },
    { n: "02", name: "Campus Ambassador Programme", where: "Student ambassadors on campus", img: IMG.students, pos: "50% 30%", kit: "booth", items: ["Campus booths", "Student engagement", "Product demonstrations", "Digital awareness", "Approved student competitions"] },
    { n: "03", name: "POS Agents & Branded Stores", where: "POS operators and retail outlets", img: IMG.boutique, pos: "50% 30%", kit: "pos", items: ["Branded awareness points", "Customer education", "QR-led product discovery", "Approved demonstrations"] },
    { n: "04", name: "Market & Commercial Districts", where: "Markets, malls, business hubs", img: IMG.market, pos: "50% 50%", kit: "tent", items: ["Branded teams", "Roadshows", "Demonstration stations", "Waiting-line engagement (with permission)"] },
    { n: "05", name: "Mobile Roadshows", where: "Branded units in communities", img: IMG.traffic, pos: "50% 55%", kit: "van", items: ["Branded mobile units", "High-footfall routes", "Assisted downloads", "Approved giveaways"] },
    { n: "06", name: "Fintech & Tech Event Sponsorships", where: "Fintech, tech and business events", img: IMG.expo, pos: "50% 50%", kit: "stand", items: ["Exhibition booths", "Interactive demonstrations", "Demonstration challenges", "Lead capture with consent"] },
  ],
  extras: ["Queue engagement (with permission)", "Approved giveaways", "Merchandise"],
  rule: "We never ask for passwords, PINs or OTPs. Approved demo journeys only.",
};

// ---------------------------------------------------------------- 11 Deployment
export const DEPLOYMENT = {
  split: [
    { pct: 60, label: "Physical", body: "Outdoor, branches, campus, roadshows, POS, events.", color: "var(--color-cyan)" },
    { pct: 30, label: "Digital", body: "Ads, app campaigns, content, creators.", color: "var(--color-blue)" },
    { pct: 10, label: "Direct engagement", body: "CRM, WhatsApp, SMS, support.", color: "var(--color-gold)" },
  ],
  cities: [
    { name: "Lagos", body: "Commercial, high-footfall areas." },
    { name: "Abuja", body: "Business districts, professionals." },
    { name: "Port Harcourt", body: "Commercial centres." },
  ],
  validate: ["Demographics", "Geography", "Media rates", "Approved budget"],
};

// ---------------------------------------------------------------- 12 Rollout
export const ROLLOUT = {
  phases: [
    { n: "1", name: "Preparation", weeks: [1, 2], items: ["Product validation", "Campaign production", "Media planning", "Tracking setup", "Creative approvals", "Staff and creator briefing"] },
    { n: "2", name: "Launch", weeks: [3, 4], items: ["Hero campaign film", "Digital advertising", "Outdoor", "Radio", "Influencer content", "Customer announcements"] },
    { n: "3", name: "Acquisition & adoption", weeks: [5, 8], items: ["Audience-specific campaigns", "App acquisition", "Physical activations", "Campus engagement", "Retargeting", "Onboarding support"] },
    { n: "4", name: "Retention & growth", weeks: [9, 12], items: ["The Key to More", "Lifestyle service discovery", "Customer reactivation", "CRM", "Repeat usage campaigns", "Performance review"] },
  ],
  gates: ["Approved build", "Login tested", "Journeys stable", "Support ready", "Analytics ready"],
  dependency: "Scale only once the app is live. February 2027 anticipated; Keystone to confirm.",
};

// ---------------------------------------------------------------- 13 Measurement
export const MEASUREMENT = {
  tiers: [
    { name: "Awareness", kpis: ["Reach", "Impressions", "Video views", "Brand awareness"] },
    { name: "Acquisition", kpis: ["Downloads", "Upgrades", "Cost per install"] },
    { name: "Activation", kpis: ["Registration", "Successful login", "First transaction"] },
    { name: "Engagement", kpis: ["DAU", "MAU", "Transactions per active user"] },
    { name: "Retention", kpis: ["Repeat transactions", "30-day retention", "Reactivated customers"] },
    { name: "Service adoption", kpis: ["Lifestyle services", "Additional banking services"] },
  ],
  experiential: ["Attendance", "Demos", "Assisted downloads", "Upgrades"],
  reporting: [
    { when: "Daily", what: "Media & app health" },
    { when: "Weekly", what: "Acquisition & activation" },
    { when: "Monthly", what: "MAU & retention" },
    { when: "End of campaign", what: "Full report" },
  ],
  readiness: ["Registration & login", "OTP delivery", "Transaction reliability", "Low-end devices", "Support & analytics"],
};

// ---------------------------------------------------------------- 14 Agency
export const AGENCY = {
  tagline: "Business design.",
  intro: "Creative, technology and marketing, built to help brands grow.",
  capabilities: [
    { name: "Strategy & branding", body: "Positioning, campaigns, direction." },
    { name: "Digital marketing", body: "Social, paid media, acquisition." },
    { name: "Creative production", body: "Design, video, content." },
    { name: "Experiential marketing", body: "Activations and outdoor." },
    { name: "Digital technology", body: "Websites, apps, platforms." },
    { name: "Print & merchandising", body: "Branding and merchandise." },
  ],
};

/** Genuine Beazyn work (from the Beazyn company portfolio). Results are left for the team to supply. */
export type Project = {
  id: string;
  client: string;
  category: "Banking & financial services" | "Team experience · fintech & product UX" | "Fintech & digital products" | "Experiential & activations" | "Digital marketing & social" | "Corporate branding & production";
  title: string;
  img: string;
  challenge: string;
  approach: string;
  delivered: string;
  result?: string; // only verified outcomes; undefined renders "To be supplied"
  partner?: string;
  credit?: string; // work by a KeyMobile team member before Beazyn, credited by name
  relevance?: string; // why it matters for KeyMobile
  source?: string;
  concept?: boolean; // unbuilt concept work: always labelled "Concept"
};

export const PROJECTS: Project[] = [
  { id: "providus", client: "ProvidusBank", category: "Banking & financial services", title: "Future Forward Banking", img: "/work/providus-pages.webp", challenge: "Rank highly in PCL’s Web Jurist, which scores websites on UI/UX, accessibility, technology and SEO.", approach: "We sold in the line Future Forward Banking and designed the website around the four Web Jurist standards, from the Providus Switch home page to the about, team and contact pages.", delivered: "Website design and the bank’s TV commercial, delivered with Formats Nigeria.", partner: "Formats Nigeria", relevance: "A bank brand line, a website and a TV commercial, delivered as one campaign." },
  { id: "qube", client: "Qube Microfinance Bank", category: "Banking & financial services", title: "Banking that starts with “do more with your money”", img: "/work/qube-app.webp", challenge: "A mobile banking app customers can start using without friction.", approach: "Onboarding, sign-in and account management designed for clarity.", delivered: "Mobile app UI/UX and development." },
  { id: "africred", client: "AfriCred (now GlobCred)", category: "Team experience · fintech & product UX", title: "Student loans and remittance, built from zero", img: "/work/africred.webp", challenge: "African students lacked access to student loans and affordable, secure remittance. AfriCred ran on Google Forms and Excel, with no product and no brand.", approach: "Research with students, parents, diaspora remitters and financial institutions. Three pillars: Access, Clarity, Trust. Guided onboarding inside the product, staged loan tracking, and fees and currency conversion shown at the point of payment.", delivered: "Brand identity, product strategy and the student and admin platforms, zero to MVP in 4.5 months.", result: "+35% onboarding completion. $6M+ in loans facilitated.", credit: "Richard Enuenweisu · Lead Designer, Product Strategist & Product Manager", relevance: "KeyMobile’s own challenge: getting people through onboarding and earning trust where money is involved.", source: "richard-enuenweis.vercel.app" },
  { id: "univacity-web", client: "Univacity Web", category: "Team experience · fintech & product UX", title: "A desktop platform built for the work mobile could not hold", img: "/work/univacity-web.webp", challenge: "The web platform was a static brochure: a 73% homepage bounce rate, scholarships, visas, flights and hostels on separate pages, and no real-time application status.", approach: "Research with 24 participants across 4 countries. Role-based landing pages, services surfaced in context of the journey, and trust patterns: verified badges, transparent pricing, live status and integrated support.", delivered: "90+ high-fidelity screens and a shared Figma-to-code design system; V1 launched in 7 months.", result: "+42% completed applications. Time per application cut from 25 to 7 minutes.", credit: "Richard Enuenweisu · UX Researcher & Lead Product Designer", relevance: "Lifestyle services surfaced in context, and trust signals that reduce anxiety at every step.", source: "richard-enuenweis.vercel.app" },
  { id: "univacity-app", client: "Univacity App", category: "Team experience · fintech & product UX", title: "The study-abroad journey in one mobile app", img: "/work/univacity-app.webp", challenge: "Complex application workflows for African students applying to study abroad.", approach: "Workflow redesign, backed by a design system and design operations at scale.", delivered: "Mobile app design: sign-in, admission search, and services such as flight seat selection inside the same app.", result: "+30% form completion. +25% delivery speed.", credit: "Richard Enuenweisu", relevance: "Everyday tasks and lifestyle services, like flights, living together in one app.", source: "richard-enuenweis.vercel.app" },
  { id: "i-invest", client: "i-invest (Parthian)", category: "Banking & financial services", title: "From dormant to invested", img: "/work/i-invest/listing.webp", challenge: "Bring dormant investors back to the i-invest app and get them investing again.", approach: "A dormant-customer reactivation campaign, the Dangote Refinery IPO campaign and the i-invest app relaunch, with one clear product per message.", delivered: "Campaign strategy and creative for reactivation, the IPO and the app relaunch.", result: "Approximately ₦1.5 billion in reported investment inflows from the dormant-customer reactivation campaign.", relevance: "The same job KeyMobile has: wake dormant users and give them a reason to transact." },
  { id: "purplepay", client: "Purplepay", category: "Fintech & digital products", title: "Two wallets, nine shortcuts, one thumb", img: "/work/purplepay-app.webp", challenge: "Dollar and naira wallets plus many services, without clutter.", approach: "Wallets up top; send, fund, convert, loans, bills, cards one tap away.", delivered: "Mobile app design." },
  { id: "hallelujah", client: "Hallelujah Challenge", category: "Fintech & digital products", title: "An altar of praise, in every pocket", img: "/work/hallelujah-app.webp", challenge: "Give a large online community a home on phone and web.", approach: "One obvious action, join live, with replays and giving close by.", delivered: "Mobile app and full website, designed and built by Beazyn." },
  { id: "kiosks", client: "ipNX · MTN", category: "Experiential & activations", title: "Street kiosks you can spot from the junction", img: "/work/kiosks.webp", challenge: "Branded street presence for media hub and SIM registration points.", approach: "Bold, colour-led kiosk branding readable from distance.", delivered: "Kiosk design and branding, delivered with Formats Nigeria.", partner: "Formats Nigeria" },
  { id: "mtn-centre", concept: true, client: "MTN (concept)", category: "Experiential & activations", title: "An experience centre, before a brick is laid", img: "/work/mtn-centre.webp", challenge: "Visualise a customer experience centre before build.", approach: "3D visualisation and retail interior design.", delivered: "3D concept visualisation." },
  { id: "events", client: "Events", category: "Experiential & activations", title: "Arenas built and branded overnight", img: "/work/event-arena.webp", challenge: "Stand up a branded outdoor arena on a tight schedule.", approach: "Arena build, drapery, seating, red carpet and branding.", delivered: "Event production and set-up." },
  { id: "this-is-lagos", client: "Lagos State Government", category: "Experiential & activations", title: "This Is Lagos, lit up over the road", img: "/work/this-is-lagos.webp", challenge: "A landmark campaign moment over a major road.", approach: "Illuminated gantry design.", delivered: "Gantry design, delivered with Formats Nigeria.", partner: "Formats Nigeria" },
  { id: "elax", client: "Elax Table Water", category: "Digital marketing & social", title: "Water is life, and a feed worth following", img: "/work/elax-social.webp", challenge: "Build a social presence for a table-water brand.", approach: "Campaign-led social content and web.", delivered: "Social campaign and website." },
  { id: "music", client: "Peace Ige · Gaius · Mayowa Aniyikaye", category: "Digital marketing & social", title: "Cover art, video and promotion for releases", img: "/work/music-campaign.webp", challenge: "Launch gospel releases with impact.", approach: "Art direction, video production and YouTube promotion.", delivered: "Release campaigns from cover to promotion." },
  { id: "rrs", client: "Lagos State Rapid Response Squad", category: "Corporate branding & production", title: "A fleet you can recognise from across the road", img: "/work/rrs-fleet.webp", challenge: "One identity across cars, armoured vehicles and boats.", approach: "Crest plus a livery system.", delivered: "Crest and fleet livery, delivered with Formats Nigeria.", partner: "Formats Nigeria" },
  { id: "mtn-foundation", client: "MTN Foundation", category: "Corporate branding & production", title: "Merchandise people keep using", img: "/work/mtn-foundation.webp", challenge: "Branded items that get used, not stored.", approach: "Useful products, brand applied with care.", delivered: "Merchandise design and production." },
];

/**
 * The KeyMobile account team. Credentials are taken only from each person's own published source
 * (noted in `source`).
 */
export type TeamMember = {
  name: string;
  title?: string;
  account: string; // role on the Keystone business
  highlight?: string; // one-line credential for the agency scene
  credential?: string; // fuller credential for appendix A11
  source?: string;
  photo?: string;
  initials: string;
  tbc?: boolean;
  /** Bio for the team scene, as supplied by the team member (Dec 2026). */
  bio?: string;
  /** Photo too soft to show large: large portraits show initials until a sharper photo arrives. */
  photoSoft?: boolean;
};

export const TEAM: TeamMember[] = [
  {
    name: "Samson Steve Pelemoh",
    bio: "Samson Pelemoh is a business design entrepreneur, creative strategist, and technology-driven business leader with extensive experience spanning brand strategy, digital transformation, web and mobile application development, UI/UX design, marketing communications, and corporate branding. As the Founder and CEO of Beazyn Agencies, he leads multidisciplinary teams in building innovative digital solutions, developing impactful brands, and helping businesses translate ideas into sustainable growth.",
    title: "Founder & CEO, Beazyn",
    account: "Role TBC",
    highlight: "ProvidusBank identity lead",
    credential: "Founder & CEO of Beazyn. Led the digital identity and creative assets for ProvidusBank’s website project.",
    source: "Beazyn portfolio",
    photo: "/team/samson-steve.webp",
    initials: "SP",
  },
  {
    name: "Ruth Chiekezie",
    bio: "Ruth Chiekezie is a Strategy and Operations Professional with experience spanning organisational development, strategic planning, project management, research, and data analysis across diverse sectors. She has led multidisciplinary projects and initiatives focused on strategy execution, organisational effectiveness, and stakeholder engagement, bringing a strong understanding of people, processes, and business operations to drive impactful outcomes.",
    title: "Head of Operations, Beazyn",
    account: "Role TBC",
    highlight: "Timelines, approvals, reporting",
    credential: "Heads operations at Beazyn and owns the account’s delivery rhythm: timelines, the approval tracker, the risk and issue log and weekly status reporting.",
    source: "Beazyn",
    photo: "/team/ruth-chiekezie.webp",
    initials: "RC",
  },
  {
    name: "Richard Enuenweisu",
    bio: "Richard Enuenweisu is a Senior Product Designer and digital creative professional with over 7 years of experience spanning UI/UX design, product strategy, brand identity, and digital innovation across FinTech, EdTech, AI, and SaaS, creating intuitive, user-centred digital experiences that drive business growth and solve real-world problems.",
    title: "AI Product Designer & UX Engineer",
    account: "Role TBC",
    highlight: "AfriCred · +35% onboarding",
    credential: "8+ years designing digital products. Product vision and UX strategy for AfriCred, an education-lending fintech across Africa and the UAE: +35% onboarding completion and $6M+ in loans facilitated.",
    source: "richard-enuenweis.vercel.app",
    photo: "/team/richard-enuenweisu.webp",
    initials: "RE",
  },
  {
    name: "Samson Adarighofua",
    bio: "Samson Adarighofua is a digital growth strategist, SEO specialist, and WordPress developer with over 10 years of experience spanning search engine optimisation, web development, e-commerce solutions, technical SEO, and digital strategy, helping businesses build stronger online visibility and achieve sustainable digital growth.",
    title: "Web Developer & SEO Expert, SJTECH Nigeria",
    account: "Role TBC",
    highlight: "AfriCred · +90% organic traffic",
    credential: "10+ years building websites, 5+ years in SEO. Led SEO for AfriCred (fintech): first-page rankings for competitive fintech terms and +90% organic traffic within five months. GA4 and Search Console reporting as standard.",
    source: "CV, December 2026",
    photo: "/team/adarighofua-samson.webp",
    initials: "AS",
    photoSoft: false,
  },
  {
    name: "Michael Oguntimehin",
    bio: "Michael Oguntimehin is a media and communications professional with over 15 years of experience spanning broadcast media, marketing, brand communications, and media data analysis.",
    title: "Media & Communications Professional (10Mikes)",
    account: "Role TBC",
    highlight: "GTBank · Fidelity Bank",
    credential: "10+ years across broadcast media, marketing, brand communications and media data analysis. Production and operations at leading radio stations; strategic marketing and brand activation campaigns for Spectranet, FedEx, Nigerian Breweries, GTBank and Fidelity Bank.",
    source: "Profile supplied by Michael",
    photo: "/team/michael-oguntimehin.webp",
    initials: "MO",
  },
  {
    name: "Pelumi Adeoro",
    bio: "Pelumi Adeoro is a product and growth strategist and the founder of Solid Fiction and Izzy Founder, an AI-powered product studio that helps ambitious businesses build, launch and scale digital products. With about a decade of experience across brand strategy, product and digital marketing, Pelumi has delivered projects across the UK, the USA and Africa.",
    title: "Beazyn",
    account: "Role TBC",
    source: "Photo supplied by Beazyn, Dec 2026",
    photo: "/team/pelumi.webp",
    initials: "PA",
  },
];

export const DELIVERY_ROLES: { role: string; owner?: string }[] = [
  { role: "Account leadership", owner: "Samson Steve Pelemoh" },
  { role: "Creative direction", owner: "Samson Steve Pelemoh" },
  { role: "Project management & reporting", owner: "Ruth Chiekezie" },
  { role: "App experience & onboarding UX", owner: "Richard Enuenweisu" },
  { role: "Search, landing pages & analytics", owner: "Samson Adarighofua" },
  { role: "Campaign strategy" },
  { role: "Media planning & radio", owner: "Michael Oguntimehin" },
  { role: "Art direction" },
  { role: "Brand activation & experiential", owner: "Michael Oguntimehin" },
];

export const OPERATING_RHYTHM = ["Weekly status meeting", "Approval tracker", "Risk & issue log", "Production QA", "Monthly performance review"];

// ---------------------------------------------------------------- 15 Questions
export const QUESTIONS = [
  { cat: "Transaction experience", qs: ["What is the expected transaction processing time?", "Have previously reported transfer delays been resolved?", "How are failed transactions and reversals handled?"] },
  { cat: "Onboarding", qs: ["Can new customers open accounts digitally?", "Can customers upgrade account tiers remotely?", "What is the process for changing transaction limits?"] },
  { cat: "Accessibility", qs: ["How does the app perform on lower-specification Android devices?", "Is there a USSD alternative? (The design shows a *7111# banner.)", "How reliable is OTP delivery?"] },
  { cat: "Additional services", qs: ["Are eSIMs available at launch?", "Are flight and hotel bookings available at launch?", "Are international airtime and e-vouchers included?", "What foreign currency services are available? (The design shows FX Conversion.)", "Which loan services are supported?"] },
];

// ---------------------------------------------------------------- 16 Key to More
export const KEY_TO_MORE = {
  weeks: [
    { w: "Week 1", name: "Everyday money", body: "Transfers, bills, airtime and data." },
    { w: "Week 2", name: "More to explore", body: "Flights, hotels, eSIM and vouchers." },
    { w: "Week 3", name: "Stay secure", body: "Security education." },
    { w: "Week 4", name: "Make it a habit", body: "Useful reminders." },
  ],
  crm: [
    { state: "Downloaded, not registered", action: "Onboarding guidance" },
    { state: "Registered, not transacted", action: "First-use education" },
    { state: "Regular bill payer", action: "Relevant service education" },
    { state: "Hasn’t explored lifestyle", action: "Product discovery" },
    { state: "Inactive", action: "Carefully timed reactivation" },
  ],
};

// ---------------------------------------------------------------- 17 Commercial
export const COMMERCIAL = {
  lines: ["Strategy and planning", "Creative development", "Film and content production", "Digital media", "Traditional media", "Influencer marketing", "Physical activations", "Customer engagement", "Technology and measurement", "Agency management", "Third-party expenses", "Taxes and contingency"],
  depends: ["Media budget", "Coverage", "Production scope", "Activation sites", "Duration", "Release timing"],
};

// ================================================================ FOLLOW-UP: OUTDOOR SAMPLES
// Text as written in the follow-up brief (BRIEF.md). Do not edit wording without the brief owner.

export type SamplePoint = { title: string; body: string[] };
export type Sample = {
  id: string; // scene id in content/deck.ts
  img: string;
  /** "tall" = portrait image, full height on the left. "wide" = landscape image. */
  shape: "tall" | "wide";
  alt: string;
  headline: string;
  points: SamplePoint[];
};

/** "Take the bank to the people" opener (Take-the-Bank-to-the-People.pdf, Dec 2026). */
export const TAKE_THE_BANK = {
  headline: "Take the bank\nto the *people.*",
  lead: "Nigerians shouldn’t have to find time for the bank. KeyMobile meets them where they already are.",
  img: "/samples/people-market.webp",
  places: [
    { where: "Markets", line: "E don enter.", img: "/samples/place-market.webp", alt: "A trader arranging fabric at her stall" },
    { where: "Campuses", line: "Charge your phone. Change your bank.", img: "/samples/place-campus.webp", alt: "A student checking her phone" },
    { where: "Motor parks and bus stops", line: "Get KeyMobile before your bus comes.", img: "/samples/place-motorpark.webp", alt: "Danfo buses and a street hawker at a bus stop" },
    { where: "Worship centres and estates", line: "Your bank came to you.", img: "/samples/place-family.webp", alt: "A family embracing" },
  ],
};

export const SYSTEM = {
  headline: "Every site starts with a moment",
  lead: "We name what people are living through in that exact place. KeyMobile is the answer, and the download comes next.",
  img: "/samples/billboard-close.webp",
  imgAlt: "Close-up of the School fees? Handled. billboard with the KeyMobile phone",
  head: ["Where", "The moment", "The key", "Main job"],
  rows: [
    ["Building wrap", "Your life has many moments.", "There’s one key.", "Fame"],
    ["Roadside billboard", "School fees?", "Handled.", "Relevance"],
    ["Campus charging phone", "Down to 1%?", "There’s a key for that.", "Download and first use"],
    ["Bus shelter", "The bus is late.", "The rent isn’t.", "Download"],
    ["Airport walkway", "Your next trip", "has a key.", "Travel services"],
    ["Kiosk at bus parks", "Got a minute?", "There’s a key for that.", "Accounts and support"],
    ["Big markets", "“I have sent it.”", "E don enter.", "Trust and sign‑up"],
    ["Danfo", "Rent day?", "Handled.", "Daily reminder"],
  ],
};

export const SAMPLES: Sample[] = [
  {
    id: "billboard",
    img: "/samples/building-wrap.webp",
    shape: "tall",
    alt: "KeyMobile building wrap with a family seen through a keyhole",
    headline: "A keyhole the size of a building",
    points: [
      { title: "The idea", body: ["The whole city looks through the keyhole and sees a family. The key opens onto life, so the brand never has to explain itself."] },
      { title: "Where", body: ["A landmark building wrap on Lagos Island, seen from the road for weeks."] },
      { title: "The ask", body: ["“Download KeyMobile”, large enough to read from a moving car. No QR code, because drivers should not scan."] },
    ],
  },
  {
    id: "special",
    img: "/samples/billboard-roadside.webp",
    shape: "wide",
    alt: "“School fees? Handled.” roadside billboard over a Lagos road, with a 3D KeyMobile phone rising above it",
    headline: "A billboard with the app standing on it",
    points: [
      { title: "The moment", body: ["A mother gets her daughter ready for school. “School fees? Handled.”"] },
      { title: "The special build", body: ["The phone is a real structure rising above the board, showing the KeyMobile home screen."] },
      { title: "Why build it", body: ["People photograph what they have not seen before, and those photos travel for free."] },
      { title: "Where", body: ["Commuter routes near bus parks and schools, timed to resumption."] },
    ],
  },
  {
    id: "campus",
    img: "/samples/campus-phone.webp",
    shape: "wide",
    alt: "A giant KeyMobile phone between two shaded charging counters on campus",
    headline: "The phone that charges your phone",
    points: [
      { title: "The moment", body: ["1% battery, and a full day of lectures ahead."] },
      { title: "What we build", body: ["A phone about 5 metres tall, two shaded charging counters, and solar panels on the roofs."] },
      { title: "Why it works", body: ["A student who is charging has time to spare. That is when we help with the download."] },
      { title: "Why it lasts", body: ["It is useful every day, so it can stay all semester."] },
    ],
  },
  {
    id: "campusflow",
    img: "/samples/campus-counter.webp",
    shape: "wide",
    alt: "A student at the KeyMobile charging counter",
    headline: "From a charge to an active customer",
    points: [
      { title: "1. Power up", body: ["Charging is free for everyone. The pads give power only and never touch your data."] },
      { title: "2. Scan", body: ["Free Wi-Fi for the download, so data cost is not a barrier."] },
      { title: "3. Register", body: ["Staff guide each student. They never ask for a password, PIN or OTP."] },
      { title: "4. Use it", body: ["Buy airtime or data before leaving. That first use is what we count."] },
    ],
  },
  {
    id: "shelter",
    img: "/samples/bus-shelter.webp",
    shape: "wide",
    alt: "Lit KeyMobile poster in a bus shelter at dusk",
    headline: "The bus shelter that uses the wait",
    points: [
      { title: "The moment", body: ["Nothing to do but wait, with a phone already in hand."] },
      { title: "The idea", body: ["“The bus is late. The rent isn’t.” A small joke every commuter will recognise."] },
      { title: "The download", body: ["A QR code at arm’s height. People are standing still, so scanning makes sense."] },
      { title: "At night", body: ["The poster is lit, so evening commuters see it too."] },
    ],
  },
  {
    id: "airport",
    img: "/samples/airport-walkway.webp",
    shape: "wide",
    alt: "Airport walkway wall reading Your next trip has a key",
    headline: "The walk to the gate",
    points: [
      { title: "The moment", body: ["Passengers are already thinking about the hotel, the ride and staying connected."] },
      { title: "The idea", body: ["One long wall, one line: “Your next trip has a key.”"] },
      { title: "What it sells", body: ["Flights, hotels and eSIMs, the services most people do not know are in KeyMobile."] },
      { title: "The download", body: ["QR codes at the gate seats, where people sit and wait."] },
    ],
  },
  {
    id: "market",
    img: "/samples/market-umbrellas.webp",
    shape: "tall",
    alt: "Keystone Bank umbrellas over roadside stalls at a busy Lagos bus park",
    headline: "Shade that carries the brand",
    points: [
      { title: "The moment", body: ["Traders and customers spend all day in the sun."] },
      { title: "The idea", body: ["We replace worn umbrellas with Keystone ones. Traders get shade, and the market turns blue."] },
      { title: "Security as help", body: ["Staff show traders how to check their own app before they release goods, because fake alerts cost them money."] },
      { title: "The download", body: ["A QR card on each stall, with staff on market days."] },
    ],
  },
  {
    id: "danfo",
    img: "/samples/danfo-sticker.webp",
    shape: "wide",
    alt: "Rent day? Handled. sticker on the back of a danfo in traffic",
    headline: "The back of the bus, where Lagos reads",
    points: [
      { title: "The moment", body: ["Traffic. Everyone behind the danfo is reading its stickers."] },
      { title: "The idea", body: ["Danfos are known for their slogans. We add ours, in the same spirit: “Rent day? Handled.”"] },
      { title: "Easy to refresh", body: ["New lines for payday, exams, Sallah and Christmas, at the cost of a sticker."] },
      { title: "Reach", body: ["The buses move through neighbourhoods where there are no billboards."] },
    ],
  },
  // "Take the bank to the people" add-on (Dec 2026): the weekend pop-up.
  {
    id: "gazebo",
    img: "/samples/gazebo.webp",
    shape: "wide",
    alt: "3D concept render of a KeyMobile gazebo on a shopping street: branded canopy, demo counter with a QR code, flags, an A-frame and a charging phone",
    headline: "One gazebo. Any street, any *Saturday.*",
    points: [
      { title: "Where", body: ["Worship centres and estates at the weekend, with the organisers’ permission."] },
      { title: "Branded canopy", body: ["3 × 3 m, printed on all four sides."] },
      { title: "Demo counter", body: ["Live app on phones, one large QR code."] },
      { title: "Charging phone", body: ["A smaller, movable version of the campus phone."] },
      { title: "Flags and A-frame", body: ["Pull people in from both directions."] },
    ],
  },
  // Kiosk and market add-on (ADD-ON.md, Dec 2026). "E don enter" appears only in market and trader scenes.
  {
    id: "kiosk",
    img: "/samples/kiosk-street.webp",
    shape: "wide",
    alt: "A KeyMobile Point kiosk on a busy Lagos street market, with a KeyMobile Point direction sign",
    headline: "A KeyMobile Point\nwhere the crowd already is",
    points: [
      { title: "The moment", body: ["A few minutes between buses. “Got a minute? There’s a key for that.”"] },
      { title: "Where", body: ["Bus parks and big markets first. Then campuses and malls."] },
      { title: "The job", body: ["A real person helps you open an account, get the app and fix a problem."] },
      { title: "Why now", body: ["CBN rules now tie each POS agent to one provider, at a fixed site no smaller than a kiosk."] },
    ],
  },
  {
    id: "kioskbuild",
    img: "/samples/kiosk-design.webp",
    shape: "wide",
    alt: "KeyMobile Point kiosk design: a keyhole serving window, a giant phone wall with a QR code and a charging counter",
    headline: "The keyhole becomes the counter",
    points: [
      { title: "Keyhole window", body: ["The campaign symbol is where you get served."] },
      { title: "Giant phone wall", body: ["One side is a KeyMobile phone with a QR code, so it sells even when the window is closed."] },
      { title: "Charging counter", body: ["Free power gives people a reason to stop."] },
      { title: "Solar roof", body: ["Supports the lights and charging points."] },
      { title: "Agent banking", body: ["Cash in and cash out can be added if the Bank approves."] },
    ],
  },
  {
    id: "edonenter",
    img: "/samples/market-billboard.webp",
    shape: "wide",
    alt: "“E don enter.” billboard over a crowded open market, a trader with fabric and a ₦45,000 Money received alert",
    headline: "In the market, the key sounds\nlike this: “E don enter”",
    points: [
      { title: "The moment", body: ["The buyer says “I have sent it.” The trader waits before letting the goods go."] },
      { title: "The line", body: ["“E don enter” is what traders say when the money lands. We say it with them."] },
      { title: "How it fits", body: ["It is the market voice of The Key to Every Moment That Matters."] },
      { title: "Who it is for", body: ["Traders, wholesalers, shop owners and transporters."] },
    ],
  },
];

/**
 * Scene 12, past work. To add a project: add it to PROJECTS above, then add its id here.
 * `featured` shows as large tiles (pages of 4); `more` shows as a small row (pages of 5).
 * `why` is optional: the line under the client name.
 */
export const DELIVERY = {
  headline: "We have built for the *street* before",
  featured: [
    { id: "this-is-lagos", why: "Illuminated gantry over a major road" },
    { id: "kiosks", why: "Branded street kiosks, close to the campus counters" },
    { id: "events", why: "Arena build and branding on a tight schedule" },
    { id: "rrs", why: "Vehicle branding, close to the danfo idea" },
  ] as { id: string; why?: string }[],
  more: {
    label: "Banking and digital",
    items: [{ id: "providus" }, { id: "i-invest" }, { id: "qube" }, { id: "purplepay" }] as { id: string; why?: string }[],
  },
};

/** Scene 13, the team. Order: delivery and activation first. */
export const TEAM_SCENE = {
  headline: "The people who will *deliver* it",
  order: ["Samson Steve Pelemoh", "Ruth Chiekezie", "Michael Oguntimehin", "Richard Enuenweisu", "Samson Adarighofua", "Pelumi Adeoro"],
};

export const SITE_TRACKING = {
  headline: "Every site gets its own download link",
  lead: "So the Bank can see which places bring customers, and move money towards them.",
  head: ["Step", "What we count", "Where the number comes from"],
  rows: [
    ["Acted on it", "Scans per site; app-name searches near billboards", "QR and search data"],
    ["Downloaded", "Installs and upgrades per site", "App stores and tracked links"],
    ["Registered", "New profiles completed", "Bank’s app data"],
    ["First use", "First transfer, bill, airtime or eSIM", "Bank’s app data"],
    ["Came back", "Still active 30 days later", "Bank’s app data"],
  ],
  targets: "We will set targets with the Bank once we have the current monthly download and active-user figures.",
  footnote: "Billboards carry no QR code, so we compare installs in nearby areas before and after they go up.",
};

export const SITE_ROLLOUT = {
  headline: "Go live after the elections",
  lead: "Outdoor sites and airtime will be crowded with political messages until the last vote on 6 February. We use January to prepare, which fits the February launch we discussed.",
  phases: [
    { when: "January", body: "Final artwork, photography, site checks and approvals. Tracked links go live." },
    { when: "From 8 February", body: "First campus phone, the lead billboard, and the first market with one kiosk." },
    { when: "March", body: "Read the results. Add campuses, kiosks, danfos, bus shelters and the airport." },
  ],
  approvalsTitle: "Approvals we plan for",
  approvals: [
    "The Bank notifies the CBN before each advert runs",
    "ARCON vets the advertising",
    "Campus, airport, market, transport and signage authorities approve each site",
    "No raffles, prize draws or spin-to-win: the CBN has barred banks from using them",
  ],
  sources: "Sources: INEC revised timetable, Channels TV, 26 Feb 2026; CBN advertising circular, TheCable, Nov 2025",
};

export const NEXT_STEP = {
  headline: "Start with one campus, one billboard and one market",
  lead: "Three sites are enough to show the idea working in public, and to learn what a new active customer costs before the Bank commits further.",
  needsTitle: "What we need from the Bank to begin",
  needs: [
    "A choice of first campus and first market",
    "Master logo files and approved app screens",
    "Current download and monthly active-user figures",
    "One contact each from marketing, compliance and the app team",
  ],
  footnote: "Images are concept visuals. Sites, structures and app screens are subject to approval. Final work will use commissioned photography.",
};

// ---------------------------------------------------------------- Case studies (follow-up 13–14)

export const CASE_PROVIDUS = {
  kicker: "Past work · ProvidusBank",
  headline: "Future Forward\n*Banking.*",
  video: "/work/providus-tvc.mp4",
  poster: "/work/providus-tvc.webp",
  videoAlt: "ProvidusBank TV commercial, ending on Future Forward Banking",
  site: "/work/providus-pages.webp",
  siteAlt: "ProvidusBank website pages, including the Providus Switch home page",
  points: [
    { title: "The brief", body: "Rank highly in PCL’s Web Jurist, which scores websites on four standards: UI/UX, accessibility, technology and SEO." },
    { title: "The idea", body: "Future Forward Banking. The line we sold in, now the end line of the bank’s TV commercial." },
    { title: "What we made", body: "A website designed around all four standards, and the TV commercial that carries the line." },
  ],
  standards: ["UI/UX", "Accessibility", "Technology", "SEO"],
  siteCaption: "providusbank.com",
  credit: "with Formats Nigeria",
};

export const CASE_IINVEST = {
  kicker: "Past work · i-invest, powered by Parthian",
  headline: "From dormant\nto *invested.*",
  stat: "₦1.5bn",
  statCaption: "in reported investment inflows from our dormant-customer reactivation campaign",
  initiatives: [
    { title: "Dangote Refinery IPO", body: "Listing day, how to find DANGREF and trade it, and reassurance for subscribers awaiting their shares." },
    { title: "i-invest app relaunch", body: "One clear product per message, from stocks at ₦100 to treasury bills." },
  ],
  forKeyMobile: "The same job. Wake dormant users and give them a reason to transact.",
  // Prize-draw creatives are left out on purpose (CBN circular on chance-based promotions).
  images: [
    { src: "/work/i-invest/listing.webp", alt: "Dangote Refinery lists on NGX today, listing price ₦525 per share" },
    { src: "/work/i-invest/app-active.webp", alt: "Outlook may be down, but your i-invest app is active for your investments" },
    { src: "/work/i-invest/stocks.webp", alt: "Equities and stocks on i-invest, from ₦100" },
    { src: "/work/i-invest/dangref.webp", alt: "Search DANGREF and trade on i-invest today" },
    { src: "/work/i-invest/subscribed.webp", alt: "Subscribed previously on i-invest? Your allotted shares are safe" },
    { src: "/work/i-invest/tbills.webp", alt: "Treasury bills on i-invest, from ₦10,000" },
  ],
};

// ---------------------------------------------------------------- Follow-up 15: search and paid social (team credential)
// Source: "samson-2-projects-keystone.pptx" (Beazyn, Dec 2026). SEO figures marked there as verified;
// the paid-social revenue as reported. Shown on screen as Beazyn portfolio, at the user's direction (Dec 2026);
// the work was led by Adarighofua Samson at Mediology Nigeria before he joined, so the notes say so if asked.
// Only start and end points are known, so the charts show those two points and nothing in between.
export type SearchCase = {
  client: string;
  aka?: string;
  sector: string;
  years: string;
  role: string;
  stat: string;
  statCaption: string;
  months: number;
  end: number; // organic traffic at the last month, indexed to month 1 = 100
  strategy: string[];
};

export const CASE_SEARCH = {
  kicker: "Past work · Search and paid social",
  headline: "When they *search*, they find us",
  lead: "A billboard makes people curious. Then they search. Results from our search lead:",
  credit: "Adarighofua Samson · Lead SEO · at Mediology Nigeria",
  chartNote: "Organic traffic, indexed (month 1 = 100)",
  cases: [
    {
      client: "Africred",
      aka: "now Globcred",
      sector: "Fintech",
      years: "2023–2025",
      role: "Lead SEO",
      stat: "+90%",
      statCaption: "organic traffic in 5 months",
      months: 5,
      end: 190,
      strategy: ["Technical audit and fixes", "Keyword and content strategy", "On-page optimisation", "Internal links and authority"],
    },
    {
      client: "ProU Education",
      sector: "Education",
      years: "2023–2024",
      role: "Lead SEO",
      stat: "+120%",
      statCaption: "organic traffic in 6 months",
      months: 6,
      end: 220,
      strategy: ["Technical and content SEO", "Search-intent pages", "Content planning", "Tracking and reporting"],
    },
  ] satisfies SearchCase[],
  paid: {
    label: "Paid social",
    stat: "₦20m+",
    caption: "revenue in one month from lead-form ads, as reported",
    funnel: [
      { step: "Ad", detail: "Facebook · Instagram · LinkedIn" },
      { step: "Lead form", detail: "Name, email, WhatsApp" },
      { step: "Sales follow-up" },
      { step: "Customer" },
    ],
  },
};

// ---------------------------------------------------------------- Follow-up: "E don enter" posters (kiosk and market add-on)
export const EDON_POSTERS = {
  headline: "One line for every kind of *business*",
  posters: [
    { src: "/samples/poster-pack-am.webp", alt: "Poster: “E don enter. Oya, pack am.” A fabric trader with a ₦45,000 Money received alert" },
    { src: "/samples/poster-screenshot.webp", alt: "Poster: “Screenshot no be money. Check your KeyMobile first.” A customer’s screenshot next to a No new money yet alert" },
    { src: "/samples/poster-send-the-load.webp", alt: "Poster: “E don enter. Send the load.” A seller with parcels and a ₦120,000 Money received alert" },
    { src: "/samples/poster-make-we-move.webp", alt: "Poster: “E don enter. Make we move.” A danfo driver with a ₦8,000 Money received alert" },
  ],
  points: [
    { title: "Where it goes", body: ["Stall fronts, shop doors, market gates, delivery vans and the KeyMobile Point."] },
    { title: "Security as help", body: ["“Screenshot no be money” warns traders about fake alerts and sends them to their own app."] },
    { title: "Local versions", body: ["Yoruba, Igbo and Hausa lines for each market, written with native speakers."] },
  ] satisfies SamplePoint[],
  note: "Amounts and alert designs are examples. Final alerts will match the real app.",
};

// ---------------------------------------------------------------- Follow-up: social video series ("Money is key")
// Source: Beazyn's film "keystone money is key 16x9 v3" (youtu.be/PowO3BWJPLw). The clip is its story
// section, 0:00–1:15. Character labels and lines are the film's own captions.
/** The KeyMobile 30-second challenge (concept film, Dec 2026). Only the headline, three points and small print go on screen. */
export const CHALLENGE = {
  kicker: "The KeyMobile 30-second challenge",
  headline: "Can you do it in 30 *seconds?*",
  video: "/social/thirty-seconds.mp4",
  poster: "/social/thirty-seconds.webp",
  videoAlt: "KeyMobile 30-second challenge concept film",
  badge: "Concept film · 0:30",
  points: [
    { title: "Try it", body: "Send airtime, make a transfer, find a flight or pick a hotel room." },
    { title: "Share it", body: "Film it, post with #CanYouDoItIn30 and challenge three friends." },
    { title: "Win it", body: "The most creative videos go up on a Keystone billboard." },
  ],
  smallPrint: "Concept film. Tasks and timings to be confirmed by app testing. Reward and terms subject to Keystone Bank approval.",
};

/** Campaign materials (Dec 2026): social stories and crew T-shirts. Keep the screen short; detail is in the presenter notes. */
export const MATERIALS_SOCIAL = {
  kicker: "Campaign materials · social",
  headline: "Three stories, one tap to *download.*",
  stories: [
    { src: "/materials/story-moments.webp", alt: "Story: a family hugging. Life is made up of moments that matter. Download KeyMobile.", tag: "The line", body: "Life is made up of moments that matter." },
    { src: "/materials/story-transfer.webp", alt: "Story: a smiling trader with a Transfer successful alert. Transfer sharp-sharp. No queue, no stress. Send money now.", tag: "Transfers", body: "Transfer sharp-sharp. No queue, no stress." },
    { src: "/materials/story-confidence.webp", alt: "Story: a phone showing the KeyMobile fingerprint log-in. Bank with confidence. Get KeyMobile.", tag: "Security", body: "Bank with confidence." },
  ],
  footnote: "Amounts are examples. Log-in options will match the live app.",
};

export const MATERIALS_KIT = {
  kicker: "Campaign materials · crew",
  headline: "A crew you can spot *anywhere.*",
  img: "/materials/crew-tshirts.webp",
  alt: "KeyMobile crew T-shirts: navy front with the campaign line, navy back with a QR code, a white version and a light blue We grow together version",
  points: [
    { title: "Front", body: "KeyMobile and “The Key to Every Moment That Matters”." },
    { title: "Back", body: "“Scan to download KeyMobile”, so the queue behind an agent can scan too." },
    { title: "Three colours", body: "Navy, white and light blue, all in the Keystone palette." },
    { title: "Who wears it", body: "Agents at every kiosk, gazebo and campus stop." },
  ],
  footnote: "Concept mock-ups. The QR code is a placeholder.",
};

export const SOCIAL_SERIES = {
  kicker: "Social video · series idea",
  headline: "Money is *key.*",
  lead: "Three different lives. One thing in common.",
  video: "/social/money-is-key.mp4",
  poster: "/social/money-is-key.webp",
  videoAlt: "Money is key: the stories of Emeka, Jude and Taiwo, from Beazyn's campaign film",
  badge: "Concept film · 1:15",
  episodes: [
    { name: "Emeka", tag: "Tech entrepreneur", img: "/social/emeka.webp", lines: ["He has a business to run.", "Every big vision needs the right financial support."] },
    { name: "Jude", tag: "University student", img: "/social/jude.webp", lines: ["Managing his allowance.", "Learning to become financially independent."] },
    { name: "Taiwo", tag: "Salary earner", img: "/social/taiwo.webp", lines: ["Every month comes with responsibilities.", "Dreams beyond the next payday."] },
  ],
  extras: ["“What’s your money key?” polls", "SME events", "Financial education"],
};

// ---------------------------------------------------------------- Follow-up: radio
// The jingle is Beazyn's (assets-src/radio/KEYSTONE.mp3), used as supplied. scripts/radio/build-radio-jingle.mjs
// adds the opening sound effects, market ambience and the sound logo. Spot scripts: the creative pack's
// 11-radio-scripts.html, as written.
export const RADIO = {
  kicker: "Radio",
  headline: "KeyMobile, on *air.*",
  audio: "/audio/radio-jingle.m4a",
  label: "Radio jingle",
  timeline: [
    { title: "Morning sounds", body: "School bell, market chatter, a phone notification." },
    { title: "The KeyMobile jingle", body: "The campaign song." },
    { title: "The sound logo", body: "Four rising notes to sign off every KeyMobile ad." },
  ],
  scripts: [
    { spot: "Radio 1 · 30 s · English", quote: "“Life is made up of moments that matter. The moments we work hard for. The memories we look forward to.”" },
    { spot: "Radio 2 · 45 s · Pidgin", quote: "“Na who no like better thing? School fees, market money, send money give Mama: everything dey your phone with KeyMobile.”" },
  ],
  scriptsLabel: "Spots written for voice artists",
  claimsNote: "Final claims subject to Keystone Bank approval.",
};
