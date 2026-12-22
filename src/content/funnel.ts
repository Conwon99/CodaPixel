// Settings for the ad funnel at /more-leads/.

// Paste a Calendly or Google Calendar appointment link here to show a live calendar on the page.
// While it is empty, the page uses its own day and time picker and sends the request to Formspree/Leadzap.
export const BOOKING_URL = '';

// Paste the Meta Pixel ID here to track page views and booked calls. Empty = no pixel loads.
export const META_PIXEL_ID = '';

// Built-in picker: times offered on every weekday, and dates that are never offered.
export const CALL_TIMES = ['10:00', '12:00', '14:00', '16:00', '18:00', '19:00'];
export const DAYS_SHOWN = 6;
export const BLOCKED_DATES = ['2026-12-24', '2026-12-25', '2026-12-28', '2026-12-31', '2027-01-01', '2027-01-04'];

// Jimbo's Leadzap enquiries by month, website forms, spam removed (taken 22 Dec 2026).
export const jimboMonths: [string, number][] = [
  ['Sep', 3], ['Oct', 2], ['Nov', 3], ['Dec', 0], ['Jan', 1], ['Feb', 0], ['Mar', 9], ['Apr', 12],
  ['May', 8], ['Jun', 24], ['Jul', 14], ['Aug', 23], ['Sep', 17], ['Oct', 15], ['Nov', 15],
];

// Leadzap totals, forms and calls, taken 22 Dec 2026.
export const results = [
  { name: 'Ayrshire Fencing Group', trade: 'Fencing, Ayrshire', image: '/Portfolio/live/ayrshire-fencing.webp', n: '92', label: 'enquiries since December 2025' },
  { name: 'EK Power Washing', trade: 'Exterior cleaning, East Kilbride', image: '/Portfolio/live/ek-power-washing.webp', n: '61', label: 'enquiries since late September' },
  { name: "Christie's Exterior Cleaning", trade: 'Gutter and roof cleaning, Midlothian', image: '/Portfolio/live/christies.webp', n: '47', label: 'enquiries since mid-September' },
];

export const included = [
  { title: 'A website that gets found', text: 'Built around your trade and your towns, so you show up on Google and in AI search. Directory listings included.' },
  { title: 'More Google reviews', text: 'An automated system asks your customers for a review, so your rating keeps growing.' },
  { title: 'Missed-call text back', text: "If you can't pick up, the caller gets a text straight away, so the job doesn't go to the next firm." },
];

export const funnelFaqs = [
  ['How long does it take?', "It takes months, not days. Jimbo's had 9 enquiries in his first six months, then 137 in the nine months after that. Other clients have moved faster."],
  ['What does it cost?', '£250 a month. That covers the website, hosting, local SEO, reviews, lead tracking and a monthly report. No long contract.'],
  ['I already have a website. Can you still help?', "Yes. We'll look at it on the call and tell you whether it's worth keeping or quicker to rebuild."],
  ['What happens on the call?', "We look at who's showing up on Google for your trade in your area, where you sit, and what it would take to get you there."],
];
