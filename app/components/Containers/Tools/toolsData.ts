import type { IconType } from 'react-icons';
import {
  LuFileText,
  LuLayers,
  LuMousePointer2,
  LuPlug,
  LuSparkles,
} from 'react-icons/lu';
import {
  SiClaude,
  SiCypress,
  SiFigma,
  SiGithub,
  SiGraphql,
  SiJest,
  SiNextdotjs,
  SiNodedotjs,
  SiNuxtdotjs,
  SiPhp,
  SiReact,
  SiSass,
  SiStorybook,
  SiStyledcomponents,
  SiSupabase,
  SiSwift,
  SiTailwindcss,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiVuedotjs,
} from 'react-icons/si';

export type Tool = {
  name: string;
  icon: IconType;
};

export type ToolGroup = {
  label: string;
  // the lead row is the one the page is about: it takes the gradient treatment
  lead?: boolean;
  tools: Tool[];
};

// The installed react-icons has no Cursor or MCP mark, so those two use Lucide line
// icons. Everything else is the brand's Simple Icons mark.
export const toolGroups: ToolGroup[] = [
  {
    label: 'Agentic',
    lead: true,
    tools: [
      { name: 'Claude Code', icon: SiClaude },
      { name: 'Cursor', icon: LuMousePointer2 },
      { name: 'MCP', icon: LuPlug },
      { name: 'AI SDK', icon: LuSparkles },
      { name: 'Spec-driven workflows', icon: LuFileText },
    ],
  },
  {
    label: 'Core',
    tools: [
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'React', icon: SiReact },
      { name: 'Vue', icon: SiVuedotjs },
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'Nuxt', icon: SiNuxtdotjs },
      { name: 'Node', icon: SiNodedotjs },
      { name: 'GraphQL', icon: SiGraphql },
      { name: 'PHP', icon: SiPhp },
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
      { name: 'Figma', icon: SiFigma },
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
];
