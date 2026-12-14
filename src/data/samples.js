// Work samples for the Work page. Titles, dates, outlets and quotes were checked against the live pages.
// Items with url: null are hidden until a working link is added.
export const sampleGroups = [
  {
    id: 'websites',
    title: 'Websites',
    intro: 'Sites I built from scratch and wrote the messaging for.',
    items: [
      {
        kind: 'Website build and messaging',
        outlet: 'Ferrum Health',
        title: 'ferrumhealth.com',
        body: 'Ferrum helps health systems govern clinical AI and prove it works on their own patients. I wrote the messaging for health system leaders and built the site.',
        image: '/images/work/ferrum-site.webp', // screenshot of the live site, taken Dec 2026
        url: 'https://ferrumhealth.com/',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
      },
      {
        kind: 'Website build and messaging',
        outlet: 'HeartSciences',
        title: 'heartsciences.com',
        body: 'HeartSciences makes ECG management software for cardiology teams. I wrote the messaging and built the site.',
        image: '/images/work/heartsciences-site.webp', // screenshot of the live site, taken Dec 2026
        url: 'https://heartsciences.com/',
        industry: 'healthcare-ai',
      },
      {
        kind: 'Website build and messaging',
        outlet: 'Vinestops',
        title: 'vinestops.com',
        body: 'Vinestops helps people find and buy food from local growers and makers. I wrote the messaging and built the site.',
        image: '/images/work/vinestops-site.webp', // screenshot of the live site, taken Dec 2026
        url: 'https://vinestops.com/',
      },
    ],
  },
  {
    id: 'writing',
    title: 'Writing and social',
    intro: 'Ghostwritten pieces and social content from my time at Ferrum Health.',
    items: [
      {
        featured: true,
        tag: 'Top performer',
        kind: 'Ghostwritten article',
        outlet: 'LinkedIn, Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        date: 'June 2026',
        title: 'Three conferences and a podcast sent me into a spiral',
        body:
          "I ghostwrote this for our Director of Operations after she came back from three conferences in one month. The goal was to find her real voice and opinions instead of writing something polished and safe. It did better than anything else I published at Ferrum.",
        quote: 'Having a dashboard is not governance.',
        url: 'https://www.linkedin.com/pulse/three-conferences-podcast-sent-me-spiral-ferrumhealth-yinbf/',
      },
      {
        kind: 'Ghostwritten article',
        outlet: 'LinkedIn, Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        title: 'The Agentic AI Blindspot: What the Joint Cyber Guidance Means for Health Systems',
        body:
          'Written for two technical experts on a dense regulatory topic. It was timed to drive registration for a live webinar.',
        url: 'https://www.linkedin.com/posts/ferrumhealth_six-cybersecurity-agencies-from-the-five-activity-7460674879638474752-ECSh/',
      },
      {
        kind: 'Video',
        outlet: 'Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        title: 'Webinar promo video',
        body: 'I came up with the idea and wrote the script, then shot and edited it myself to promote the webinar above.',
        url: null, // TODO: the link in the portfolio PDF pointed at the "spiral" article. Add the real video link.
      },
      {
        kind: 'LinkedIn carousel',
        outlet: 'LinkedIn, Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        title: "Most health systems don't know if their AI is working.",
        body: 'A carousel built to pull readers into a longer post.',
        quote: "The health systems pulling ahead aren't the ones with the most tools.",
        url: 'https://www.linkedin.com/posts/ferrumhealth_most-health-systems-dont-know-if-their-ai-activity-7462866843234451456-p0if/',
      },
    ],
  },
  {
    id: 'releases',
    title: 'Press releases',
    intro: 'Announcements I wrote and ran at Ferrum Health.',
    items: [
      {
        kind: 'Press release',
        outlet: 'Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        title: 'Ferrum Health and Lumexa Imaging partner for access to innovation in clinical AI',
        url: 'https://www.ferrumhealth.com/resources/ferrum-and-lumexa-imaging-partner-for-access-to-innovation-in-clinical-ai-2',
      },
      {
        kind: 'Press release',
        outlet: 'Ferrum Health',
        company: 'ferrum-health',
        industry: 'healthcare-ai',
        date: 'April 2026',
        title: 'Ferrum Health launches AI Governance Suite in AWS Marketplace',
        url: 'https://www.ferrumhealth.com/resources/ferrum-health-launches-ai-governance-suite-in-aws-marketplace',
      },
    ],
  },
  {
    id: 'coverage',
    title: 'Press coverage',
    intro: 'Coverage I landed for Feedzai.',
    items: [
      {
        kind: 'Product launch coverage',
        outlet: 'The Fintech Times',
        company: 'feedzai',
        industry: 'fintech',
        date: 'March 2025',
        title: 'Feedzai unveils new AI fraud prevention agent turning customers into active defenders against scams',
        body: "Coverage of Feedzai's ScamAlert launch, with commentary from the company's co-founder and CEO.",
        url: 'https://thefintechtimes.com/feedzai-unveils-new-ai-fraud-prevention-agent-turning-customers-into-active-defenders-against-scams/',
      },
      {
        kind: 'Executive byline',
        outlet: 'American Banker',
        company: 'feedzai',
        industry: 'fintech',
        date: 'December 2024',
        title: '2025 will be a watershed year when it comes to fighting fraud',
        body: "An op-ed in American Banker's BankThink section, bylined by Feedzai's fraud and identity expert.",
        quote: "In 2025, we'll reach a turning point.",
        url: 'https://www.americanbanker.com/opinion/2025-will-be-a-watershed-year-when-it-comes-to-fighting-fraud',
      },
      {
        kind: 'National coverage',
        outlet: 'USA Today',
        company: 'feedzai',
        industry: 'fintech',
        date: 'November 2024',
        title: 'How scammers target holiday shoppers', // TODO: swap in the exact USA Today headline
        url: 'https://www.usatoday.com/story/money/2024/11/22/scammers-holiday-shopping-consumer-protection/76337807007/',
      },
    ],
  },
];
