import type { IconType } from 'react-icons';
import {
  LuAudioWaveform,
  LuBlocks,
  LuBoxes,
  LuBraces,
  LuCalendar,
  LuCompass,
  LuDrama,
  LuFileText,
  LuFlaskConical,
  LuFolderUp,
  LuGrid3X3,
  LuLayers,
  LuMonitorPlay,
  LuMonitorSmartphone,
  LuRuler,
  LuSmile,
  LuSparkles,
  LuTerminal,
  LuTestTube,
  LuTextCursorInput,
} from 'react-icons/lu';
import {
  SiAdobedreamweaver,
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAmazons3,
  SiAngular,
  SiApache,
  SiBabel,
  SiBootstrap,
  SiBower,
  SiChakraui,
  SiComposer,
  SiCpanel,
  SiCreatereactapp,
  SiCypress,
  SiDigitalocean,
  SiDocker,
  SiDrupal,
  SiEmberdotjs,
  SiEslint,
  SiFfmpeg,
  SiFigma,
  SiGithub,
  SiGithubactions,
  SiGraphql,
  SiGrunt,
  SiGulp,
  SiJasmine,
  SiJest,
  SiJira,
  SiJquery,
  SiLess,
  SiLodash,
  SiMaplibre,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNpm,
  SiNormalizedotcss,
  SiNuxtdotjs,
  SiPerl,
  SiPhp,
  SiPhpmyadmin,
  SiPnpm,
  SiPrettier,
  SiPrisma,
  SiReact,
  SiRedux,
  SiSass,
  SiSketch,
  SiStorybook,
  SiStyledcomponents,
  SiStylus,
  SiSubversion,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTestinglibrary,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiWebpack,
  SiWordpress,
  SiYarn,
} from 'react-icons/si';

import {
  FlashIcon,
  SiClaudecode,
  SiCursor,
  SiModelcontextprotocol,
} from '@/components/UI/BrandIcons';

export type Tool = {
  name: string;
  icon: IconType;
};

export type ToolGroup = {
  label: string;
  // the lead row is the one the page is about: it takes the gradient treatment
  lead?: boolean;
  // a quiet row (legacy): its label is dimmed
  muted?: boolean;
  tools: Tool[];
};

// Brand marks are Simple Icons. Cursor, MCP and Claude Code come from UI/BrandIcons,
// since the installed react-icons predates them; the rest are from react-icons. The
// generic ones (design systems, spec-driven workflows, AI SDK) are Lucide line icons.
export const toolGroups: ToolGroup[] = [
  {
    label: 'Agentic',
    lead: true,
    tools: [
      { name: 'Claude Code', icon: SiClaudecode },
      { name: 'Cursor', icon: SiCursor },
      { name: 'MCP', icon: SiModelcontextprotocol },
      { name: 'AI SDK', icon: LuSparkles },
      { name: 'Spec-driven', icon: LuFileText },
    ],
  },
  {
    label: 'Core',
    tools: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
      { name: 'Vue', icon: SiVuedotjs },
      { name: 'Nuxt', icon: SiNuxtdotjs },
      { name: 'Node', icon: SiNodedotjs },
      { name: 'npm', icon: SiNpm },
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'SwiftUI', icon: SiSwift },
      { name: 'Prisma', icon: SiPrisma },
      { name: 'ffmpeg', icon: SiFfmpeg },
      { name: 'AWS S3', icon: SiAmazons3 },
      { name: 'MapLibre', icon: SiMaplibre },
      { name: 'WaveSurfer', icon: LuAudioWaveform },
    ],
  },
  {
    label: 'Systems',
    tools: [
      { name: 'Design systems', icon: LuLayers },
      { name: 'Storybook', icon: SiStorybook },
      { name: 'Tailwind', icon: SiTailwindcss },
      { name: 'styled-components', icon: SiStyledcomponents },
      { name: 'SCSS / CSS Modules', icon: SiSass },
      { name: 'Chakra UI', icon: SiChakraui },
      { name: 'Emotion', icon: LuSmile },
    ],
  },
  {
    label: 'Design',
    tools: [
      { name: 'Figma', icon: SiFigma },
      { name: 'Sketch', icon: SiSketch },
      { name: 'Photoshop', icon: SiAdobephotoshop },
      { name: 'Illustrator', icon: SiAdobeillustrator },
    ],
  },
  {
    label: 'Ship',
    tools: [
      { name: 'Vitest', icon: SiVitest },
      { name: 'Jest', icon: SiJest },
      { name: 'Cypress', icon: SiCypress },
      { name: 'Vite', icon: SiVite },
      { name: 'GitHub', icon: SiGithub },
      { name: 'Vercel', icon: SiVercel },
      { name: 'Playwright', icon: LuDrama },
      { name: 'Testing Library', icon: SiTestinglibrary },
      { name: 'pnpm', icon: SiPnpm },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'ESLint', icon: SiEslint },
      { name: 'Prettier', icon: SiPrettier },
      { name: 'Docker', icon: SiDocker },
      { name: 'Jira', icon: SiJira },
    ],
  },
  // Retired or mostly retired, each one used in real work (see the timeline and the
  // résumé), nothing padded in. Several have no mark in react-icons, so they use Lucide
  // line icons: the same ones the timeline uses for Flash and ActionScript.
  {
    label: 'Legacy',
    muted: true,
    tools: [
      // CMS and server side
      { name: 'WordPress', icon: SiWordpress },
      { name: 'Advanced Custom Fields', icon: LuTextCursorInput },
      { name: 'WP REST API', icon: SiWordpress },
      { name: 'WP-CLI', icon: LuTerminal },
      { name: 'PHP', icon: SiPhp },
      { name: 'Composer', icon: SiComposer },
      { name: 'Apache', icon: SiApache },
      { name: 'FTP', icon: LuFolderUp },
      { name: 'MySQL', icon: SiMysql },
      { name: 'phpMyAdmin', icon: SiPhpmyadmin },
      { name: 'cPanel', icon: SiCpanel },
      { name: 'DigitalOcean', icon: SiDigitalocean },
      { name: 'Drupal', icon: SiDrupal },
      // frontend libraries and frameworks
      { name: 'jQuery', icon: SiJquery },
      { name: 'jQuery UI', icon: LuBoxes },
      { name: 'Lodash', icon: SiLodash },
      { name: 'Moment.js', icon: LuCalendar },
      { name: 'Harvey.js', icon: LuMonitorSmartphone },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'Foundation', icon: LuGrid3X3 },
      { name: 'AngularJS', icon: SiAngular },
      { name: 'Ember', icon: SiEmberdotjs },
      { name: 'Redux', icon: SiRedux },
      { name: 'Create React App', icon: SiCreatereactapp },
      // build tools
      { name: 'Grunt', icon: SiGrunt },
      { name: 'Gulp', icon: SiGulp },
      { name: 'Bower', icon: SiBower },
      { name: 'Yarn', icon: SiYarn },
      { name: 'Webpack', icon: SiWebpack },
      { name: 'Babel', icon: SiBabel },
      // CSS
      { name: 'Compass', icon: LuCompass },
      { name: 'normalize.css', icon: SiNormalizedotcss },
      { name: 'Susy', icon: LuRuler },
      { name: 'Less', icon: SiLess },
      { name: 'Stylus', icon: SiStylus },
      { name: 'BEM', icon: LuBlocks },
      // testing
      { name: 'Jasmine', icon: SiJasmine },
      { name: 'Karma', icon: LuTestTube },
      { name: 'Enzyme', icon: LuFlaskConical },
      // tools and early web
      { name: 'Dreamweaver', icon: SiAdobedreamweaver },
      { name: 'SVN', icon: SiSubversion },
      { name: 'Flash', icon: FlashIcon },
      { name: 'ActionScript', icon: LuBraces },
      { name: 'Silverlight', icon: LuMonitorPlay },
      { name: 'Perl', icon: SiPerl },
    ],
  },
];

const allTools = toolGroups.flatMap(({ tools }) => tools);

// Look tools up by name, so the timeline and the work cards reuse the chips above: one
// name and one icon per tool. Throws on a name that is not in the stack.
export const pickTools = (...names: string[]): Tool[] =>
  names.map((name) => {
    const tool = allTools.find((t) => t.name === name);
    if (!tool) throw new Error(`Unknown tool: ${name}`);
    return tool;
  });
