// Free templates. Each one renders as a page at /templates/[slug]/ and as a Word file in public/templates/.
// After changing anything here, run `npm run templates` to rebuild the Word files, then commit them.
// Each section has a heading, a short guide (how to fill it in) and the fill-in text with [brackets] for blanks.
export const templates = [
  {
    slug: 'press-release-template',
    file: 'cutline-press-release-template.docx',
    name: 'Press release template',
    title: 'Free Press Release Template (Word) | Cutline',
    description:
      'A free press release template in Word with a guide for every section, from headline to boilerplate. Written by a communications consultant with 10 years of experience.',
    h1: 'Press release',
    h1Accent: 'template.',
    lede: "The same structure I use for client releases, with a note on every section so you know what goes where. Download it, fill in the brackets and delete my notes before you send it.",
    article: 'press-release-cost',
    service: 'content',
    sections: [
      {
        heading: 'Release line',
        guide: 'Use "for immediate release" unless the news is under embargo. If it is, give the exact date and time it lifts.',
        fill: ['FOR IMMEDIATE RELEASE'],
      },
      {
        heading: 'Headline',
        guide: 'State the news in one line. If you delete every adjective and there is still a story, you have a headline. Aim for under 12 words.',
        fill: ['[Company] [does the new thing] for [who it helps]'],
      },
      {
        heading: 'Subheadline',
        guide: 'Optional. Add the one detail that makes the news matter, usually a number or a name.',
        fill: ['[The result, the scale or the customer that makes this worth reading]'],
      },
      {
        heading: 'Dateline and opening paragraph',
        guide: 'Answer what happened and why it matters in the first two sentences. Reporters often read no further, so put the news here and not in paragraph three.',
        fill: [
          '[CITY, State], [Month Day, Year]: [Company], a [short description], today announced [the news]. [One sentence on why it matters to the people it affects.]',
        ],
      },
      {
        heading: 'Context paragraph',
        guide: 'Give the problem this solves and the proof that it works. Use a real number if you have one. Skip the industry history lesson.',
        fill: ['[The problem in plain words.] [What changes because of this news.] [A specific number or result.]'],
      },
      {
        heading: 'Executive quote',
        guide: 'Write something a person would actually say out loud. "We\'re thrilled to announce" is not a quote. Give an opinion or a reason.',
        fill: ['"[Why this matters, in a sentence or two that sounds like a human]," said [Full Name], [Title] at [Company].'],
      },
      {
        heading: 'Supporting details',
        guide: 'Add what a reporter would need to write the story, like how it works and when people can get it.',
        fill: ['[How it works.] [Who can use it and when.] [Pricing or availability, if public.]'],
      },
      {
        heading: 'Customer or partner quote',
        guide: 'Optional but strong. A quote from someone outside the company carries more weight than one from inside it.',
        fill: ['"[What changed for them]," said [Full Name], [Title] at [Customer or Partner].'],
      },
      {
        heading: 'Boilerplate',
        guide: 'Three or four sentences about the company. Match the wording on your website exactly. If they disagree, fix the website first.',
        fill: ['About [Company]', '[Company] [does what] for [whom]. [One line of proof.] [Where it is based.] Learn more at [website].'],
      },
      {
        heading: 'Media contact',
        guide: 'One real person who will answer the phone or email that day.',
        fill: ['Media contact', '[Full Name]', '[Email]', '[Phone]'],
      },
      {
        heading: 'End mark',
        guide: 'Three pound signs tell editors the release is over.',
        fill: ['###'],
      },
    ],
    tips: [
      'Read the headline to someone outside your company. If they ask "so what?", rewrite it.',
      'Keep it to one page if you can. Two pages is the limit.',
      'Post it on your own website too. A release that only lives on a newswire is easy to lose.',
    ],
  },
  {
    slug: 'message-house-template',
    file: 'cutline-message-house-template.docx',
    name: 'Message house template',
    title: 'Free Message House Template (Word) | Cutline',
    description:
      'A free message house template in Word, with a guide to each part and a worked example. Get your website and your sales team saying the same thing.',
    h1: 'Message house',
    h1Accent: 'template.',
    lede: "A one-page framework that holds your core message and the proof behind it. This is the version I start every messaging project with, plus a filled-in example.",
    article: 'what-is-a-message-house',
    service: 'messaging',
    sections: [
      {
        heading: 'Who this is for',
        guide: 'Name the buyer before you write a word of message. If you sell to more than one buyer, make a separate house for each.',
        fill: ['Primary buyer: [role, at what kind of company]', 'What keeps them up at night: [their problem, in their words]'],
      },
      {
        heading: 'Core message (the roof)',
        guide: 'One sentence that says who you help and what changes for them. If a buyer remembered nothing else, this is what you would want it to be. No product words.',
        fill: ['[Company] helps [who] [get what result], [without what pain or how it is different].'],
      },
      {
        heading: 'Pillar 1',
        guide: 'The first reason to believe the core message. Each pillar should answer a different worry.',
        fill: ['Point: [the reason]', 'Proof: [a number or a result a skeptic could check]'],
      },
      {
        heading: 'Pillar 2',
        guide: 'The second reason, aimed at a different worry than pillar 1. If two pillars answer the same worry, merge them.',
        fill: ['Point: [the reason]', 'Proof: [the evidence]'],
      },
      {
        heading: 'Pillar 3',
        guide: 'Usually about risk or trust. Why is it safe to choose you?',
        fill: ['Point: [the reason]', 'Proof: [a credential or a track record]'],
      },
      {
        heading: 'Foundation',
        guide: 'The facts that do not change. Everyone in the company should use these exact words.',
        fill: ['Category: [what you are]', 'Boilerplate: [two or three sentences]', 'Words we use: [terms]', 'Words we avoid: [terms]'],
      },
    ],
    example: {
      intro: 'A filled-in example for a made-up company, Tallyline, an AI tool that helps hospital billing teams catch coding errors.',
      rows: [
        ['Core message', 'Tallyline helps hospital billing teams catch coding errors before a claim is denied, not after.'],
        ['Pillar 1, money', 'Fewer denials means cash comes in sooner. Proof: average days to payment before and after.'],
        ['Pillar 2, people', 'Coders spend their time on hard cases instead of rework. Proof: hours saved per coder per week.'],
        ['Pillar 3, trust', 'It fits the systems you already run and passes security review. Proof: supported EHRs and certifications.'],
        ['Foundation', 'Built for hospital revenue cycle teams, in the AI claims review category.'],
      ],
    },
    tips: [
      'Three pillars is the right number. People cannot hold seven in their heads.',
      'Every pillar needs proof. A pillar without proof is just a claim.',
      'Read it to a customer and a salesperson. If either one squints, fix it.',
    ],
  },
  {
    slug: 'icp-template',
    file: 'cutline-icp-template.docx',
    name: 'ICP template',
    title: 'Free ICP Template for B2B Companies (Word) | Cutline',
    description:
      'A free ideal customer profile (ICP) template in Word for B2B teams. Define the right companies, the buying group and what each person needs to hear.',
    h1: 'Ideal customer profile',
    h1Accent: 'template.',
    lede: 'An ICP should tell a sales rep exactly who to call first. This template walks through the company first, then every person who gets a vote.',
    article: 'icp-healthcare-ai',
    service: 'messaging',
    sections: [
      {
        heading: 'One-line ICP',
        guide: 'Write this last, once the rest is filled in. It should be specific enough that two people would build the same target list from it.',
        fill: ['We sell best to [type of company] with [size or range] that [key condition], when [trigger event].'],
      },
      {
        heading: 'The company',
        guide: 'Be specific. "Mid-size companies" is not an answer. Use ranges you could filter a list by.',
        fill: ['Industry and type: [ ]', 'Size (revenue, employees or beds): [ ]', 'Region: [ ]', 'Systems they already run: [ ]', 'How mature they are in this area: [ ]'],
      },
      {
        heading: 'What has to be true',
        guide: 'The conditions that make a deal work. If these are missing, the deal stalls no matter how much they like you.',
        fill: ['[Budget or funding condition]', '[Team or skills they need in place]', '[Technical or data requirement]'],
      },
      {
        heading: 'Trigger events',
        guide: 'What usually happens right before someone starts looking? Triggers tell sales when to call.',
        fill: ['[A new leader arrives]', '[A metric gets worse]', '[A regulation or deadline]', '[A funding round or merger]'],
      },
      {
        heading: 'The buying group',
        guide: 'List everyone who signs the deal or can block it. For each one, write what they care about and what they need to see from you.',
        table: {
          head: ['Role', 'Their part in the deal', 'What they care about', 'What they need to see', 'Likely objection'],
          rows: 4,
        },
      },
      {
        heading: 'Why us, and why not wait',
        guide: 'Your real competitor is often doing nothing, or waiting for a vendor they already have. Answer both directly.',
        fill: ['Why us instead of the alternatives: [ ]', 'Why now instead of waiting: [ ]'],
      },
      {
        heading: 'Disqualifiers',
        guide: 'Who looks like a fit but is not? Writing this down saves your sales team months.',
        fill: ['[A company type or condition that means no]', '[Another one]'],
      },
      {
        heading: 'Best-fit customers today',
        guide: 'Name three to five current customers who fit best. What did they have in common before they bought?',
        fill: ['[Customer]: [what made them a fit]', '[Customer]: [what made them a fit]'],
      },
    ],
    tips: [
      'If you cannot name who signs the deal, start there. That gap is where most deals die.',
      'Build it from real customer conversations, not from who you wish would buy.',
      'Revisit it every six months, or any time you change who you sell to.',
    ],
  },
];
