import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import ContactMethods from '@/components/UI/ContactMethods';

const Contact = () => {
  return (
    <Section isNarrow>
      <SectionHeader>Contact</SectionHeader>

      <p>
        If you’re looking for a frontend developer to help with your next
        project, let’s connect! Whether you’re looking for extra support to
        finish an epic or sprint, need a UI system built, or are interested in
        creating a component library, I’d love to collaborate. I’m comfortable
        working in teams or independently, and I’m always eager to bring fresh
        ideas and high-quality code to the table. Feel free to reach out to
        discuss how we can work together!
      </p>

      <ContactMethods />
    </Section>
  );
};

export default Contact;
