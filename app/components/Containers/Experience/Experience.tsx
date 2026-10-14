import clsx from 'clsx';

import Section from '@/components/Layout/Section';

import styles from './Experience.module.scss';
import { companyGroups } from './companies';
import { leadership } from './leadership';

const Experience = () => {
  return (
    <Section id="experience" title="Experience" meta="saas · agency · leading">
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
          return (
            <div key={title}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.cells}>
                {companies.map(({ name, note, logo, current }) => (
                  <li
                    key={name}
                    className={clsx(styles.cell, { [styles.current]: current })}
                    data-edge=""
                  >
                    <div className={styles.head}>
                      <strong>{name}</strong>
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
                    </div>
                    <em>{note}</em>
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
