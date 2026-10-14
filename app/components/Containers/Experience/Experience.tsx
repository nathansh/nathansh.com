import Image from 'next/image';

import Section from '@/components/Layout/Section';

import styles from './Experience.module.scss';
import { companyGroups } from './companies';

// Columns of the desktop table: three while the shell is fluid, four once it is full
// width and the columns are exactly five tiles each
const COLUMNS_NARROW = 2;
const COLUMNS = 3;
const COLUMNS_WIDE = 4;

const leftover = (count: number, columns: number) =>
  ((columns - (count % columns)) % columns) + 1;

const Experience = () => {
  return (
    <Section id="experience" title="Where I’ve worked" meta="saas · agency">
      <div className={styles.now}>
        <p className={styles.nowLabel}>Now</p>
        <p className={styles.nowBody}>
          <b>Frontend Engineer at reteach, Berlin.</b> Vue 3 and TypeScript
          across the admin and academy products, the shared Storybook component
          library, multi-language courses and AI course generation.
        </p>
      </div>

      <div className={styles.groups}>
        {companyGroups.map(({ title, companies }) => {
          // On desktop the last cell stretches across the row's leftover columns, so the
          // rules close without empty boxes
          const spans = {
            '--span-narrow': leftover(companies.length, COLUMNS_NARROW),
            '--span': leftover(companies.length, COLUMNS),
            '--span-wide': leftover(companies.length, COLUMNS_WIDE),
          } as React.CSSProperties;

          return (
            <div key={title}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.cells}>
                {companies.map(({ name, note, logo }, index) => (
                  <li
                    key={name}
                    className={styles.cell}
                    style={index === companies.length - 1 ? spans : undefined}
                  >
                    <div className={styles.head}>
                      <strong>{name}</strong>
                      {logo && (
                        <Image
                          className={styles.logo}
                          src={logo.src}
                          alt=""
                          width={logo.width}
                          height={logo.height}
                          unoptimized
                          style={
                            logo.size
                              ? ({
                                  '--logo-h': `${logo.size}px`,
                                } as React.CSSProperties)
                              : undefined
                          }
                        />
                      )}
                    </div>
                    <em>{note}</em>
                  </li>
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
