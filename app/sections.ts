// Each section lives at its own path (/work, /stack, ...). The slug is also the element id.
export const sections = [
  { slug: 'process', label: 'process' },
  { slug: 'history', label: 'history' },
  { slug: 'experience', label: 'experience' },
  { slug: 'stack', label: 'stack' },
  { slug: 'work', label: 'work' },
  { slug: 'contact', label: 'contact' },
] as const;

export type SectionSlug = (typeof sections)[number]['slug'];

export const isSection = (slug: string): slug is SectionSlug =>
  sections.some((s) => s.slug === slug);
