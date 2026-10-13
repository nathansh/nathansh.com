import type { IconType } from 'react-icons';
import {
  SiAngular,
  SiClaude,
  SiCss3,
  SiDrupal,
  SiGit,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPerl,
  SiPhp,
  SiReact,
  SiRedux,
  SiSass,
  SiStorybook,
  SiTypescript,
  SiWordpress,
} from 'react-icons/si';
import { LuBraces, LuMousePointer2, LuPlug, LuZap } from 'react-icons/lu';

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
    title: 'Web 1.0.',
    body: 'Built my first website by hand: tables for layout, spacer gifs for spacing.',
    tech: [{ name: 'HTML', icon: SiHtml5 }],
  },
  {
    era: 'Around 2000',
    title: 'Style and motion.',
    body: 'Adopted CSS for presentation. Built interactive sites in Flash and ActionScript, with Perl scripts on the server side.',
    // Simple Icons has no Flash or ActionScript mark, so those two use Lucide line icons
    tech: [
      { name: 'CSS', icon: SiCss3 },
      { name: 'Flash', icon: LuZap },
      { name: 'ActionScript', icon: LuBraces },
      { name: 'Perl', icon: SiPerl },
    ],
  },
  {
    era: '2000 to 2012',
    title: 'Little Penguin Studio.',
    body: 'Freelance design and development, including WordPress sites that clients could manage themselves.',
    tech: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'PHP', icon: SiPhp },
      { name: 'WordPress', icon: SiWordpress },
    ],
  },
  {
    era: '2012 to 2015',
    title: 'Agency.',
    body: 'Web Developer at Domain7, Vancouver. WordPress and Drupal themes, shared boilerplates, code review and onboarding.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Drupal', icon: SiDrupal },
      { name: 'Sass', icon: SiSass },
    ],
  },
  {
    era: 'Mid 2010s',
    title: 'Decoupled frontends.',
    body: 'Moved WordPress from site engine to headless data source behind decoupled frontends, starting with Angular.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Angular', icon: SiAngular },
    ],
  },
  {
    era: '2015 to 2019',
    title: 'Leading frontend.',
    body: 'Moved to React. At Carter Hales, built the API behind several sites; at MEC, led frontend on an API-driven app.',
    tech: [
      { name: 'React', icon: SiReact },
      { name: 'Redux', icon: SiRedux },
    ],
  },
  {
    era: '2019 to 2022',
    title: 'Design systems.',
    body: 'Staff Engineer at Thinkific. Primary engineer on the Storybook and React design system used across multiple apps.',
    tech: [
      { name: 'Storybook', icon: SiStorybook },
      { name: 'React', icon: SiReact },
      { name: 'GraphQL', icon: SiGraphql },
    ],
  },
  {
    era: '2020s',
    title: 'Full-stack TypeScript.',
    body: 'Moved to Next.js and TypeScript for full-stack product work: frontend, server and API in one language.',
    tech: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Node', icon: SiNodedotjs },
      { name: 'TypeScript', icon: SiTypescript },
    ],
  },
  {
    era: 'Now',
    title: 'Agentic engineering.',
    body: 'Claude Code and Cursor write much of the code, with MCP servers for real tools and git as the review surface.',
    tech: [
      { name: 'Claude Code', icon: SiClaude },
      { name: 'Cursor', icon: LuMousePointer2 },
      { name: 'MCP', icon: LuPlug },
      { name: 'Git', icon: SiGit },
    ],
  },
];
