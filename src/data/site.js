// One place for contact details and navigation. Change the email here and it updates everywhere.
export const site = {
  name: 'Cutline Communications',
  short: 'Cutline',
  owner: 'Austin Hyslip',
  email: 'austin@cutlinecomms.com',
  linkedin: 'https://www.linkedin.com/in/austin-hyslip',
  // Cutline's company page. The personal profile above is Austin's.
  linkedinCompany: 'https://www.linkedin.com/company/cutline-comms',
  // Directory profiles. Only Austin's own listings: the plain "cutline-communications" pages on
  // Clutch and Crunchbase belong to an unrelated company, so never link those.
  clutch: 'https://clutch.co/profile/cutline-communications-0',
  crunchbase: 'https://www.crunchbase.com/organization/cutline-communications-llc',
  contra: 'https://contra.com/austin_hyslip_kje67lf5',
  location: 'Remote, based in the U.S.',
  // Google Calendar booking page. `url` is the public link (used when JavaScript is off or the pop-up can't load).
  // `embed` is the same page in Google's embeddable form, shown inside the site's own pop-up.
  booking: {
    url: 'https://calendar.app.google/YoCneR5wxNbqrgLX6',
    embed:
      'https://calendar.google.com/calendar/appointments/schedules/AcZssZ1NYpNweuuMjcO6jhjaGY0ALZepStyPPL1DyOErKaFVj31gfbIsx72dBfmkv3I8d9KkeqtqQ0xX?gv=true',
    minutes: 30,
  },
};

export const nav = [
  { href: '/services/', label: 'Services' },
  { href: '/work/', label: 'Work' },
  { href: '/pricing/', label: 'Pricing' },
  { href: '/insights/', label: 'Insights' },
  { href: '/about/', label: 'About' },
];
