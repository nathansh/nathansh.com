export type Company = {
  name: string;
  note: string;
};

export type CompanyGroup = {
  title: string;
  companies: Company[];
};

// Deliberately undated. Notes follow the resume and LinkedIn where they cover the role.
export const companyGroups: CompanyGroup[] = [
  {
    title: 'Product & SaaS',
    companies: [
      { name: '1Password', note: 'browser extension · desktop app' },
      { name: 'GetYourGuide', note: 'travel marketplace · Berlin' },
      { name: 'Highspot', note: 'sales enablement · Ember to React' },
      {
        name: 'Lightspeed Commerce',
        note: 'commerce platform · merchant features',
      },
      { name: 'Thinkific', note: 'online courses · design systems' },
      { name: 'Aplos', note: 'nonprofit accounting · donations' },
      { name: 'MEC', note: 'outdoor retail · led frontend' },
      { name: 'reteach', note: 'learning platform · current' },
    ],
  },
  {
    title: 'Agency & studio',
    companies: [
      {
        name: 'Carter Hales Design Lab',
        note: 'design agency · led a small web team',
      },
      { name: 'Domain7', note: 'agency · WordPress, Drupal' },
      { name: 'LiFT Studios', note: 'interaction design · Drupal, jQuery' },
      { name: 'Invoke', note: 'digital agency · Vue, contract' },
    ],
  },
];
