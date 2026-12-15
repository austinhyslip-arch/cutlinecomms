// Client quotes. Only add a quote after the person has approved the exact wording, and keep it word for word.
// David Hilderbrand and John Wilson approved their quotes and supplied their photos in December 2026.
// Logos come from each company's own site (heartsciences.com/logo-on-dark.png and /logo.png, and
// ferrumhealth.com's ferrum-health-logo.svg, which works on dark and light). logoWidth is the display width in pixels.
// John worked with Austin at Ferrum, where Austin was in-house, so the section heading avoids calling everyone a client.
export const testimonials = [
  {
    id: 'ferrum-health',
    name: 'John Wilson',
    title: 'Head of Marketing',
    company: 'Ferrum Health',
    companyUrl: 'https://ferrumhealth.com/',
    photo: '/images/testimonials/john-wilson.webp',
    logoOnDark: '/images/logos/ferrum-health.svg',
    logoOnLight: '/images/logos/ferrum-health.svg',
    logoWidth: 92,
    quote:
      "Austin built our communications function from nothing in nine months, and he did it while we were changing who we sell to. As we moved from radiology departments to health system leadership, he rewrote our messaging for executives and then trained our sales team to use it. Our sales cycle got shorter, and monthly MQLs went from about 10 to more than 80. ARR doubled over that stretch, and the new story was part of why. If you're a healthcare AI company whose product is ahead of its message, Austin is who I'd call.",
    short: "If you're a healthcare AI company whose product is ahead of its message, Austin is who I'd call.",
  },
  {
    id: 'heartsciences',
    name: 'David Hilderbrand',
    title: 'Chief Commercial Officer',
    company: 'HeartSciences',
    companyUrl: 'https://heartsciences.com/',
    // Public listing, confirmed in HeartSciences' SEC filings (Nasdaq Capital Market).
    listing: 'Nasdaq: HSCS',
    photo: '/images/testimonials/david-hilderbrand.webp',
    logoOnDark: '/images/logos/heartsciences-on-dark.webp',
    logoOnLight: '/images/logos/heartsciences.webp',
    logoWidth: 150,
    quote:
      'Austin handled our external communications, starting with a new website he built and wrote the messaging for. He then wrote our press releases and blog posts from that same story, and he kept our social media saying it too. He took the time to really understand our technology, then explained it in a way our buyers got right away. We reviewed at a few key points and he handled the rest. For the first time, everything we put out sounded like one company.',
    short: 'For the first time, everything we put out sounded like one company.',
  },
];

export const testimonial = (id) => testimonials.find((t) => t.id === id);
