import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import SectionSubheader from '@/components/UI/Typography/SectionSubheader';

const Tools = () => {
  return (
    <Section isNarrow>
      <SectionHeader>Tools</SectionHeader>

      <p>
        I work with a modern, flexible toolset focused on building fast,
        maintainable interfaces and seamless developer experiences. My stack
        covers everything from cutting-edge frontend frameworks to thoughtful UI
        design, prototyping, and version control — plus a few legacy platforms
        I’ve wrangled along the way.{' '}
      </p>

      <SectionSubheader>JavaScript</SectionSubheader>
    </Section>
  );
};

export default Tools;
