import { FaEnvelope } from 'react-icons/fa';

import Section from '@/components/Layout/Section';
import ContactMethods, { EMAIL } from '@/components/UI/ContactMethods';
import CopyButton from '@/components/UI/CopyButton';

import styles from './Contact.module.scss';

const Contact = () => {
  return (
    <Section id="contact" title="Contact" meta="get in touch">
      <p className={styles.copy}>
        Always happy to talk about frontend, design systems or building with
        agents. Email is the best way to reach me.
      </p>

      <p className={styles.address}>
        <FaEnvelope className={styles.icon} aria-hidden="true" />
        <span>{EMAIL}</span>
        <CopyButton text={EMAIL} />
      </p>

      <ContactMethods variant="links" />
    </Section>
  );
};

export default Contact;
