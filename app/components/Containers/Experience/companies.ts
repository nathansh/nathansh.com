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
      { name: '1Password', note: 'extension and desktop · React' },
      { name: 'GetYourGuide', note: 'marketplace · Berlin' },
      { name: 'Highspot', note: 'React migration from Ember' },
      { name: 'Lightspeed Commerce', note: 'merchant features · Next.js' },
      { name: 'Thinkific', note: 'staff engineer, design systems' },
      { name: 'Aplos', note: 'nonprofit accounting' },
      { name: 'MEC', note: 'ecommerce · led frontend' },
      { name: 'reteach', note: 'learning platform · current' },
    ],
  },
  {
    title: 'Agency & studio',
    companies: [
      { name: 'Carter Hales Design Lab', note: 'led a small web team' },
      { name: 'Domain7', note: 'WordPress, Drupal, boilerplates' },
      { name: 'LiFT Studios', note: 'interaction design agency' },
      { name: 'Invoke', note: 'contract · digital agency' },
    ],
  },
];
