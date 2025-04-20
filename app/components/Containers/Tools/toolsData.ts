import {
  FaReact,
  FaVuejs,
  FaSass,
  FaDrupal,
  FaNodeJs,
  FaRss,
  FaSwift,
} from 'react-icons/fa';
import { RiNextjsLine, RiVercelLine } from 'react-icons/ri';
import { GrSwift } from 'react-icons/gr';
import {
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiStyledcomponents,
  SiCssmodules,
  SiRedux,
  SiStorybook,
  SiWordpress,
  SiExpress,
  SiGraphql,
  SiPhp,
  SiJest,
  SiTestinglibrary,
  SiCypress,
  SiReactrouter,
  SiVite,
  SiEslint,
  SiPrettier,
  SiNpm,
  SiYarn,
  SiXcode,
  SiGit,
  SiFigma,
  SiSketch,
  SiJirasoftware,
  SiConfluence,
  SiAdobephotoshop,
  SiAdobeillustrator,
  SiAdobepremierepro,
  SiGithub,
  SiGitlab,
  SiVitest,
  SiIterm2,
  SiVim,
} from 'react-icons/si';

import { VscVscode } from 'react-icons/vsc';
import { PiCursorText } from 'react-icons/pi';

import { ToolType, Tool } from '@/types';

const tools: Record<ToolType, Tool[]> = {
  'Tech Stack': [
    {
      name: 'React',
      icon: FaReact,
    },
    {
      name: 'Next.js',
      icon: RiNextjsLine,
    },
    {
      name: 'TypeScript',
      icon: SiTypescript,
    },
    {
      name: 'Vue',
      icon: FaVuejs,
    },
    {
      name: 'ES6+',
      icon: SiJavascript,
    },
    {
      name: 'Tailwind CSS',
      icon: SiTailwindcss,
    },
    {
      name: 'SCSS',
      icon: FaSass,
    },
    {
      name: 'Storybook',
      icon: SiStorybook,
    },
    {
      name: 'Styled Components',
      icon: SiStyledcomponents,
    },
    {
      name: 'CSS Modules',
      icon: SiCssmodules,
    },
    {
      name: 'Redux',
      icon: SiRedux,
    },
    {
      name: 'React Router',
      icon: SiReactrouter,
    },
    {
      name: 'Node.js',
      icon: FaNodeJs,
    },
    {
      name: 'Express',
      icon: SiExpress,
    },
    {
      name: 'GraphQL',
      icon: SiGraphql,
    },
    {
      name: 'REST API',
      icon: FaRss,
    },
    {
      name: 'Swift',
      icon: GrSwift,
    },
    {
      name: 'SwiftUI',
      icon: FaSwift,
    },
    {
      name: 'PHP',
      icon: SiPhp,
    },
    {
      name: 'WordPress',
      icon: SiWordpress,
    },
    {
      name: 'Drupal',
      icon: FaDrupal,
    },
  ],
  'Build & Test': [
    {
      name: 'Jest',
      icon: SiJest,
    },
    {
      name: 'React Testing Library',
      icon: SiTestinglibrary,
    },
    {
      name: 'Vite',
      icon: SiVite,
    },
    {
      name: 'Vitest',
      icon: SiVitest,
    },
    {
      name: 'ESLint',
      icon: SiEslint,
    },
    {
      name: 'Prettier',
      icon: SiPrettier,
    },
    {
      name: 'npm',
      icon: SiNpm,
    },
    {
      name: 'Yarn',
      icon: SiYarn,
    },
    {
      name: 'Cypress',
      icon: SiCypress,
    },
  ],
  'Software & Collaboration': [
    {
      name: 'VSCode',
      icon: VscVscode,
    },
    {
      name: 'Cursor',
      icon: PiCursorText,
    },
    {
      name: 'Xcode',
      icon: SiXcode,
    },
    {
      name: 'Git',
      icon: SiGit,
    },
    {
      name: 'GitHub',
      icon: SiGithub,
    },
    {
      name: 'GitLab',
      icon: SiGitlab,
    },
    {
      name: 'Vercel',
      icon: RiVercelLine,
    },
    {
      name: 'iTerm2',
      icon: SiIterm2,
    },
    {
      name: 'Vim',
      icon: SiVim,
    },
    {
      name: 'Figma',
      icon: SiFigma,
    },
    {
      name: 'Sketch',
      icon: SiSketch,
    },
    {
      name: 'Jira',
      icon: SiJirasoftware,
    },
    {
      name: 'Confluence',
      icon: SiConfluence,
    },
    {
      name: 'Adobe Photoshop',
      icon: SiAdobephotoshop,
    },
    {
      name: 'Adobe Illustrator',
      icon: SiAdobeillustrator,
    },
    {
      name: 'Adobe Premiere Pro',
      icon: SiAdobepremierepro,
    },
  ],
};

export default tools;
