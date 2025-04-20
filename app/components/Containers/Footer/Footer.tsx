import Section from '@/components/Layout/Section';
import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <Section isNarrow className={styles.footer}>
      <p>Made with ☕️ in Berlin 🧑🏻‍💻</p>
    </Section>
  );
};

export default Footer;
