import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import FlagFolio from './projects/FlagFolio';
const Portfolio = () => {
  return (
    <Section isNarrow>
      <SectionHeader>Featured Project</SectionHeader>
      <FlagFolio />
    </Section>
  );
};

export default Portfolio;
