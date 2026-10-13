import styles from './Footer.module.scss';

const Footer = () => {
  return (
    <footer className={styles.footer} data-snap>
      <span>nathansh.com · Berlin</span>
      <span>Next.js · TypeScript · SCSS Modules · Vercel</span>
    </footer>
  );
};

export default Footer;
