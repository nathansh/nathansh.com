import BerlinClock from '@/components/UI/BerlinClock';

import styles from './TopBar.module.scss';

const links = [
  { href: '#ship', label: 'process' },
  { href: '#timeline', label: 'history' },
  { href: '#track', label: 'experience' },
  { href: '#stack', label: 'stack' },
  { href: '#work', label: 'work' },
  { href: '#contact', label: 'contact' },
];

const TopBar = () => {
  return (
    <header className={styles.bar} data-snap>
      <a className={styles.brand} href="#top">
        nathansh<i>.com</i>
      </a>
      <nav className={styles.nav} aria-label="Sections">
        <a href="#top" className={styles.home}>
          ./
        </a>
        {links.map(({ href, label }) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <p className={styles.status}>
        <span>
          <BerlinClock />
        </span>
      </p>
    </header>
  );
};

export default TopBar;
