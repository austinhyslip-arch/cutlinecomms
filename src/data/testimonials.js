// Client quotes. Only add a quote after the person has approved the exact wording, and keep it word for word.
// David Hilderbrand approved his quote and supplied his photo in December 2026.
// Logos come from each company's own site (heartsciences.com/logo-on-dark.png and /logo.png), resized for the web.
export const testimonials = [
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
    quote:
      'Austin handled our external communications, starting with a new website he built and wrote the messaging for. He then wrote our press releases and blog posts from that same story, and he kept our social media saying it too. He took the time to really understand our technology, then explained it in a way our buyers got right away. We reviewed at a few key points and he handled the rest. For the first time, everything we put out sounded like one company.',
    short: 'For the first time, everything we put out sounded like one company.',
  },
];

export const testimonial = (id) => testimonials.find((t) => t.id === id);
