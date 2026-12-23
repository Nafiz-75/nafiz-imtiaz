// Every public word and link. Contact details come from the owner's résumé.
export const site = {
  name: 'Nafiz Imtiaz',
  email: 'nafiz5627@gmail.com',
  linkedin: 'https://www.linkedin.com/in/nafiz-imtiaz-70715b33b/',
  github: 'https://github.com/Nafiz-75',
  designPortfolio: 'https://nafiz-75.github.io/Nafiz-Imtiaz-Portfolio/',
  // Put an analyst résumé PDF in public/ and set its file name to show "Download CV".
  cv: null,
}

export const hero = {
  headline: ['Data Analytics &', 'Business Intelligence'],
  intro:
    'I’m Nafiz Imtiaz, a CSE graduate and UI/UX designer in travel technology. I’ve learned Power BI and Tableau. I’m building analytics projects around the decisions teams make every day, from investigating missed sales targets to understanding hotel cancellations.',
  views: [
    { id: 'sales', label: 'Sales', note: 'Aligned bars with a target marker' },
    { id: 'cancellations', label: 'Cancellations', note: 'Calendar grouped by lead time' },
    { id: 'reporting', label: 'Reporting', note: 'A grid with highlighted exceptions' },
    { id: 'inventory', label: 'Inventory', note: 'Stock levels with a reorder line' },
  ],
}

export const about =
  'I graduated from Daffodil International University with a B.Sc. in Computer Science and Engineering. At ObakNil, I’ve worked on hotel booking experiences and administrative dashboards. Designing those screens made me curious about the decisions behind them. Which numbers help a manager spot a problem? What can booking data tell us about cancellations?'

export const experience = {
  role: 'UI/UX Designer',
  org: 'ObakNil',
  dates: 'April 2026 – Present',
  text: 'At ObakNil, I designed hotel booking journeys and administrative dashboards. I worked with developers to translate business requirements into user flows and interactive prototypes. That experience led me to ask how booking data could help teams understand cancellations.',
  path: [
    { title: 'Design the journey', text: 'Hotel booking flows from search to checkout.' },
    { title: 'Design the dashboards', text: 'Administrative screens that operations teams work from.' },
    { title: 'Ask the data question', text: 'How could booking data help teams understand cancellations?' },
  ],
}

export const training = {
  issuer: 'Ostad',
  title: 'Data Analytics Job Ready Program',
  batch: 'Batch 6',
  certificates: [
    { name: 'Certificate of Completion', id: 'C32519' },
    { name: 'Certificate of Assessment', id: 'A32518' },
  ],
}

// Tools listed here move to their project link once a published case study uses them.
export const learned = [
  { name: 'Power BI', icon: 'bars', tint: '#E0A100' },
  { name: 'Tableau', icon: 'cross', tint: '#164BC5' },
]
