import styles from './TopBar.module.scss';

const links = [
  { href: '#ship', label: 'ship' },
  { href: '#timeline', label: 'timeline' },
  { href: '#track', label: 'track' },
  { href: '#stack', label: 'stack' },
  { href: '#work', label: 'work' },
  { href: '#contact', label: 'contact' },
];

const TopBar = () => {
  return (
    <header className={styles.bar} data-snap>
      <a className={styles.brand} href="#top">
        nathan<i>.sh</i>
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
        <span>berlin · agentic · shipping</span>
      </p>
    </header>
  );
};

export default TopBar;
