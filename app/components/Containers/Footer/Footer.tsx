import { FaReact } from 'react-icons/fa';
import { SiTypescript, SiNextdotjs, SiSass, SiFigma } from 'react-icons/si';
import { RiVercelLine } from 'react-icons/ri';

import Section from '@/components/Layout/Section';
import styles from './Footer.module.scss';
import SectionSubheader from '@/components/UI/Typography/SectionSubheader';
import ToolBadges from '@/components/Containers/ToolBadges';

const Footer = () => {
  const tools = [
    {
      name: 'React',
      icon: FaReact,
    },
    {
      name: 'Typescript',
      icon: SiTypescript,
    },
    {
      name: 'Next.js',
      icon: SiNextdotjs,
    },
    {
      name: 'SCSS Modules',
      icon: SiSass,
    },
    {
      name: 'Vercel',
      icon: RiVercelLine,
    },
    {
      name: 'Figma',
      icon: SiFigma,
    },
  ];

  return (
    <Section isNarrow className={styles.footer}>
      <SectionSubheader className={styles.header}>
        Stack used for this website
      </SectionSubheader>
      <ToolBadges tools={tools} />
      <p>Made with 🫶🏻 and ☕️ in Berlin 🧑🏻‍💻</p>
    </Section>
  );
};

export default Footer;
