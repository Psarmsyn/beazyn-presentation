/** Reference content for the appendix pages (A1–A12). Sources: the Keystone brief, the two KeyMobile strategy documents, the 21 Dec team meeting notes and Beazyn's company profile. */

export const PROFILE = {
  intro: [
    "Beazyn is a brand and technology studio in Ikeja, Lagos. We design identities, build websites and apps, run campaigns and produce the things people hold, so a business can look, work and sell like the best in its field.",
    "We love finding simple answers to complex business problems, and we put your brand into every detail, from design to code. When it needs to leave the screen, our sister company Beazify prints and produces it.",
  ],
  vision:
    "Businesses that are easy to notice, easy to trust and easy to buy from: seen on the street and online, ICT-compliant, and good to deal with at every touchpoint.",
  mission:
    "Brand, website, app, campaign and the things people hold, designed and built by one team in Lagos, so our clients grow and stay ahead in their industries.",
  values: [
    ["Simple answers", "Complex business problems deserve clear solutions, not complicated ones."],
    ["Every detail", "Your brand gets the same care in the pixels, the code and the stitching."],
    ["Idea to object", "One team carries it from the first sketch to the finished thing in your hands."],
    ["Visible, and trusted", "The point is a brand more people notice, and customers who come back."],
  ],
  process: [
    ["Briefing", "Single brief, signed off by Keystone; claims list agreed up front."],
    ["Planning", "Channel, media and activation plans with dates and owners."],
    ["Approvals", "Every execution routed for brand, product and compliance approval."],
    ["Quality assurance", "Claim checks against the approved feature list; device and link testing."],
    ["Delivery", "Phased timelines (12-week plan) with weekly status."],
    ["Reporting", "Daily, weekly and monthly reporting; end-of-campaign review."],
  ],
};

export const AUDIENCE_FULL = [
  { tier: "Primary", who: "Existing Keystone customers", motivation: "What’s new and improved; less hassle", barrier: "Memories of past app issues; dormant habits", message: "Recent enhancements and resolved grievances." },
  { tier: "Primary", who: "Salary earners & young professionals", motivation: "Speed, convenience, personal finance, lifestyle", barrier: "Already use other apps; switching effort", message: "Your money should keep up with your life." },
  { tier: "Primary", who: "Business owners & entrepreneurs", motivation: "Cash flow, payments, time saved", barrier: "Transaction reliability and limits", message: "Spend less time managing transactions. More time growing your business." },
  { tier: "Primary", who: "Families & household decision-makers", motivation: "School fees, household bills, supporting family, security", barrier: "Trust and fear of fraud", message: "Be there for the people who matter, wherever they are." },
  { tier: "Primary", who: "Digitally savvy customers", motivation: "Modern design, lifestyle services in one app", barrier: "Expect fintech-level onboarding", message: "Fintech convenience with a bank behind it." },
  { tier: "Secondary", who: "Students", motivation: "Airtime, data, vouchers, transfers", barrier: "Onboarding effort; tiers and limits", message: "Your life is moving. Your banking should too." },
  { tier: "Secondary", who: "Frequent travellers", motivation: "Flights, hotels, eSIM, international airtime", barrier: "Unaware the bank app does this", message: "Your next adventure has a key." },
  { tier: "Secondary", who: "Prospective retail customers", motivation: "A secure, convenient digital bank", barrier: "Account-opening friction", message: "Easy to start, easy to trust." },
  { tier: "Internal", who: "Keystone Bank staff", motivation: "Help customers; be proud of the product", barrier: "Need training and talking points", message: "Advocacy and customer education." },
];

export const ALT_ROUTE = {
  name: "Life doesn’t wait. Banking shouldn’t slow you down.",
  line: "KeyMobile. Life moves. We’re with you.",
  mechanic: "Life moment → the interruption → the KeyMobile moment → the return.",
  activation: "The KeyMobile Life Hack: a 60-second challenge booth using demo accounts only.",
  recommendation: "We recommend one lead platform, The Key to Every Moment That Matters, and fold the speed-and-convenience thinking of this route into executions.",
};

export const SEGMENT_CREATIVE = [
  { seg: "Returning / existing users", head: "The KeyMobile you know, upgraded.", note: "What’s new, what’s fixed, why to update today." },
  { seg: "New customers", head: "Fintech convenience. A bank behind it.", note: "Onboarding ease and confidence." },
  { seg: "Families", head: "School fees? Handled.", note: "Bills, transfers, family support." },
  { seg: "Entrepreneurs", head: "Get paid. Pay suppliers. Get back to business.", note: "Transfers, payments, card control." },
  { seg: "Students", head: "Data, airtime, vouchers. Sorted.", note: "Creator-led, short form." },
  { seg: "Professionals", head: "Your money should keep up with your life.", note: "Everyday money and lifestyle." },
  { seg: "Travellers", head: "Your next trip has a key.", note: "Flights, hotels, eSIM, international airtime." },
];

export const RADIO_FULL = [
  {
    name: "Radio 1 · Life Happens",
    style: "45″ · emotional storytelling",
    lines: [
      ["SFX", "Morning sounds. A child getting ready for school."],
      ["CHILD", "Mummy, have you paid my school fees?"],
      ["MOTHER", "Yes, my dear. You’re all set!"],
      ["SFX", "Transition to a busy shop."],
      ["CUSTOMER", "Madam, I need to pay for this order."],
      ["BUSINESSWOMAN", "No problem. Let’s get it done."],
      ["SFX", "Transition to an airport announcement."],
      ["WOMAN", "Our flight is confirmed!"],
      ["VO", "Life is full of moments that matter. And behind many of those moments is a money moment."],
      ["VO", "From transfers and bill payments to flights, hotels and more, KeyMobile brings everyday banking and lifestyle services together in one app, with enhanced security designed to protect you."],
      ["VO", "KeyMobile. The Key to Every Moment That Matters. Download or upgrade KeyMobile today from the Google Play Store or Apple App Store."],
      ["VO", "Keystone Bank. We grow together."],
    ],
  },
  {
    name: "Radio 2 · More Than Banking",
    style: "45″ · fast-paced product demonstration",
    lines: [
      ["SFX", "Fast, upbeat music."],
      ["VOICE 1", "Need to send money?"],
      ["VOICE 2", "KeyMobile!"],
      ["VOICE 1", "Pay a bill?"],
      ["VOICE 2", "KeyMobile!"],
      ["VOICE 1", "Buying airtime or data?"],
      ["VOICE 2", "KeyMobile!"],
      ["VOICE 1", "Planning your next trip?"],
      ["VOICE 2", "KeyMobile!"],
      ["VO", "Why stop at banking when there’s more to explore? Enjoy convenient everyday banking, discover lifestyle services, and bank with greater confidence through enhanced security on KeyMobile."],
      ["VO", "One app. More ways to take care of your money moments. Download or upgrade KeyMobile today."],
      ["VO", "KeyMobile. The Key to Every Moment That Matters. Keystone Bank. We grow together."],
    ],
  },
];

export const OUTDOOR_FULL = {
  rules: ["Seven words or fewer in the headline", "High contrast, readable at speed", "One clear download CTA on every board", "QR codes only where dwell time allows (malls, airports, waiting areas)"],
  formats: [
    ["Building wraps & spectaculars", "Lagos Island, Ikeja, Lekki; Central Area Abuja; Trans-Amadi & GRA Port Harcourt (hotspot data requested)"],
    ["48-sheet roadside", "Commuter corridors: school-run and office routes"],
    ["Digital screens (DOOH)", "Airports, malls, business districts: day-parted messages (morning: bills/transfers; evening: lifestyle)"],
    ["Branch & ATM-lobby media", "Upgrade prompts with QR to the official stores"],
  ],
  risk: "Billboard inventory may tighten from January because of political campaigns. We will confirm availability and pricing with our outdoor partner before committing.",
};

export const DIGITAL_FULL = {
  paid: [
    ["Meta", "Reels, carousels and app-install ads for awareness and acquisition; retargeting of video viewers and site visitors."],
    ["Google", "App campaigns, high-intent search and YouTube (30″ hero, 15″ and 6″ cut-downs)."],
    ["TikTok", "Creator-led discovery; Spark Ads on the best creator content."],
    ["LinkedIn", "Business owners and corporate audiences."],
    ["Programmatic", "Retargeting across display."],
  ],
  search: ["KeyMobile download", "Keystone Bank mobile app", "Keystone mobile banking", "Keystone Bank app update", "Secure mobile banking Nigeria", "Digital banking app Nigeria", "Pay school fees online", "Send money to family", "Business payments app"],
  creators: [
    ["Lifestyle creators", "Everyday activities, shopping, travel."],
    ["Personal finance educators", "Safe digital banking habits and security."],
    ["Business creators", "Digital banking in day-to-day business."],
  ],
  rules: ["Approved claims only", "Paid partnerships disclosed", "Official download links and deep links only", "Mid-tier creators for reach with credibility"],
  tests: ["Human story vs product demo", "Security-led vs convenience-led messaging", "Video openings (first 3 seconds)", "Audience segments", "App-download creatives", "Landing-page experiences", "Onboarding sequences"],
};

export const ROLLOUT_FULL = [
  { phase: "1 · Preparation", weeks: "Weeks 1–2", items: ["Finalise creative concepts and brand assets", "Validate app functionality and onboarding (TestFlight / release build)", "Landing page, deep links, QR codes and tracking", "Produce hero film, radio and social content", "Brief creators, media partners and branch staff", "Prepare customer-service teams and FAQs"] },
  { phase: "2 · Launch", weeks: "Weeks 3–4", items: ["Hero film on TV, YouTube and social", "Radio and outdoor go live", "Meta, Google and TikTok campaigns", "Creator content begins", "Customer upgrade communications (consent-based)"] },
  { phase: "3 · Acquisition & adoption", weeks: "Weeks 5–8", items: ["Optimise app-install campaigns towards activation", "Audience- and product-specific creatives", "Discovery Days, campus ambassadors, POS and market activations", "Retargeting", "Onboarding and security education"] },
  { phase: "4 · Retention & growth", weeks: "Weeks 9–12", items: ["The Key to More programme", "Lifestyle service discovery", "Reactivation of dormant users", "Repeat-usage measurement", "Performance review and recommendations"] },
];

export const KPI_DEFS = [
  ["App downloads", "New installs from both stores."],
  ["Successful upgrades", "Existing users moved to the upgraded version."],
  ["Activation rate", "Share of downloads that complete registration and activation."],
  ["Monthly Active Users", "Unique customers using KeyMobile in a calendar month."],
  ["Repeat usage", "Customers returning to complete additional transactions."],
  ["Lifestyle service adoption", "Active users using flights, hotels, eSIM, vouchers and other lifestyle services."],
];

export const STACK = ["Firebase Analytics or the bank’s approved mobile analytics", "GA4 for the campaign landing page", "Google Ads conversion tracking", "Meta app measurement", "A mobile measurement partner where required", "App Store Connect and Google Play Console", "Bank-side transaction and customer-activity reporting", "CRM and lifecycle reporting"];

/** From the Beazyn × Keystone detailed pitch deck (slide 8). */
export const JOURNEYS = [
  {
    name: "Journey A · Existing Keystone customers",
    steps: ["Identify eligible customers through bank-approved segments", "Explain that an upgraded KeyMobile is available", "Direct them to the official update channels", "Guide onboarding and navigation", "Encourage the first meaningful transaction", "Approved CRM for repeat use and service discovery"],
  },
  {
    name: "Journey B · New and prospective customers",
    steps: ["Build awareness of KeyMobile and the Keystone relationship", "Demonstrate relevant everyday and lifestyle use cases", "Direct prospects to Keystone’s official account-opening and app journey", "Clear onboarding information and official support routes", "Encourage first use after successful registration", "Consent-based communications that nurture ongoing use"],
  },
];

/** From the detailed pitch deck (slide 23). */
export const OPTIMISE = [
  { step: "Test", items: ["Human story vs product demonstration", "Security-led vs convenience-led messaging", "Audience, hook, format and CTA variations", "Landing-page and onboarding tests"] },
  { step: "Learn", items: ["Compare cost per activated user", "Review registration and first-use drop-offs", "Analyse customer questions and complaints", "Find creative and channel performance gaps"] },
  { step: "Optimise", items: ["Move investment towards quality outcomes", "Refresh fatigued creative", "Escalate product friction to bank owners", "Report decisions, learning and impact"] },
];
export const GOVERNANCE = ["Approved claims", "Brand and compliance sign-off", "Consent and privacy", "Version control", "Escalation ownership"];

export const SOURCES = [
  { name: "Keystone Bank Agency Pitch Brief (6 pages)", status: "Reviewed", note: "Primary authority for objectives, audiences, features and deliverables." },
  { name: "KeyMobile Complete Campaign Strategy", status: "Reviewed", note: "Foundation of the campaign, scripts and plan." },
  { name: "KeyMobile Creative Campaign Idea (alternative route)", status: "Reviewed", note: "Shown as an alternative in A4; not merged into the lead platform." },
  { name: "KeyMobile Campaign Strategy Presentation (29 slides)", status: "Reviewed", note: "Content consolidated into this experience." },
  { name: "Team meeting notes, 21 Dec 2026", status: "Reviewed", note: "Segmentation, physical activations, 30/60/10 split, product questions, Feb 2027 timing." },
  { name: "KeyMobile app screens (PDF supplied)", status: "Reviewed", note: "Real screens used: home, transfer, airtime, lifestyle, flights, hotel, splash." },
  { name: "KeyMobile Figma file", status: "Not accessible", note: "Requires sign-in. The supplied PDF of screens was used instead." },
  { name: "keystonebankng.com", status: "Not accessible", note: "Site blocked automated access. Logo taken from Wikimedia Commons; it matches the logo on the brief." },
  { name: "Beazyn × Keystone KeyMobile Detailed Pitch Deck (31 slides)", status: "Reviewed", note: "Added from it: a communication task per barrier, the business social route, launch gates, two growth journeys, test-learn-optimise governance and the operating rhythm." },
  { name: "Richard Enuenweisu portfolio (richard-enuenweis.vercel.app)", status: "Reviewed", note: "Team credentials and three case studies (AfriCred, Univacity, Univacity Web) quoted as published. The Univacity app page on the site currently shows the web case study, so only its homepage summary is used." },
  { name: "Adarighofua Samson CV (December 2026)", status: "Reviewed", note: "Team credentials quoted as stated in the CV." },
  { name: "ProvidusBank case (Beazyn, Dec 2026)", status: "Reviewed", note: "Brief (PCL Web Jurist: UI/UX, accessibility, technology, SEO) and the sold-in line Future Forward Banking as stated by Beazyn. The line is visible in the TV commercial end frame and on the website. No Web Jurist ranking is claimed." },
  { name: "i-invest case (Beazyn, Dec 2026)", status: "Reviewed", note: "Approximately ₦1.5 billion in reported investment inflows (reactivation), the Dangote Refinery IPO campaign and the app relaunch, as stated by Beazyn. Creatives from Beazyn’s files; prize-draw creatives excluded (CBN circular)." },
  { name: "Search and paid-social results (samson-2-projects-keystone.pptx)", status: "Reviewed", note: "Africred +90% organic traffic in 5 months, ProU Education +120% in 6 months (marked verified in the file); ₦20m+ paid-social revenue in a month as reported. Work done at Mediology Nigeria. Two dashboard images supplied with it were not used: their labels and dates are inconsistent and their figures do not match the file." },
  { name: "LinkedIn profiles (Samson Steve Pelemoh, Ruth Chiekezie, Michael Oguntimehin)", status: "Not accessible", note: "LinkedIn blocks automated access. Roles come from Beazyn; Michael’s credentials come from the profile he supplied." },
  { name: "App Store / Google Play listings", status: "Not checked", note: "Confirm store names, ratings and release notes before launch." },
];

export const VERIFY = {
  verified: ["Features listed in the brief (core banking, lifestyle services, bet wallet top-up, government payments, card management)", "Campaign objectives, audiences and evaluation weights"],
  design: ["*7111# USSD banner", "FX Conversion, Transfer within Africa, Scheduled & Bulk payments", "Loans, Savings/Investment, Borrow Bills", "Bus Ticketing"],
  confirm: ["Exact security capabilities and approved security wording", "Which lifestyle services ship at launch", "Transaction speed, reversals, limits and tier upgrades", "Download, MAU and transaction baselines", "Media budget, rate cards and geographic coverage", "Public release date (Feb 2027 anticipated)"],
  never: ["No statistics, results, certifications, media prices or testimonials have been invented.", "Photography is licensed stock (Pexels) used as stand-ins for casting and locations."],
};
