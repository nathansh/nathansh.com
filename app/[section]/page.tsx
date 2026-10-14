import { notFound } from 'next/navigation';

import Home from '@/components/Containers/Home';
import { isSection, sections } from '@/sections';

export const dynamicParams = false;

export const generateStaticParams = () => sections.map(({ slug }) => ({ section: slug }));

const SectionPage = async ({ params }: { params: Promise<{ section: string }> }) => {
  const { section } = await params;
  if (!isSection(section)) notFound();
  return <Home />;
};

export default SectionPage;
