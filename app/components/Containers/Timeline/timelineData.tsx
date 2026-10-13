import type { IconType } from 'react-icons';
import {
  SiAngular,
  SiCss3,
  SiDrupal,
  SiGit,
  SiGraphql,
  SiGrunt,
  SiHtml5,
  SiJasmine,
  SiJavascript,
  SiJquery,
  SiLess,
  SiNextdotjs,
  SiNodedotjs,
  SiPerl,
  SiPhp,
  SiReact,
  SiRedux,
  SiRubyonrails,
  SiSass,
  SiStorybook,
  SiTypescript,
  SiVuedotjs,
  SiWordpress,
} from 'react-icons/si';
import { LuBraces, LuZap } from 'react-icons/lu';

import {
  SiClaudecode,
  SiCursor,
  SiModelcontextprotocol,
} from '@/components/UI/BrandIcons';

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
    tech: [{ name: 'HTML', icon: SiHtml5 }],
  },
  {
    era: 'Early 2000s',
    title: 'CSS and Flash',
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
    era: '2000–2012',
    title: 'WordPress',
    body: 'Freelance as Little Penguin Studio: design and development, mostly WordPress sites clients could run themselves.',
    tech: [
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'jQuery', icon: SiJquery },
      { name: 'PHP', icon: SiPhp },
      { name: 'WordPress', icon: SiWordpress },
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
    ],
  },
  {
    era: 'Mid 2010s',
    title: 'Decoupled frontends',
    body: 'Gave a WordCamp 2015 talk on the WP API and Angular, using WordPress as a data source for separate frontends.',
    tech: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Angular', icon: SiAngular },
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
      { name: 'Jasmine', icon: SiJasmine },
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
      { name: 'Ruby on Rails', icon: SiRubyonrails },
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
    ],
  },
];
