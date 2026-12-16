// Services, used on the homepage list, the services page and each page under /services/[slug]/.
// pricingIds point at items in pricing.js, so prices only live in one place.
// Every "proof" line comes from Austin's resume or work he has confirmed. Don't add numbers that aren't there.
// Austin does not offer media pitching. Press releases are writing, plus optional newswire distribution.
// costsHeading is the H2 over each page's prices. extra is an optional section shown after "What you get."
// Its paragraphs are trusted HTML, so links can go inside them.
export const services = [
  {
    id: 'messaging',
    slug: 'messaging-and-positioning',
    pageTitle: 'Brand Positioning Consultant and Messaging | Cutline',
    costsHeading: 'What messaging and positioning work costs.',
    extra: {
      heading: 'Value proposition and positioning statement.',
      paragraphs: [
        'Messaging work gives you two short pieces of writing that people often mix up. They come out of the ICP work, and they sit at the top of your message house.',
        "Your value proposition is written for the buyer. It says what changes for them when they pick you, in words they'd use themselves. It's what goes on your homepage and into the first minute of a sales call.",
        "Your positioning statement is written for your team. It names who you're for and what makes you different from the other options they're weighing. Customers never see it, but it's what everyone checks their work against.",
        'Getting those two right is most of what brand positioning means in practice. If you want to see how they fit with everything else, here is <a href="/insights/what-is-a-message-house/">how a message house works</a>.',
        'If you want to start on your own first, you can <a href="/templates/cutline-message-house-template.docx">download the message house template</a> and fill it in. The <a href="/templates/icp-template/">ideal customer profile template</a> is a good place to begin, since the message house builds on it, and you can <a href="/templates/cutline-icp-template.docx">download it as a Word file</a> too.',
      ],
    },
    description:
      'Messaging and positioning for AI companies in healthcare and finance. ICP work starts at $3,500 and a message house at $4,000.',
    h1: 'Positioning and messaging consultant for healthcare and fintech',
    h1Accent: 'companies.',
    pricingIds: ['icp', 'message-house', 'messaging-sprint'],
    samples: [],
    caseSlug: 'ferrum-health',
    testimonials: ['ferrum-health'],
    faq: [
      {
        q: 'What is a message house?',
        a: 'A message house is a one-page framework that holds your core message at the top, the three or four pillars that support it and the proof points under each pillar. It keeps your website and your sales team saying the same thing. A message house from Cutline starts at $4,000.',
      },
      {
        q: 'What is ICP work?',
        a: "ICP stands for ideal customer profile. It's the work of figuring out who buys from you and who makes the final call. Then you work out what each of them needs to hear. Good messaging starts here, because you can't write for everyone at once. ICP work starts at $3,500.",
      },
      {
        q: 'How long does messaging work take?',
        a: 'ICP work and a message house each take about 2 weeks. The messaging sprint covers both, plus new homepage copy, in about 3 weeks. Most of that time goes to talking with your team and reading what your customers say.',
      },
      {
        q: 'Should we fix our messaging before we redo our website?',
        a: "Usually, yes. A new website built on a message that isn't settled tends to get rewritten within a year. If you need both, the messaging sprint gets the message right and writes your homepage from it, so the rest of the site has something solid to build on.",
      },
    ],
    num: '01',
    title: 'Messaging and positioning',
    from: 'From $3,500',
    intro:
      "Most companies with a strong product have a messaging problem, not a product problem. We start with who you're really selling to, then build the message house that everything else comes from. When we're done, your website and your sales team say the same thing.",
    includes: [
      'ICP work: who buys, who decides and what they need to hear',
      'A message house with your core message and proof points',
      'Positioning against the alternatives your buyers consider',
      'Messaging for new audiences or a new market',
    ],
    proof:
      'At Ferrum Health I helped move the message away from radiology department buyers and toward health system executives. ARR doubled over that stretch, and the new story was part of why.',
  },
  {
    id: 'brand',
    slug: 'brand-storytelling',
    pageTitle: 'Brand Messaging and Storytelling Consultant | Cutline',
    costsHeading: 'What brand storytelling work costs.',
    description:
      'Brand story and voice work for healthcare and fintech companies. A written brand story and a voice guide your team can use, from $5,000.',
    h1: 'Brand storytelling your whole team can',
    h1Accent: 'use.',
    pricingIds: ['brand-story'],
    samples: [],
    caseSlug: null,
    faq: [
      {
        q: "What's the difference between messaging and a brand story?",
        a: "Messaging is what you say to a specific buyer to show why you're the right choice. A brand story is the bigger picture of who you are and why the company exists. The two should agree, and if you only have budget for one, I'd usually start with messaging.",
      },
      {
        q: "What's in a voice and tone guide?",
        a: 'It describes how your company sounds in writing, with before and after examples from your own materials. The goal is that anyone on your team can write a post or an email that sounds like the company.',
      },
      {
        q: 'How much does brand story work cost?',
        a: 'Brand story and voice work starts at $5,000 and takes about 3 weeks. Along with the story and the voice guide, you get company boilerplate and leadership bios.',
      },
    ],
    num: '02',
    title: 'Brand story and voice',
    from: 'From $5,000',
    intro:
      "Brand messaging starts with the story people repeat about you. I help you find that story and give it a voice your whole team can use, whether they're writing a LinkedIn post or a board update.",
    includes: [
      'Your brand story, written down',
      'Voice and tone guide with real examples',
      'Company boilerplate and leadership bios',
      'Founder and executive stories that show up the same everywhere',
    ],
    proof:
      'I spent four years as a TV anchor and reporter before moving into communications. Finding the story and telling it plainly is the part of this work I know best.',
  },
  {
    id: 'websites',
    slug: 'websites',
    pageTitle: 'Website Copywriting and Custom Websites | Cutline',
    costsHeading: 'What a website costs.',
    description:
      'Custom websites with the messaging written in, for healthcare and fintech companies. Rebuilds start at $8,000 and new sites at $11,000.',
    h1: 'Website copywriting and a custom site, built',
    h1Accent: 'together.',
    pricingIds: ['homepage-refresh', 'site-remessage', 'site-rebuild', 'site-new', 'extra-page', 'care-plan'],
    samples: ['websites'],
    testimonials: ['heartsciences'],
    caseSlug: 'ferrum-health',
    faq: [
      {
        q: 'How much does a website rebuild cost compared to a new site?',
        a: 'Re-messaging your current site starts at $4,500 for up to 5 pages. A rebuild that keeps your brand and content starts at $8,000. A new site built from scratch with the messaging written in starts at $11,000 for up to 6 pages.',
      },
      {
        q: 'Do you use WordPress or a template?',
        a: "No. I build each site with hand-written code, which keeps it fast and makes it look like your company instead of a theme. If you'd rather stay on your current platform, I can write the messaging and copy for your developer to put in.",
      },
      {
        q: 'How much of my time does a website take?',
        a: 'Not much. I handle the writing and the build. You review at a few key points, starting with the messaging and ending with the finished site before it goes live.',
      },
      {
        q: 'What happens after launch?',
        a: "You get a clean handoff so the site is yours. If you'd rather not deal with updates, the website care plan covers small changes and fixes for $350 a month.",
      },
    ],
    num: '03',
    title: 'Websites',
    from: 'From $2,000',
    intro:
      "Your website is usually where a buyer decides whether they get it. I write the messaging and build the site myself with custom code, not a template. You review at a few key points and I handle the rest.",
    includes: [
      'Messaging and copy for every page',
      'A custom site built with hand-written HTML and CSS',
      'Pages that load fast and work well on phones',
      'Review rounds at the key points, and I handle the rest',
      'Launch support and a clean handoff',
    ],
    proof:
      'I built and wrote the messaging for the Ferrum Health website, and for HeartSciences, a Nasdaq-listed medical technology company. I did the same for Vinestops, a local food marketplace.',
  },
  {
    id: 'content',
    slug: 'content-writing',
    pageTitle: 'Content and Executive Writing | Cutline Communications',
    costsHeading: 'What content and executive writing costs.',
    extra: {
      heading: 'Writing your own release first?',
      paragraphs: [
        'Plenty of people write the first draft themselves, and that is fine. My <a href="/templates/cutline-press-release-template.docx">press release template</a> is free to download and has a note on every section, so you can see what each part is for.',
        'If you want a second pair of eyes or would rather hand it off, that is what the writing is for. I also wrote about <a href="/insights/press-release-cost/">what a press release costs</a> and what you get at each price.',
      ],
    },
    description:
      'Ghostwritten executive articles and blog posts for healthcare and fintech companies, plus press releases. Press releases start at $750.',
    h1: 'Content and executive writing that sounds like',
    h1Accent: 'you.',
    pricingIds: ['press-release', 'wire-distribution', 'media-kit', 'launch-kit', 'blog-post', 'exec-article', 'linkedin-post', 'case-study', 'content-retainer'],
    samples: ['writing', 'releases'],
    testimonials: ['heartsciences'],
    caseSlug: 'ferrum-health',
    faq: [
      {
        q: 'How much does a press release cost?',
        a: "A press release from Cutline starts at $750 and takes about 3 business days. That covers the writing and edits. If you want me to send it through a newswire like PR Newswire or Business Wire, that's $200 more plus the wire's own fee at cost. I don't do media pitching. For a bigger announcement, the launch writing kit at $2,500 adds a blog post, 4 LinkedIn posts and a website announcement.",
      },
      {
        q: 'How much does a blog post or ghostwritten article cost?',
        a: 'A blog post starts at $800 and a ghostwritten executive article or op-ed starts at $1,200. LinkedIn posts are $200 each, or 8 a month for $1,400.',
      },
      {
        q: 'How does ghostwriting work?',
        a: "I start with a short interview with your executive, then write the piece in their voice. They review it and we go back and forth until it sounds like something they'd say. Their name goes on it.",
      },
      {
        q: 'Do you pitch reporters?',
        a: "No. I write the press releases and executive articles, and your team or agency handles outreach. I've managed agency partners before, so I'm happy to work alongside yours.",
      },
    ],
    num: '04',
    title: 'Content and executive writing',
    from: 'From $200',
    intro:
      "Once the message is clear, content is how people actually hear it. I write blog posts and executive articles, plus the releases and LinkedIn posts that keep a company visible. For press, I write the release and your team or agency handles outreach.",
    includes: [
      'Blog posts and customer stories',
      'Ghostwritten executive articles and op-eds',
      'LinkedIn posts and carousels',
      'Press releases and media kits',
      'Newsletters and webinar content',
    ],
    proof:
      'At Ferrum I started the blog from zero and grew it to 1,500 followers. A ghostwritten piece I wrote there outperformed everything else we published. At HeartSciences I wrote the press releases and blog posts.',
  },
  {
    id: 'enablement',
    slug: 'sales-enablement',
    pageTitle: 'Sales Enablement Consultant | Cutline Communications',
    costsHeading: 'What sales enablement work costs.',
    extra: {
      heading: 'Start with who you are selling to.',
      paragraphs: [
        'Sales materials work best when everyone agrees on the buyer. If your team describes the customer three different ways, the deck and the one-pager will end up doing the same.',
        'If you want to get that down on paper first, you can <a href="/templates/cutline-icp-template.docx">download the ideal customer profile template</a> with a table for the people in the buying group and what each of them needs to hear.',
      ],
    },
    description:
      'Pitch decks and one-pagers for healthcare and fintech sales teams, plus workshops that help reps use the new story. One-pagers start at $800.',
    h1: 'Sales enablement content that tells one',
    h1Accent: 'story.',
    pricingIds: ['one-pager', 'pitch-deck', 'sales-workshop', 'conference'],
    testimonials: ['ferrum-health'],
    samples: [],
    caseSlug: 'ferrum-health',
    faq: [
      {
        q: 'What is sales enablement?',
        a: "It's everything that helps your sales team sell, from the pitch deck to the way reps explain what you do on a call. My part of a sales enablement strategy is the story and the words, then the coaching that helps the team use them.",
      },
      {
        q: 'Do you design the pitch deck?',
        a: 'I write the story arc and the words on every slide. Your designer or your existing deck template handles the look.',
      },
      {
        q: 'How much does a pitch deck cost?',
        a: 'Pitch deck story and copy starts at $3,500 and takes about 2 weeks. It works for a sales deck or a fundraising deck.',
      },
      {
        q: 'What happens in a sales messaging workshop?',
        a: "It's a half-day working session with your sales team. We go through the message together and practice using it, and the team keeps the materials. Workshops start at $3,500.",
      },
    ],
    num: '05',
    title: 'Sales enablement',
    from: 'From $800',
    intro:
      'Messaging only works if sales is telling the same story. I build the sales enablement content and then help the team get comfortable using it.',
    includes: [
      'Pitch deck story and copy',
      'One-pagers and executive briefings',
      'Sales messaging workshops and coaching',
      'Conference messaging and materials',
    ],
    proof:
      'I built training and ongoing coaching for a team of four sales directors at Ferrum. The sales cycle got shorter, and our conference materials ended up in every active deal.',
  },
];
