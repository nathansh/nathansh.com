import { sections } from '@/sections';
import SectionLink from '@/components/UI/SectionLink';
import BerlinClock from '@/components/UI/BerlinClock';
import Sonar from '@/components/UI/Sonar';

import styles from './TopBar.module.scss';

const TopBar = () => {
  return (
    <header className={styles.bar}>
      <SectionLink className={styles.brand} href="/">
        <i>./</i>nathansh<i>.com</i>
      </SectionLink>
      <nav className={styles.nav} aria-label="Sections">
        {sections.map(({ slug, label }) => (
          <SectionLink key={slug} href={`/${slug}`} data-nav-slug={slug}>
            {label}
          </SectionLink>
        ))}
      </nav>
      <p className={styles.status}>
        <span>
          <BerlinClock divider={<Sonar variant="header" />} />
        </span>
      </p>
    </header>
  );
};

export default TopBar;
