import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import SectionSubheader from '@/components/UI/Typography/SectionSubheader';
import LogoPool from '@/components/UI/LogoPool';

import styles from './Experience.module.scss';

import {
  experienceSaas as saas,
  experienceAgency as agency,
} from './companies';

const Experience = () => {
  return (
    <Section isNarrow>
      <SectionHeader>Experience</SectionHeader>

      <p>
        I’ve worked with a range of SaaS companies, ecommerce platforms, and
        creative agencies — contributing to design-driven, high-performing
        products across diverse teams and industries. Below are some of the
        companies I’ve had the pleasure of collaborating with:
      </p>

      <div className={styles.saas}>
        <SectionSubheader>SaaS & Ecommerce</SectionSubheader>
        <LogoPool logos={saas} />
      </div>

      <SectionSubheader>Creative & Digital Agencies</SectionSubheader>
      <LogoPool logos={agency} />
    </Section>
  );
};

export default Experience;
