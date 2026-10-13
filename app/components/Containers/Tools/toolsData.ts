import type { IconType } from 'react-icons';
import {
  LuBraces,
  LuCompass,
  LuFileText,
  LuFlaskConical,
  LuLayers,
  LuSparkles,
  LuTestTube,
  LuZap,
} from 'react-icons/lu';
import {
  SiAdobeillustrator,
  SiAdobephotoshop,
  SiAngular,
  SiBootstrap,
  SiCpanel,
  SiCypress,
  SiDrupal,
  SiEmberdotjs,
  SiFigma,
  SiGithub,
  SiGraphql,
  SiGrunt,
  SiJasmine,
  SiJest,
  SiJquery,
  SiLess,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxtdotjs,
  SiPerl,
  SiPhp,
  SiPhpmyadmin,
  SiReact,
  SiRedux,
  SiSass,
  SiSketch,
  SiStorybook,
  SiStyledcomponents,
  SiStylus,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
  SiWordpress,
} from 'react-icons/si';

import {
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
      { name: 'Spec-driven workflows', icon: LuFileText },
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
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'Supabase', icon: SiSupabase },
      { name: 'SwiftUI', icon: SiSwift },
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
    ],
  },
  // Retired or mostly retired, each one used in real work (see the timeline and the
  // résumé), nothing padded in. Several have no mark in react-icons, so they use Lucide
  // line icons: the same ones the timeline uses for Flash and ActionScript.
  {
    label: 'Legacy',
    muted: true,
    tools: [
      { name: 'WordPress', icon: SiWordpress },
      { name: 'PHP', icon: SiPhp },
      { name: 'MySQL', icon: SiMysql },
      { name: 'phpMyAdmin', icon: SiPhpmyadmin },
      { name: 'cPanel', icon: SiCpanel },
      { name: 'Drupal', icon: SiDrupal },
      { name: 'jQuery', icon: SiJquery },
      { name: 'Bootstrap', icon: SiBootstrap },
      { name: 'AngularJS', icon: SiAngular },
      { name: 'Ember', icon: SiEmberdotjs },
      { name: 'Redux', icon: SiRedux },
      { name: 'Jasmine', icon: SiJasmine },
      { name: 'Karma', icon: LuTestTube },
      { name: 'Enzyme', icon: LuFlaskConical },
      { name: 'Grunt', icon: SiGrunt },
      { name: 'Compass', icon: LuCompass },
      { name: 'Less', icon: SiLess },
      { name: 'Stylus', icon: SiStylus },
      { name: 'Flash', icon: LuZap },
      { name: 'ActionScript', icon: LuBraces },
      { name: 'Perl', icon: SiPerl },
    ],
  },
];
