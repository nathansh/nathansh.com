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
    title: 'HTML 3.2.',
    body: 'First website at twelve, written by hand. The web is documents, and everything is a table.',
    tech: [{ name: 'HTML', icon: SiHtml5 }],
  },
  {
    era: 'Around 2000',
    title: 'CSS, Flash, ActionScript, Perl.',
    body: 'Style separates from markup. Flash and ActionScript handle motion and interaction. Perl scripts in the cgi-bin handle anything that needs a server.',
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
    title: 'JavaScript, PHP, WordPress.',
    body: 'Behavior in the browser, pages built on the server, sites that clients can edit. Freelance as Little Penguin Studio.',
    tech: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'PHP', icon: SiPhp },
      { name: 'WordPress', icon: SiWordpress },
    ],
  },
  {
    era: '2012 to 2015',
    title: 'Agency.',
    body: 'Domain7 in Vancouver. WordPress and Drupal themes, the SCSS and WordPress boilerplates the team built on, code review and hiring.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Drupal', icon: SiDrupal },
      { name: 'Sass', icon: SiSass },
    ],
  },
  {
    era: 'Mid 2010s',
    title: 'WordPress as a framework, then as an API.',
    body: 'The CMS becomes an application framework, then a headless data source behind decoupled frontends. Angular is one of the first.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Angular', icon: SiAngular },
    ],
  },
  {
    era: '2015 to 2019',
    title: 'React, one component at a time.',
    body: 'React enters as a decoupled element, then takes the whole frontend. At Carter Hales, an API that fed several React sites. At MEC, led frontend and built an API-driven React app for the travel program.',
    tech: [
      { name: 'React', icon: SiReact },
      { name: 'Redux', icon: SiRedux },
    ],
  },
  {
    era: '2019 to 2022',
    title: 'Design systems.',
    body: 'Staff Engineer, Design Systems at Thinkific. Storybook, React and GraphQL, one component library across multiple applications.',
    tech: [
      { name: 'Storybook', icon: SiStorybook },
      { name: 'React', icon: SiReact },
      { name: 'GraphQL', icon: SiGraphql },
    ],
  },
  {
    era: '2020s',
    title: 'React as the whole application.',
    body: 'Next.js and Node put the frontend, the server and the API in one language. TypeScript throughout.',
    tech: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Node', icon: SiNodedotjs },
      { name: 'TypeScript', icon: SiTypescript },
    ],
  },
  {
    era: 'Now',
    title: 'Agents.',
    body: 'Cursor and Claude Code, MCP servers and tool graphs, specs and plans written before code, git as the review surface. The loop above.',
    tech: [
      { name: 'Claude Code', icon: SiClaude },
      { name: 'Cursor', icon: LuMousePointer2 },
      { name: 'MCP', icon: LuPlug },
      { name: 'Git', icon: SiGit },
    ],
  },
];
