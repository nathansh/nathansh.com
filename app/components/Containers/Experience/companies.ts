export type Logo = {
  src: string;
  // the SVG's own size, which fixes its aspect ratio
  width: number;
  height: number;
  // Rendered height in px where the shared default doesn't suit the shape
  size?: number;
};

export type Company = {
  name: string;
  note: string;
  // Sits beside the name, never instead of it; each file is cropped to its artwork
  logo?: Logo;
  // The role I'm in now: the one cell that stands out from the rest
  current?: boolean;
};

const logo = (
  file: string,
  width: number,
  height: number,
  size?: number,
): Logo => ({
  src: `/logos/${file}.svg`,
  width,
  height,
  size,
});

export type CompanyGroup = {
  title: string;
  companies: Company[];
};

// Deliberately undated, but each group runs newest first by when the work happened. Notes
// follow the resume and LinkedIn where they cover the role.
export const companyGroups: CompanyGroup[] = [
  {
    title: 'Product & SaaS',
    companies: [
      {
        name: 'reteach',
        logo: logo('reteach', 338.5, 90),
        note: 'learning platform · current',
        current: true,
      },
      {
        name: 'Lightspeed Commerce',
        logo: logo('lightspeed', 130, 29.89),
        note: 'commerce platform · merchant features',
      },
      {
        name: 'Aplos',
        logo: logo('aplos', 253.78, 67.96),
        note: 'nonprofit accounting · donations',
      },
      {
        name: 'Highspot',
        logo: logo('highspot', 208.6, 45.4),
        note: 'sales enablement · Ember to React',
      },
      {
        name: '1Password',
        logo: logo('1password', 906.19, 173.59),
        note: 'browser extension · desktop app',
      },
      {
        name: 'Thinkific',
        logo: logo('thinkific', 461.01, 52.21),
        note: 'online courses · staff, design systems',
      },
      {
        name: 'MEC',
        logo: logo('mec-mark', 46.5, 61.9, 24),
        note: 'outdoor retail · led frontend, UX',
      },
    ],
  },
  {
    title: 'Agency & studio',
    companies: [
      {
        name: 'Invoke',
        logo: logo('invoke', 859.5, 148.7),
        note: 'digital agency · Vue, freelance',
      },
      {
        name: 'Carter Hales Design Lab',
        logo: logo('chdl', 329.5, 63.2),
        note: 'design agency · led team, IA, sales',
      },
      { name: 'Domain7', note: 'agency · responsive, components' },
      { name: 'LiFT Studios', note: 'interaction design · Drupal, jQuery' },
    ],
  },
];
