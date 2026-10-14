import Image from 'next/image';

import Section from '@/components/Layout/Section';

import styles from './Experience.module.scss';
import { companyGroups } from './companies';

const Experience = () => {
  return (
    <Section id="experience" title="Where I’ve worked" meta="saas · agency">
      <div className={styles.now}>
        <p className={styles.nowLabel}>Now</p>
        <p className={styles.nowBody}>
          <b>Frontend Engineer at reteach, Berlin.</b> Vue 3 and
          TypeScript across the admin and academy products, the shared Storybook
          component library, multi-language courses and AI course generation.
        </p>
      </div>

      <div className={styles.groups}>
        {companyGroups.map(({ title, companies }) => {
          return (
            <div key={title}>
              <h3 className={styles.groupTitle}>{title}</h3>
              <ul className={styles.cells}>
                {companies.map(({ name, note, logo }) => (
                  <li key={name} className={styles.cell}>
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
