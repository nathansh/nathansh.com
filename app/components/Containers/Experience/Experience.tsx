import clsx from 'clsx';

import Section from '@/components/Layout/Section';

import styles from './Experience.module.scss';
import { companyGroups } from './companies';
import { leadership } from './leadership';

// Columns of the desktop table: two on narrower screens, three while the shell is fluid, four
// once it is full width. A group's last cell uses these to know how many are left empty
// after it, so it can close its own right edge only when the row is short.
const COLUMNS_NARROW = 2;
const COLUMNS = 3;
const COLUMNS_WIDE = 4;

const emptyAfter = (count: number, columns: number) =>
  (columns - (count % columns)) % columns;

const Experience = () => {
  return (
    <Section id="experience" title="Experience" meta="Building and shipping">
      <div className={styles.now}>
        <p className={styles.nowLabel}>Now</p>
        <p className={styles.nowBody}>
          <b>
            Senior Frontend Engineer at{' '}
            <a
              href="https://www.reteach.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              reteach
            </a>
            , Berlin.
          </b>{' '}
          Vue and TypeScript across its LMS: product development, design system
          ownership, AI Course Generation, and the team&apos;s Claude Code
          skills.
        </p>
      </div>

      <div className={styles.groups}>
        {companyGroups.map(({ title, companies }) => {
          return (
            <div key={title}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.cells}>
                {companies.map(({ name, title, logo, current }, index) => (
                  <li
                    key={name}
                    className={clsx(styles.cell, {
                      [styles.current]: current,
                    })}
                    data-edge=""
                    style={
                      {
                        ...(logo && {
                          '--logo-w': `${Math.min(56, ((logo.size ?? 16) * logo.width) / logo.height)}px`,
                        }),
                        ...(index === companies.length - 1 && {
                          '--empty-narrow': emptyAfter(
                            companies.length,
                            COLUMNS_NARROW,
                          ),
                          '--empty': emptyAfter(companies.length, COLUMNS),
                          '--empty-wide': emptyAfter(
                            companies.length,
                            COLUMNS_WIDE,
                          ),
                        }),
                      } as React.CSSProperties
                    }
                  >
                    <div className={styles.head}>
                      <strong>{name}</strong>
                    </div>
                    <em>{title}</em>
                    {logo && (
                      <span
                        className={styles.logo}
                        aria-hidden="true"
                        style={
                          {
                            '--logo-src': `url(${logo.src})`,
                            '--logo-ratio': `${logo.width} / ${logo.height}`,
                            ...(logo.size && {
                              '--logo-h': `${logo.size}px`,
                            }),
                          } as React.CSSProperties
                        }
                      />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}

        <div>
          <h3 className={styles.groupTitle}>Leadership</h3>
          <ul>
            {leadership.map(({ label, body }) => (
              <li key={label} className={styles.leadershipRow}>
                <p className={styles.leadershipLabel}>{label}</p>
                <p className={styles.leadershipBody}>{body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
