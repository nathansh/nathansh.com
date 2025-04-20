import Section from '@/components/Layout/Section';
import SectionHeader from '@/components/UI/Typography/SectionHeader';
import SectionSubheader from '@/components/UI/Typography/SectionSubheader';
import LogoPool from '@/components/UI/LogoPool';

import styles from './Experience.module.scss';

import { experienceSaas, experienceAgency } from './companies';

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
        <LogoPool
          logos={experienceSaas.map(({ name, logo }) => ({
            name,
            imagePath: logo,
          }))}
        />
      </div>

      <SectionSubheader>Creative & Digital Agencies</SectionSubheader>
      <LogoPool
        logos={experienceAgency.map(({ name, logo }) => ({
          name,
          imagePath: logo,
        }))}
      />
    </Section>
  );
};

export default Experience;
