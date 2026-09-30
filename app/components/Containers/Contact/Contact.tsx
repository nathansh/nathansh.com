import { FaEnvelope } from 'react-icons/fa';

import Section from '@/components/Layout/Section';
import ContactMethods, { EMAIL } from '@/components/UI/ContactMethods';
import CopyButton from '@/components/UI/CopyButton';

import styles from './Contact.module.scss';

const Contact = () => {
  return (
    <Section id="contact" title="Contact" meta="open to the right conversation">
      <p className={styles.copy}>
        Looking for an engineer who can own a product surface end to end and run
        agentic delivery so the whole team ships faster? That is the job I want.
        Write and tell me what you are building.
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
