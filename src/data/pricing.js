// Published prices. Austin approved these in December 2026. All prices are "starting at", in USD.
// These numbers also feed structured data, the FAQ and llms.txt. Change them here and update llms.txt to match.
export const rates = {
  hourly: 200,
  rush: 25, // percent
};

export const pricing = [
  {
    id: 'strategy',
    question: 'How much does messaging and positioning work cost?',
    title: 'Messaging, ICP and brand',
    service: 'messaging',
    items: [
      {
        id: 'icp',
        name: 'ICP work',
        price: 3500,
        turnaround: '2 weeks',
        body: 'Interviews and research to define who buys, who decides and what each of them needs to hear.',
      },
      {
        id: 'message-house',
        name: 'Message house',
        price: 4000,
        turnaround: '2 weeks',
        body: 'Your core message, the pillars under it and the proof points for each, in one document the whole team can use.',
      },
      {
        id: 'messaging-sprint',
        name: 'Messaging sprint',
        price: 6500,
        turnaround: '3 weeks',
        featured: 'Best value',
        body: 'ICP work, a message house and new homepage copy, done together. Saves $3,000 against buying them separately.',
      },
      {
        id: 'brand-story',
        name: 'Brand story and voice',
        price: 5000,
        turnaround: '3 weeks',
        body: 'Your brand story, a voice and tone guide with examples, plus company boilerplate and leadership bios.',
      },
    ],
  },
  {
    id: 'websites',
    question: 'How much does a website cost?',
    title: 'Websites',
    service: 'websites',
    items: [
      {
        id: 'homepage-refresh',
        name: 'Homepage messaging refresh',
        price: 2000,
        turnaround: '1 to 2 weeks',
        body: 'New messaging and copy for your homepage, ready to drop into your current site.',
      },
      {
        id: 'site-remessage',
        name: 'Website re-message',
        price: 4500,
        turnaround: '3 to 4 weeks',
        body: 'New messaging and copy for up to 5 pages of your current site. Your developer or I can put it in.',
      },
      {
        id: 'site-rebuild',
        name: 'Website rebuild',
        price: 8000,
        turnaround: '4 to 6 weeks',
        body: 'Keep your brand and content, get a new custom-built site of up to 6 pages with sharper messaging.',
      },
      {
        id: 'site-new',
        name: 'New website with messaging',
        price: 11000,
        turnaround: '6 to 8 weeks',
        featured: 'Most complete',
        body: 'A site built from scratch with the messaging written in. Up to 6 pages. You review at a few key points and I handle the rest.',
      },
      {
        id: 'extra-page',
        name: 'Each extra page',
        price: 750,
        turnaround: 'Added to the project',
        body: 'Copy and build for each page past the first 6.',
      },
      {
        id: 'care-plan',
        name: 'Website care plan',
        price: 350,
        unit: 'month',
        turnaround: 'Ongoing',
        body: 'Small updates, new copy and fixes after launch so the site stays current.',
      },
    ],
  },
  {
    id: 'writing',
    question: 'How much does writing cost?',
    title: 'Content and executive writing',
    service: 'content',
    items: [
      {
        id: 'press-release',
        name: 'Press release',
        price: 750,
        turnaround: '3 business days',
        body: 'Written and edited, ready for you to send, or I can send it for you. No media pitching.',
      },
      {
        id: 'wire-distribution',
        name: 'Newswire distribution',
        price: 200,
        turnaround: 'Add-on to a press release',
        body: "I send your finished release through the wire you pick, like PR Newswire or Business Wire. The wire's own fee is passed through at cost.",
      },
      {
        id: 'media-kit',
        name: 'Media kit',
        price: 2000,
        turnaround: '2 weeks',
        body: 'Company boilerplate, leadership bios, a fact sheet and a company FAQ.',
      },
      {
        id: 'launch-kit',
        name: 'Launch writing kit',
        price: 2500,
        turnaround: '2 weeks',
        featured: 'Popular for launches',
        body: 'A press release, a blog post, 4 LinkedIn posts and a website announcement, all telling the same story.',
      },
      {
        id: 'blog-post',
        name: 'Blog post',
        price: 800,
        turnaround: '1 week',
        body: '1,000 to 1,500 words, including a short interview with your expert.',
      },
      {
        id: 'exec-article',
        name: 'Ghostwritten executive article or op-ed',
        price: 1200,
        turnaround: '1 to 2 weeks',
        body: "Written in your executive's real voice after an interview. Writing only, no pitching.",
      },
      {
        id: 'linkedin-post',
        name: 'LinkedIn post or carousel',
        price: 200,
        turnaround: 'Within a week',
        body: 'Or 8 posts a month for $1,400.',
      },
      {
        id: 'case-study',
        name: 'Case study or customer story',
        price: 1400,
        turnaround: '2 weeks',
        body: 'Customer interview, draft and edits, ready for your site and sales team.',
      },
    ],
  },
  {
    id: 'sales',
    question: 'How much do sales materials cost?',
    title: 'Sales enablement',
    service: 'enablement',
    items: [
      {
        id: 'one-pager',
        name: 'One-pager or sales sheet',
        price: 800,
        turnaround: '1 week',
        body: 'One page that explains what you do and why it matters, for a specific buyer.',
      },
      {
        id: 'pitch-deck',
        name: 'Pitch deck story and copy',
        price: 3500,
        turnaround: '2 weeks',
        body: 'The story arc and the words on every slide, for sales or fundraising.',
      },
      {
        id: 'sales-workshop',
        name: 'Sales messaging workshop',
        price: 3500,
        turnaround: 'Half day, scheduled with you',
        body: 'A working session that gets your sales team telling the same story, with materials to keep.',
      },
      {
        id: 'conference',
        name: 'Conference package',
        price: 4000,
        turnaround: 'Starts 3 weeks before the show',
        body: 'Messaging and materials for one industry show.',
      },
    ],
  },
  {
    id: 'ongoing',
    question: 'How much does ongoing communications support cost?',
    title: 'Ongoing support',
    service: null,
    items: [
      {
        id: 'content-retainer',
        name: 'Content retainer',
        price: 3500,
        unit: 'month',
        turnaround: 'Monthly',
        body: '2 blog posts, 8 LinkedIn posts and 1 newsletter each month. 3-month minimum.',
      },
      {
        id: 'fractional',
        name: 'Fractional head of communications',
        price: 8000,
        unit: 'month',
        turnaround: 'Monthly',
        featured: 'For growing teams',
        body: 'I own your messaging and communications part-time, without you making a full-time hire. 3-month minimum.',
      },
    ],
  },
];

export const money = (n) => `$${n.toLocaleString('en-US')}`;
export const priceLabel = (item) => `${money(item.price)}${item.unit ? `/${item.unit}` : ''}`;
