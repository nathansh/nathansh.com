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
  // the job title, from the résumé
  title: string;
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

// Deliberately undated, but each group runs newest first by when the work happened. Titles
// follow the résumé.
export const companyGroups: CompanyGroup[] = [
  {
    title: 'Product & SaaS',
    companies: [
      {
        name: 'reteach',
        logo: logo('reteach', 338.5, 90),
        title: 'senior frontend engineer',
        current: true,
      },
      {
        name: 'Lightspeed Commerce',
        logo: logo('lightspeed', 130, 29.89),
        title: 'senior software developer',
      },
      {
        name: 'Aplos',
        logo: logo('aplos', 253.78, 67.96),
        title: 'senior frontend engineer',
      },
      {
        name: 'Highspot',
        logo: logo('highspot', 208.6, 45.4),
        title: 'senior frontend developer',
      },
      {
        name: '1Password',
        logo: logo('1password', 906.19, 173.59),
        title: 'senior frontend developer',
      },
      {
        name: 'Thinkific',
        logo: logo('thinkific', 461.01, 52.21),
        title: 'staff engineer, design systems',
      },
      {
        name: 'MEC',
        logo: logo('mec-mark', 46.5, 61.9, 24),
        title: 'senior frontend developer',
      },
    ],
  },
  {
    title: 'Agency & studio',
    companies: [
      {
        name: 'Invoke',
        logo: logo('invoke', 859.5, 148.7),
        title: 'contract developer',
      },
      {
        name: 'Carter Hales Design Lab',
        logo: logo('chdl', 329.5, 63.2),
        title: 'senior web developer',
      },
      {
        name: 'Domain7',
        title: 'web developer',
      },
      {
        name: 'LiFT Studios',
        title: 'web developer',
      },
    ],
  },
];
