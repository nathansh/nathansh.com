import Section from '@/components/Layout/Section';

import styles from './Experience.module.scss';
import { companyGroups } from './companies';

const COLUMNS = 3;

const Experience = () => {
  return (
    <Section id="track" title="Track record" meta="saas · agency · in-house">
      <div className={styles.now} data-snap data-rhythm>
        <p className={styles.nowLabel}>Now</p>
        <p className={styles.nowBody}>
          <b>Frontend Engineer at reteach, Berlin.</b> Vue 3 and TypeScript
          across the admin and academy surfaces, the shared component library in
          Storybook, multi-language courses and AI course generation. Agentic
          delivery inside a team that ships.
        </p>
      </div>

      <div className={styles.groups}>
        {companyGroups.map(({ title, companies }) => {
          // Empty cells keep the last row's rules closed on desktop
          const fillers = (COLUMNS - (companies.length % COLUMNS)) % COLUMNS;

          return (
            <div key={title}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.cells}>
                {companies.map(({ name, note }) => (
                  <li key={name} className={styles.cell}>
                    <strong>{name}</strong>
                    <em>{note}</em>
                  </li>
                ))}
                {Array.from({ length: fillers }, (_, i) => (
                  <li
                    key={`fill-${i}`}
                    className={`${styles.cell} ${styles.fill}`}
                    aria-hidden="true"
                  />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
};

export default Experience;
