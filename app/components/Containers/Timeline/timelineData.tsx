import type { IconType } from 'react-icons';
import {
  SiAdobedreamweaver,
  SiAngular,
  SiBabel,
  SiBootstrap,
  SiBower,
  SiCss3,
  SiDrupal,
  SiFigma,
  SiGit,
  SiGraphql,
  SiGrunt,
  SiHtml5,
  SiJasmine,
  SiJavascript,
  SiJest,
  SiJquery,
  SiLess,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPerl,
  SiPhp,
  SiReact,
  SiRedux,
  SiSass,
  SiStorybook,
  SiSubversion,
  SiSupabase,
  SiTypescript,
  SiVercel,
  SiVuedotjs,
  SiWebpack,
  SiWordpress,
} from 'react-icons/si';
import {
  LuBraces,
  LuCodeXml,
  LuCompass,
  LuFileImage,
  LuFlaskConical,
  LuTestTube,
} from 'react-icons/lu';

import {
  FlashIcon,
  SiClaudecode,
  SiCursor,
  SiModelcontextprotocol,
} from '@/components/UI/BrandIcons';

import { toolGroups } from '@/components/Containers/Tools/toolsData';

// The timeline reuses the Stack section's chips, so a tool has one name and one icon
const allTools = toolGroups.flatMap(({ tools }) => tools);
const stack = (...names: string[]) =>
  names.map((name) => {
    const tool = allTools.find((t) => t.name === name);
    if (!tool) throw new Error(`Unknown tool: ${name}`);
    return tool;
  });

export type TimelineEntry = {
  era: string;
  title: string;
  body: string;
  tech: { name: string; icon: IconType }[];
};

// Eras marked approximate ("Late 1990s", "Mid 2010s") come from Nathan, not from
// a dated record. Years on roles match the resume and LinkedIn.
export const timeline: TimelineEntry[] = [
  {
    era: 'Late 1990s',
    title: 'Web 1.0',
    body: 'Built my first website by hand: tables for layout, spacer gifs for spacing.',
    // The only Simple Icons HTML mark is the HTML5 shield, which didn't exist yet
    tech: [
      { name: 'HTML', icon: LuCodeXml },
      { name: 'GIF', icon: LuFileImage },
      ...stack('FTP'),
    ],
  },
  {
    era: 'Early 2000s',
    title: 'CSS and Flash',
    body: 'Adopted CSS for presentation. Built interactive sites in Flash and ActionScript, with Perl scripts on the server side.',
    // Flash has a drawn mark (UI/BrandIcons); Simple Icons has no ActionScript mark, so it
    // uses a Lucide line icon
    tech: [
      { name: 'CSS', icon: SiCss3 },
      { name: 'Flash', icon: FlashIcon },
      { name: 'ActionScript', icon: LuBraces },
      { name: 'Perl', icon: SiPerl },
      { name: 'Dreamweaver', icon: SiAdobedreamweaver },
      ...stack('Photoshop', 'Illustrator'),
    ],
  },
  {
    era: '2000–2012',
    title: 'WordPress',
    body: 'Freelance as Little Penguin Studio: design and development, mostly WordPress sites clients could run themselves.',
    tech: [
      { name: 'HTML5', icon: SiHtml5 },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'jQuery', icon: SiJquery },
      { name: 'PHP', icon: SiPhp },
      { name: 'WordPress', icon: SiWordpress },
      { name: 'MySQL', icon: SiMysql },
      { name: 'SVN', icon: SiSubversion },
      { name: 'Git', icon: SiGit },
      ...stack('Apache', 'phpMyAdmin', 'cPanel', 'Advanced Custom Fields'),
      ...stack('Silverlight'),
    ],
  },
  {
    era: '2012–2015',
    title: 'Design systems',
    body: 'At Domain7, built WordPress and Drupal themes and Librarian, an open-source PHP tool for SCSS UI libraries.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Drupal', icon: SiDrupal },
      { name: 'jQuery', icon: SiJquery },
      { name: 'Less', icon: SiLess },
      { name: 'Sass', icon: SiSass },
      { name: 'Grunt', icon: SiGrunt },
      { name: 'Bower', icon: SiBower },
      { name: 'Compass', icon: LuCompass },
      { name: 'Bootstrap', icon: SiBootstrap },
      ...stack(
        'Composer',
        'WP-CLI',
        'DigitalOcean',
        'jQuery UI',
        'Foundation',
        'Gulp',
        'normalize.css',
        'Susy',
        'Stylus',
        'BEM',
        'Sketch',
        'GitHub',
      ),
    ],
  },
  {
    era: 'Mid 2010s',
    title: 'Decoupled frontends',
    body: 'Gave a WordCamp 2015 talk on the WP API and Angular, using WordPress as a data source for separate frontends.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Angular', icon: SiAngular },
      { name: 'Karma', icon: LuTestTube },
      ...stack('WP REST API', 'Ember', 'Lodash', 'Moment.js', 'Harvey.js'),
    ],
  },
  {
    era: '2015–2019',
    title: 'React',
    body: 'Moved to React. Built a WordPress API at Carter Hales, did contract Vue work at Invoke, then led frontend at MEC.',
    tech: [
      { name: 'React', icon: SiReact },
      { name: 'Redux', icon: SiRedux },
      { name: 'Vue', icon: SiVuedotjs },
      { name: 'Webpack', icon: SiWebpack },
      { name: 'Babel', icon: SiBabel },
      { name: 'Enzyme', icon: LuFlaskConical },
      { name: 'Jasmine', icon: SiJasmine },
      ...stack('Create React App', 'Yarn'),
      ...stack('SCSS / CSS Modules'),
    ],
  },
  {
    era: '2019–2022',
    title: 'Design systems at scale',
    body: 'Staff Engineer at Thinkific. Primary engineer on the Storybook and React design system used across multiple apps.',
    tech: [
      { name: 'Storybook', icon: SiStorybook },
      { name: 'React', icon: SiReact },
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Jest', icon: SiJest },
      { name: 'Figma', icon: SiFigma },
      ...stack(
        'Chakra UI',
        'Emotion',
        'styled-components',
        'Cypress',
        'Testing Library',
        'ESLint',
        'Prettier',
        'Jira',
      ),
    ],
  },
  {
    era: '2020s',
    title: 'Full-stack TypeScript',
    body: 'Moved to Next.js and TypeScript for full-stack product work: frontend, server and API in one language.',
    tech: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Node', icon: SiNodedotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'Vercel', icon: SiVercel },
      ...stack(
        'Prisma',
        'Nuxt',
        'Tailwind',
        'Vite',
        'Vitest',
        'Playwright',
        'pnpm',
        'Docker',
        'GitHub Actions',
        'AWS S3',
        'MapLibre',
        'WaveSurfer',
        'ffmpeg',
        'SwiftUI',
      ),
    ],
  },
  {
    era: 'Now',
    title: 'Agentic engineering',
    body: 'Claude Code and Cursor write much of the code, with MCP servers for real tools and git as the review surface.',
    tech: [
      { name: 'Claude Code', icon: SiClaudecode },
      { name: 'Cursor', icon: SiCursor },
      { name: 'MCP', icon: SiModelcontextprotocol },
      { name: 'Git', icon: SiGit },
      ...stack('AI SDK', 'Spec-driven'),
    ],
  },
];
