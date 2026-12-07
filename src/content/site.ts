// Site content for the Everglow-layout CodaPixel site.

export const services = [
  { n: '01', title: 'Websites', text: 'Fast, mobile-first sites built to get the phone ringing. Free demo before you pay.', href: '/services/websites/' },
  { n: '02', title: 'Local SEO', text: 'Show up on Google Maps and Google search when locals look for your trade.', href: '/services/local-seo/' },
  { n: '03', title: 'Meta Ads', text: 'Facebook and Instagram ads that put your work in front of local homeowners and bring in enquiries fast.', href: '/services/meta-ads/' },
  { n: '04', title: 'Google Ads', text: 'Search campaigns and landing pages that put you at the top of Google when customers are ready to book.', href: '/services/google-ads/' },
];

export const steps = [
  { title: 'Free demo', text: 'Tell us about your business. We mock up a preview of your new site, free.', tags: ['Quick chat', 'Site preview'] },
  { title: 'Build', text: 'We build the site around your services and the areas you cover, and get it live fast.', tags: ['Design', 'Copy'] },
  { title: 'Rank', text: 'Local SEO and your Google Business Profile get you found by people searching now.', tags: ['Google Maps', 'Service pages'] },
  { title: 'Track', text: 'Enquiries land in Leadzap and you get a monthly report on leads and rankings.', tags: ['Leadzap', 'Monthly report'] },
];

// Every live client site, with Leadzap figures (snapshot 4 Dec 2026).
// leads: all-time leads (forms + calls, spam/duplicates excluded).
// visits: visits from Google search since tracking began.
export const tradeCats = ['Exterior cleaning', 'Joinery', 'Roofing', 'Landscaping'];

export const portfolio = [
  { name: "Jimbo's Exterior Cleaning", cat: 'Exterior cleaning', trade: 'Exterior cleaning', place: 'Irvine', url: 'https://jimboscleaning.com', image: '/Portfolio/live/jimbos.webp', leads: 147, visits: 798, caseStudy: '/case-studies/jimbos-exterior-cleaning/' },
  { name: 'Ayrshire Fencing Group', cat: 'Landscaping', trade: 'Fencing', place: 'Ayrshire', url: 'https://ayrshirefencinggroup.com', image: '/Portfolio/live/ayrshire-fencing.webp', leads: 91, visits: 517 },
  { name: 'Double O Detailing', trade: 'Car detailing', place: 'Killearn', url: 'https://doubleodetailing.co.uk', image: '/Portfolio/live/double-o.webp', leads: 52, visits: 871 },
  { name: 'EK Power Washing', cat: 'Exterior cleaning', trade: 'Exterior cleaning', place: 'East Kilbride', url: 'https://ekpowerwashing.co.uk', image: '/Portfolio/live/ek-power-washing.webp', leads: 51, visits: 157, caseStudy: '/case-studies/ek-power-washing/' },
  { name: 'RB Joinery', cat: 'Joinery', trade: 'Joinery', place: 'Kilmarnock', url: 'https://rbjoinery.com', image: '/Portfolio/live/rb-joinery.webp', leads: 48, visits: 587, caseStudy: '/case-studies/rb-joinery/' },
  { name: "Christie's Exterior Cleaning", cat: 'Exterior cleaning', trade: 'Gutter & roof cleaning', place: 'Midlothian', url: 'https://christiegutteringservice.com', image: '/Portfolio/live/christies.webp', leads: 42, visits: 149, caseStudy: '/case-studies/christies-exterior-cleaning/' },
  { name: 'Dirty Deeds Ayrshire', cat: 'Exterior cleaning', trade: 'Exterior cleaning', place: 'Ayrshire', url: 'https://dirtydeedsayrshire.co.uk', image: '', leads: 33, visits: 152 },
  { name: 'Cutting Edge Landscaping', cat: 'Landscaping', trade: 'Landscaping', place: 'Perth', url: 'https://cuttingedgelandscapingperth.co.uk', image: '/Portfolio/live/cutting-edge.webp', leads: 24, visits: 160 },
  { name: 'Remi Roofing Solutions', cat: 'Roofing', trade: 'Roofing', place: 'Kilmarnock', url: 'https://remiroofingsolutions.co.uk', image: '/Portfolio/live/remi-roofing.webp', leads: 21, visits: 186 },
  { name: 'Anderson Roofing & Building', cat: 'Roofing', trade: 'Roofing', place: 'Falkirk', url: 'https://anderson-roofing.co.uk', image: '', leads: 18, visits: 128, caseStudy: '/case-studies/anderson-roofing/' },
  { name: "Craig's Crystal Clean", cat: 'Exterior cleaning', trade: 'Exterior cleaning', place: 'Irvine', url: 'https://craigscrystalclean.co.uk', image: '', leads: 9, visits: 101 },
];

export const work = [
  { name: "Jimbo's Exterior Cleaning", tags: 'Website · Local SEO', image: '/Portfolio/live/jimbos.webp', href: '/case-studies/jimbos-exterior-cleaning/' , leads: 144 },
  { name: 'Ayrshire Fencing Group', tags: 'Website · Local SEO', image: '/Portfolio/live/ayrshire-fencing.webp' , leads: 100 },
  { name: 'RB Joinery', tags: 'Website · Local SEO', image: '/Portfolio/live/rb-joinery.webp', href: '/case-studies/rb-joinery/' , leads: 50 },
  { name: 'Double O Detailing', tags: 'Website · SEO audit', image: '/Portfolio/live/double-o.webp' , leads: 52 },
  { name: 'EK Power Washing', tags: 'Website · Local SEO', image: '/Portfolio/live/ek-power-washing.webp', href: '/case-studies/ek-power-washing/' , leads: 36 },
  { name: "Christie's Exterior Cleaning", tags: 'Website · Local SEO', image: '/Portfolio/live/christies.webp', href: '/case-studies/christies-exterior-cleaning/' , leads: 21 },
  { name: 'Cutting Edge Landscaping', tags: 'Website', image: '/Portfolio/live/cutting-edge.webp' , leads: 36 },
  { name: 'Remi Roofing Solutions', tags: 'Website', image: '/Portfolio/live/remi-roofing.webp' , leads: 21 },
];

export const caseStudies = [
  {
    slug: 'jimbos-exterior-cleaning', cat: 'Exterior cleaning', name: "Jimbo's Exterior Cleaning", place: 'Irvine, Ayrshire',
    title: '#1 On Google, Getting 2–3 Jobs A Week.',
    text: 'A website and local SEO that put Jimbo\'s at the top of Google Maps when people in Irvine search for a cleaner.',
    image: '/case-studies/jimbos-rank-map.png', video: '/video/jimbos-testimonial.mp4', poster: '/video/jimbos-testimonial-poster.jpg', leadsFor: "Jimbo's Cleaning", leadsOnCard: true, stats: [['#1', 'On Google Maps for gutter cleaning']],
  },
  {
    slug: 'ek-power-washing', cat: 'Exterior cleaning', name: 'EK Power Washing', place: 'East Kilbride, South Lanarkshire',
    title: '32 Enquiries In 7 Weeks From A New Website.',
    text: 'A new website and local SEO for an East Kilbride exterior cleaner, with every form, call and text tracked.',
    image: '/case-studies/ek-power-washing-mappack.webp', leadsFor: 'EK Power Washing', stats: [['32', 'Enquiries in 7 weeks'], ['#1', 'On Google Maps for artificial grass cleaning']],
  },
  {
    slug: 'rb-joinery', cat: 'Joinery', name: 'RB Joinery', place: 'Kilmarnock, Ayrshire',
    title: '#1 For "Joiner Near Me" Across Kilmarnock In 3 Months.',
    text: 'A joinery business that went from invisible on Google Maps to ranking across the whole local area.',
    image: '/case-studies/rbjoinery-rankmap-after.png', stats: [['5x', 'More visitors from Google'], ['#1', 'Joiner near me']],
  },
  {
    slug: 'christies-exterior-cleaning', cat: 'Exterior cleaning', name: "Christie's Exterior Cleaning", place: 'Mayfield, Midlothian',
    title: '23 Enquiries In 10 Weeks From A Brand New Site.',
    text: 'Website and local SEO for a Midlothian gutter and roof cleaner, now showing up on Google Maps for gutter cleaning around Mayfield.',
    image: '/Portfolio/live/christies.webp', stats: [['23', 'Enquiries in 10 weeks'], ['+59%', 'More often seen on Google']],
  },
  {
    slug: 'anderson-roofing', cat: 'Roofing', name: 'Anderson Roofing & Building', place: 'Falkirk',
    title: 'Top 3 On Google Maps For "New Roof" Across Falkirk.',
    text: 'Local SEO for a Falkirk roofer, now showing in the top 3 on Google Maps right across the town for new roofs.',
    image: '/case-studies/anderson-roofing-mappack.webp', stats: [['Top 3', 'On Google Maps across Falkirk'], ['9', 'Enquiries in 2 months']],
  },
  {
    slug: 'chris-your-man-with-a-van', name: 'Your Man With A Van', place: 'Mauchline, Ayrshire',
    title: 'Search Visibility That Turned Into Real Bookings.',
    text: 'Local SEO for a removals business that got 700% more visits from Google and filled the diary.',
    image: '/case-studies/chris-gsc-graph.png', stats: [['+700%', 'More visits from Google'], ['36k', 'Times seen on Google']],
  },
];

// Real Google reviews (Google Maps, CodaPixel, 5.0 from 12 reviews). Excerpts are verbatim.
export const reviews = [
  { name: 'Dirty Deeds', role: 'Google review', text: 'Since partnering with them, I’ve been receiving upwards of 10 + extra leads per week directly through my website.' },
  { name: 'William McCarroll', role: 'Ayrshire Fencing Group', text: 'He listened to my ideas and preferences, gave me advice and pretty much nailed it first time… Had a few leads already after just a couple of weeks.' },
  { name: 'Double-O Detailing', role: 'Google review', text: 'Thorough and professional throughout the entire process, and has a multitude of knowledge when it comes to web design and SEO.' },
  { name: 'Jim Catterson', role: 'Google review', text: 'Absolutely brilliant experience from start to finish. The website was designed exactly how I wanted—clean, professional, and easy to use.' },
  { name: 'Gordie Graham', role: 'Google review', text: 'Delivers top class results, keeps you informed at all times, and is a master of SEO and web design.' },
  { name: 'Andrew Morley', role: 'Google review', text: 'I wanted to use someone local instead of a national company, & he’s been nothing short of brilliant!' },
];

export const allReviews = [
  ...reviews,
  { name: 'Brett Curran', role: 'Google review', text: 'My website was made & published immaculately with a very Fast Turn Around. Would recommend any Business’s to get in touch you won’t be disappointed!' },
  { name: 'lami supreme', role: 'Google review', text: 'Connor has a great work ethnic by creating a very professional website which has created so much more work opportunities for my company.' },
  { name: 'Yoga71 with Ange', role: 'Holistics71 with Ange', text: 'He listened carefully to my branding needs… The ongoing monthly support to keep my website up to date is excellent.' },
  { name: 'Scott Campbell', role: 'Google review', text: 'Very professional I would highly recommend him to anyone needing a website for there business and its been getting me alot of potential customers.' },
  { name: 'Christophe Paulet', role: 'Google review', text: 'I strongly recommend Connor. Very professional, very reactive and reliable.' },
  { name: 'Cameron Freed', role: 'Google review', text: 'Fast, reliable service thank you!!' },
];

export const GOOGLE_REVIEWS_URL = 'https://www.google.com/maps?cid=15261828920523268496';

export const plans: { name: string; sub?: string; blurb: string; price: number; first?: number; note?: string; hot?: boolean; features: string[] }[] = [
  { name: 'Organic Leads Package', sub: 'Google + AI Visibility', blurb: 'A website built to win enquiries, then found on Google and in AI search.', price: 250, hot: true, features: ['Website design and hosting', 'Local SEO', 'GEO: show up in AI search (ChatGPT, Google AI)', 'Google Business Profile optimisation', 'Review generation strategy', 'Lead and call tracking', 'Monthly SEO work and reporting'] },
  { name: 'Meta Ads Package', sub: 'Facebook + Instagram Ads', blurb: 'Facebook and Instagram ads that put your work in front of local homeowners and bring in enquiries fast.', price: 250, note: 'Does not include ad spend. We recommend £15–30/day, paid directly to Meta.', features: ['Campaign setup and audience targeting', 'Ad creative and copy from your real work', 'Lead forms and landing pages', 'Ongoing ad testing and optimisation', 'Leads and cost per lead tracked in Leadzap', 'Monthly leads report'] },
  { name: 'Full Service Package', sub: 'SEO + Meta Ads', blurb: 'Local SEO and Facebook and Instagram ads together, for steady Google leads plus fast enquiries from ads.', price: 450, note: 'Does not include ad spend. We recommend £15–30/day, paid directly to Meta.', features: ['Everything in the Organic Leads Package', 'Everything in the Meta Ads Package', 'Website design and hosting', 'Local SEO and GEO for AI search', 'Facebook and Instagram ads management', 'Lead and call tracking in Leadzap', 'Monthly SEO and leads report'] },
];

export const faqs = [
  ['Do I have to pay anything upfront?', 'No. Our monthly plans spread the cost so you get a professional site without a big upfront bill, and we mock up a free demo before you commit.'],
  ['How long until I see leads?', 'Ads can bring enquiries within days. Local SEO usually takes a few months to build; RB Joinery ranked #1 for "joiner near me" in Kilmarnock within three months.'],
  ['Who do you work with?', 'Mostly trade and home-service businesses across Scotland: cleaners, joiners, roofers, fencers, detailers and more.'],
  ['Where are you based?', 'We are based in Ayrshire and work with businesses in Ayr, Troon, Prestwick, Kilmarnock, Irvine, Glasgow and right across Scotland. Most work is done remotely, and we are happy to meet locally in Ayrshire.'],
  ['How do I know it is working?', 'Every form enquiry and tracked call is logged in Leadzap, our lead dashboard, and you get a monthly report with leads, rankings and Search Console data.'],
  ['Can I make changes to my site?', 'Yes. Updates are included in every plan. Just send what you need changing and we sort it.'],
];

export const clientLogos = [
  { name: 'RB Joinery', src: '/brand/clients/rb-joinery.webp' },
  { name: 'Remi Roofing Solutions', src: '/brand/clients/remi-roofing.webp' },
  { name: 'Holistics71 with Ange', src: '/brand/clients/holistics71.webp' },
  { name: 'RP Build & Landscape', src: '/brand/clients/rp-build.webp' },
  { name: 'Sparkles Cleaning Service', src: '/brand/clients/sparkles.webp' },
  { name: 'SC Auto Detailing', src: '/brand/clients/sc-auto.webp' },
  { name: 'Dirtworks Landscaping', src: '/brand/clients/dirtworks.webp' },
];

// ===== Service pages =====
export const servicePages = [
  {
    slug: 'websites', n: '01', title: 'Websites', h1: 'Websites That Turn Visitors Into Enquiries.', hl: 'Enquiries',
    lead: 'Fast, mobile-first websites for trade businesses, with a free demo before you pay a penny.',
    image: '/Portfolio/live/christies.webp',
    intro: 'Most trade websites look fine but never ring the phone. We build sites around one job: turning a local search into a call or a quote request. Clear services, real photos of your work, reviews front and centre, and a quote form on every page.',
    overview: 'We start with a free demo so you can see your new site before committing. Once you are happy, we write the copy, build the pages for each service you offer, connect your forms to Leadzap and get you live. Hosting, SSL and updates are included in every plan.',
    deliverables: ['Free design demo before you commit', 'A page for each service you offer', 'Quote forms and click-to-call on every page', 'Hosting, SSL and ongoing updates', 'Every enquiry tracked in Leadzap'],
    seoTitle: 'Website Design Ayrshire & Scotland for Trades | CodaPixel',
    seoDesc: 'Fast, mobile-first websites for Scottish trade businesses, built to turn visitors into enquiries. Free demo before you pay.',
  },
  {
    slug: 'local-seo', n: '02', title: 'Local SEO', h1: 'Get Found First When Locals Search.', hl: 'Found First',
    lead: 'Show up on Google Maps and Google search when locals look for your trade.',
    image: '/case-studies/jimbos-mappack.webp', imageCaption: ['Jimbo\'s on Google Maps for "gutter cleaning"', 'Each dot is a spot around Irvine. The number is where Jimbo\'s appears when someone searches from there. Every dot is a 1: top of the list.'],
    intro: 'When someone searches "joiner near me" or "gutter cleaning Irvine", they are ready to book. Local SEO puts you in front of them, in the map pack and the organic results, across the whole area you cover.',
    overview: 'We optimise your Google Business Profile, build service pages that target the searches that bring in work, earn reviews and keep your business details consistent across directories. We track where you show on Google Maps right across your area, and you see every lead it brings in through Leadzap. Jimbo\'s Exterior Cleaning now comes up first on Google Maps across Irvine for gutter, roof and driveway cleaning.',
    deliverables: ['Google Business Profile optimisation', 'Service pages built around real searches', 'Review generation strategy', 'Local citations and consistency checks', 'Monthly report: where you rank on Maps and the enquiries it brought in'],
    seoTitle: 'Local SEO Ayrshire & Scotland for Trades | CodaPixel',
    seoDesc: 'Rank in Google Maps and organic search for the local searches that bring in work. Google Business Profile, service pages and reviews.',
  },
  {
    slug: 'meta-ads', n: '03', title: 'Meta Ads', h1: 'Facebook And Instagram Ads That Bring In Jobs.', hl: 'Jobs',
    lead: 'Put your work in front of local homeowners and bring in enquiries within days.',
    image: '/Portfolio/live/ek-power-washing.webp',
    intro: 'SEO takes months to build. Meta Ads can fill the diary this week. We run Facebook and Instagram campaigns aimed at homeowners in the areas you cover, using your real before-and-after work.',
    overview: 'We set up the campaigns, write and design the ads, build lead forms or landing pages and test what works. Every lead is logged in Leadzap, so you know exactly what each pound of ad spend brought in. Ad spend is separate and paid directly to Meta.',
    deliverables: ['Campaign setup and audience targeting', 'Ad creative from your real work', 'Lead forms and landing pages', 'Ongoing testing and optimisation', 'Leads and cost per lead tracked in Leadzap'],
    seoTitle: 'Facebook & Instagram Ads for Trades, Ayrshire | CodaPixel',
    seoDesc: 'Facebook and Instagram ads for Scottish trade businesses, built to bring in enquiries fast, with every lead tracked.',
  },
  {
    slug: 'google-ads', n: '04', title: 'Google Ads', h1: 'Be At The Top Of Google When Customers Are Ready.', hl: 'Top Of Google',
    lead: 'Search campaigns and landing pages for the moment someone needs your trade.',
    image: '/Portfolio/live/christies.webp',
    intro: 'Google Ads puts you above the results for searches like "roof repair Kilmarnock" the moment someone needs it. It is the fastest way to win high-intent jobs while your SEO builds.',
    overview: 'We build tightly targeted search campaigns around your services and areas, write the ads, create landing pages that convert and set up call and form tracking. You get a clear monthly report of leads and cost per lead from Leadzap, not a pile of click charts. Ad spend is separate and paid directly to Google.',
    deliverables: ['Search campaign setup by service and area', 'Ad copy and keyword research', 'Landing pages built to convert', 'Call and form conversion tracking', 'Monthly lead and cost-per-lead reports'],
    seoTitle: 'Google Ads Management Ayrshire for Trades | CodaPixel',
    seoDesc: 'Google Ads search campaigns and landing pages for Scottish trade businesses, with every call and enquiry tracked.',
  },
];

// ===== Case study detail pages =====
export const caseDetails = {
  'jimbos-exterior-cleaning': {
    name: "Jimbo's Exterior Cleaning", h1: '#1 On Google, Getting 2–3 Jobs A Week.', url: 'https://jimboscleaning.com', urlLabel: 'jimboscleaning.com',
    lead: 'How a local exterior cleaning business went from barely visible on Google to ranking #1 for the searches that bring in paying customers.',
    video: '/video/jimbos-testimonial.mp4', poster: '/video/jimbos-testimonial-poster.jpg', leadsFor: "Jimbo's Cleaning",
    meta: [['Client', "Jimbo's Exterior Cleaning"], ['Location', 'Irvine, Ayrshire'], ['Trade', 'Exterior cleaning'], ['Services', 'Website · Local SEO']],
    stats: [['#1', 'On Google Maps for gutter cleaning'], ['29x', 'More visitors from Google']],
    sections: [
      ['The Challenge', ["Jimbo's Exterior Cleaning offers roof cleaning, gutter cleaning and exterior washing across Irvine and the wider Ayrshire area. Like a lot of local tradespeople, the business relied almost entirely on word of mouth and repeat customers. The website wasn't bringing in new enquiries because it wasn't being found for the searches that mattered.", "The goal was straightforward: get Jimbo's showing up on Google for the exact terms local homeowners were typing in, and turn that visibility into real, trackable clicks and calls."]],
      ['The Strategy', ['Local keyword targeting: on-page SEO built around the exact service and location searches Jimbo\'s customers use, instead of generic industry terms nobody was searching for.', 'Local map coverage: Google Business Profile optimisation and location signals to build consistent visibility across Irvine and the surrounding towns, not just a single postcode.', 'Technical and content foundations: a fast, mobile-friendly site with clear service pages, so traffic from search actually converted into enquiries.']],
      ['The Results', ['Visits from Google grew 29x, and Jimbo\'s now ranks #1 on Google for "roof cleaner Irvine" and "gutter cleaner Irvine", the two highest-intent searches in the local market.', 'Search for gutter, roof or driveway cleaning anywhere in Irvine and Jimbo\'s comes up first on Google Maps. For window cleaning it\'s first across most of the town and second or third on the western edge.', 'In the last month the website brought in 13 enquiries from Google, and "roof cleaning ayrshire" moved up from 6th to 3rd.']],
    ],
    figures: [['/case-studies/jimbos-mappack.webp', 'Where Jimbo\'s shows on Google Maps for "gutter cleaning"', 'Each dot is a spot around Irvine. The number is where Jimbo\'s appears when someone searches from there. Every dot is a 1: top of the list.'], ['/case-studies/jimbos-gsc-graph.png', 'Visits from Google, week by week', 'Weekly clicks and impressions climbing steadily as rankings improved.']],
  },
  'ek-power-washing': {
    name: 'EK Power Washing', h1: '32 Enquiries In 7 Weeks From A New Website.', url: 'https://ekpowerwashing.co.uk', urlLabel: 'ekpowerwashing.co.uk',
    lead: 'How an East Kilbride exterior cleaner turned a new website into 32 tracked enquiries in seven weeks.',
    image: '/Portfolio/live/ek-power-washing.webp', leadsFor: 'EK Power Washing',
    meta: [['Client', 'EK Power Washing'], ['Location', 'East Kilbride'], ['Trade', 'Exterior cleaning'], ['Services', 'Website · Local SEO']],
    stats: [['32', 'Enquiries in 7 weeks'], ['#1', 'On Google Maps for artificial grass cleaning']],
    sections: [
      ['The Challenge', ['EK Power Washing cleans driveways, patios, gutters and artificial grass across East Kilbride and South Lanarkshire, and installs Christmas lights in the winter. The business needed a website that would rank for local searches and actually turn visitors into booked jobs.', 'It also needed proof: every form, call and text tracked, so the owner could see exactly what the site was bringing in.']],
      ['The Strategy', ['Service pages for each job people search for: driveway, patio, gutter, render, artificial grass and Christmas light installation, each built around East Kilbride searches.', 'Google Business Profile work so the business shows on Maps for the services it already does well.', 'Full lead tracking through Leadzap: website forms, a tracked phone number and missed-call text-back, so no enquiry is lost.']],
      ['The Results', ['Between 6 October and 24 November 2026 the site brought in 32 enquiries: 21 through the website and 10 by phone or text. One missed call got an automatic text back so the job wasn\'t lost.', 'Visits from Google almost tripled in a month, from 19 to 54 a fortnight. Christmas light installation alone brought in 23 enquiries, and EK comes up first on Google for "christmas light installation east kilbride".', 'Search for artificial grass cleaning anywhere in East Kilbride and EK Power Washing comes up first or second on Google Maps.']],
    ],
    figures: [['/case-studies/ek-power-washing-mappack.webp', 'Where EK shows on Google Maps for "artificial grass cleaning"', 'Each dot is a spot around East Kilbride. The number is where EK appears when someone searches from there: 1st across the north of the town, 2nd in the south.']],
  },
  'christies-exterior-cleaning': {
    name: "Christie's Exterior Cleaning", h1: '23 Enquiries In 10 Weeks From A Brand New Site.', url: 'https://christiegutteringservice.com', urlLabel: 'christiegutteringservice.com',
    lead: 'How a Midlothian gutter and roof cleaning business got 23 enquiries in its first ten weeks from a brand new website.',
    image: '/Portfolio/live/christies.webp',
    meta: [['Client', "Christie's Exterior Cleaning Ltd"], ['Location', 'Mayfield, Midlothian'], ['Trade', 'Gutter & roof cleaning'], ['Services', 'Website · Local SEO']],
    stats: [['23', 'Enquiries in 10 weeks'], ['+59%', 'More often seen on Google']],
    sections: [
      ['The Challenge', ["Christie's cleans gutters, roofs, driveways and patios from Mayfield across Midlothian, Edinburgh and the Lothians. It's a competitive market, with Edinburgh searches dominated by bigger, established firms.", 'The goal was a site that would start bringing in enquiries straight away and build towards the bigger Edinburgh searches over time.']],
      ['The Strategy', ['A fast website with a page for each service, written around the gutter and roof cleaning searches people make across Midlothian and Edinburgh.', 'Google Business Profile optimisation around Mayfield, with gutter cleaning as the lead service.', 'Lead tracking through Leadzap: website forms, a tracked phone number and missed-call text-back.']],
      ['The Results', ['From 14 September to 19 November 2026 the business received 23 enquiries: 16 through the website and 7 by phone or text. Three missed calls got an automatic text back so those jobs weren\'t lost.', 'The site is now seen on Google 59% more often than in its first fortnight, and gutter cleaning searches showing the site more than doubled. It\'s climbing for the bigger searches too: "gutter cleaning penicuik" moved from 22nd to 13th.', 'On Google Maps, Christie\'s now shows up for gutter cleaning almost everywhere around Mayfield.']],
    ],
    figures: [],
  },
  'anderson-roofing': {
    name: 'Anderson Roofing & Building', h1: 'Top 3 On Google Maps For "New Roof" Across Falkirk.', url: 'https://anderson-roofing.co.uk', urlLabel: 'anderson-roofing.co.uk',
    lead: 'How a Falkirk roofer got into the top 3 on Google Maps right across the town for new roofs, in one of the most competitive trades on Google.',
    image: '',
    meta: [['Client', 'Anderson Roofing & Building'], ['Location', 'Falkirk'], ['Trade', 'Roofing & building'], ['Services', 'Website · Local SEO']],
    stats: [['Top 3', 'On Google Maps across Falkirk'], ['9', 'Enquiries in 2 months'], ['+55%', 'More often seen on Google']],
    sections: [
      ['The Challenge', ['Anderson Roofing & Building covers new roofs, roof repairs, flat roofing, gutters and roughcasting around Falkirk and Stirlingshire. Roofing is one of the most competitive local trades on Google, with established firms holding the map pack.', 'The business needed to show up on Maps across Falkirk, not just next to the yard, and to track every call and form so it could see what was working.']],
      ['The Strategy', ['Service pages for each roofing job, written around the Falkirk searches homeowners actually make.', 'Google Business Profile optimisation so the business ranks across the whole town on Maps.', 'Lead tracking through Leadzap: website forms, a tracked phone number and missed-call text-back.']],
      ['The Results', ['Search for a new roof almost anywhere in Falkirk and Anderson comes up in the top 3 on Google Maps, and first across the west and centre of town. For "roofer" and "roof repairs" it shows up across the whole town too.', 'From 25 September to 24 November 2026 the business received 9 enquiries from Google, including roof repairs, gutter repairs and a new roof.', 'The site is now seen on Google 55% more often, and it\'s climbing fast for the big searches: "roof repairs falkirk" moved from 39th to 26th, and "roughcasters falkirk" from 60th to 20th.']],
    ],
    figures: [['/case-studies/anderson-roofing-mappack.webp', 'Where Anderson shows on Google Maps for "new roof"', 'Each dot is a spot around Falkirk. The number is where Anderson appears when someone searches from there. Almost every dot is a 1, 2 or 3.']],
  },
  'rb-joinery': {
    name: 'RB Joinery', h1: '#1 For "Joiner Near Me" Across Kilmarnock In 3 Months.', url: 'https://rbjoinery.com', urlLabel: 'rbjoinery.com',
    lead: 'How a Kilmarnock joinery business went from invisible on Google Maps to ranking across the entire local area in three months.',
    image: '/Portfolio/live/rb-joinery.webp', leadsFor: 'RB Joinery',
    meta: [['Client', 'RB Joinery'], ['Location', 'Kilmarnock, Ayrshire'], ['Trade', 'Joinery & building'], ['Services', 'Website · Local SEO']],
    stats: [['5x', 'More visitors from Google'], ['3 mo', 'Unranked to area-wide'], ['#1', '"joiner near me"']],
    sections: [
      ['The Challenge', ['RB Joinery is a joinery and carpentry business serving Kilmarnock and the surrounding Ayrshire villages. Before this campaign the site barely showed up on Google: almost every point on the local rank map came back outside the top 20, with the business only visible right on its own doorstep.', 'For a trade business, that is the difference between the phone ringing and it staying silent, especially for a term like "joiner near me", which is exactly what homeowners type when they need work done now.']],
      ['The Strategy', ['Local service page SEO: dedicated pages around the joinery and carpentry services people search for locally, with "joiner near me" as the primary target, instead of one generic page trying to rank for everything.', 'Google Business Profile and map pack optimisation: categories, service areas and consistent citations rebuilt so the business showed up across Kilmarnock, not just at its exact address.', 'On-page and technical fixes: site speed, structure and SEO fundamentals cleaned up so Google could crawl and rank the site properly.']],
      ['The Results', ['Visits from Google grew 5x, and within three months RB Joinery went from nowhere on the map to ranking #1 for "joiner near me" across Kilmarnock and the surrounding villages.']],
    ],
    figures: [['/case-studies/rbjoinery-rankmap-before.png', 'Before: barely ranking', 'Almost every point came back 20+ for "joiner near me".'], ['/case-studies/rbjoinery-rankmap-after.png', 'After 3 months: area-wide coverage', 'Top-8 rankings across almost the entire grid, with #1–#3 around Kilmarnock.'], ['/case-studies/rbjoinery-gsc-graph.png', 'Visits from Google, week by week', 'Clicks and impressions trending upward alongside the rank map improvement.']],
  },
  'chris-your-man-with-a-van': {
    name: 'Your Man With A Van', h1: '700% More Visits From Google For A Local Removals Business.', url: 'https://chrisyourmanwithavan.com', urlLabel: 'chrisyourmanwithavan.com',
    lead: 'How a man-with-a-van removals business near Mauchline got 700% more visits from Google, turning them into real bookings.',
    meta: [['Client', 'Chris – Your Man With A Van'], ['Location', 'Mauchline, Ayrshire'], ['Trade', 'Removals'], ['Services', 'Local SEO']],
    stats: [['+700%', 'More visits from Google'], ['36k', 'Times seen on Google'], ['958', 'Visits from Google']],
    sections: [
      ['The Challenge', ['Chris offers removals and man-with-a-van services around Mauchline and the surrounding East Ayrshire villages. Before this campaign the site barely showed up in organic search: Search Console recorded only a trickle of clicks and impressions, week after week.', 'For a removals business that is a lot of lost jobs. The goal was to turn that trickle of organic traffic into a steady stream of real enquiries.']],
      ['The Strategy', ['Local removals keyword targeting: on-page content around the exact man-with-a-van and removals searches used across every village in the service area.', 'Extending Google Business Profile reach: an expanded service area and citations so Chris showed up across the outlying villages, not just next door.', 'Site-wide SEO fundamentals: structure, speed and on-page SEO cleaned up so every new visitor landed on a site built to convert them into a booking.']],
      ['The Results', ['Visits from Google grew 700%, to 958 visits, and the site was seen on Google 36,000 times.']],
    ],
    figures: [['/case-studies/chris-gsc-graph.png', 'Visits from Google, week by week', 'Weekly clicks and impressions climbing to 958 clicks and 36k impressions.']],
  },
} as const;
