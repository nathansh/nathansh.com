import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import Home from '@/components/Containers/Home';
import { isSection, sections } from '@/sections';

export const dynamicParams = false;

export const generateStaticParams = () =>
  sections.map(({ slug }) => ({ section: slug }));

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> => {
  const { section } = await params;
  const found = sections.find((s) => s.slug === section);
  if (!found) return {};
  // the capitalised label ("Experience | nathansh"); the canonical stays the root
  return { title: found.label.charAt(0).toUpperCase() + found.label.slice(1) };
};

const SectionPage = async ({
  params,
}: {
  params: Promise<{ section: string }>;
}) => {
  const { section } = await params;
  if (!isSection(section)) notFound();
  return <Home />;
};

export default SectionPage;
