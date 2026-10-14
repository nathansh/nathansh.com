import { LuGlobe } from 'react-icons/lu';
import { SiApple, SiSwift } from 'react-icons/si';

import { pickTools, type Tool } from '@/components/Containers/Tools/toolsData';
import Section from '@/components/Layout/Section';

import styles from './Portfolio.module.scss';

type Project = {
  name: string;
  // no link yet means the project has not launched
  href?: string;
  linkLabel?: string;
  details: [string, string | Tool[]][];
  body: React.ReactNode[];
};

const projects: Project[] = [
  {
    name: 'Soundmap',
    details: [
      ['platform', [{ name: 'web', icon: LuGlobe }]],
      ['stack', pickTools('Next.js', 'Supabase')],
    ],
    body: [
      <>
        A public map of field recordings:{' '}
        <b>
          filter by place, subject and year, then play whatever you filtered.
        </b>{' '}
        Each recording shows its weather, sun and moon, and the animals BirdNET
        heard in it.
      </>,
      <>
        Built end to end with agents: the app, a token-driven design system in
        Storybook, and the field-recordist pipeline that converts, uploads and
        enriches the audio. <b>Launching soon.</b>
      </>,
    ],
  },
  {
    name: 'FlagFolio',
    href: 'https://flagfolio.app',
    linkLabel: 'flagfolio.app',
    details: [
      ['platform', [{ name: 'iOS', icon: SiApple }]],
      ['stack', [{ name: 'Swift', icon: SiSwift }, ...pickTools('SwiftUI')]],
    ],
    body: [
      <>
        An iOS reference app for flags:{' '}
        <b>a world map and a searchable database</b>, with the history and
        symbolism behind each flag.
      </>,
      <>
        Home screen widgets and a quiz make it playful. I wrote all of the
        content,{' '}
        <b>designed and built the marketing site, and ran the TikTok launch.</b>
      </>,
    ],
  },
];

const Portfolio = () => {
  return (
    <Section id="work" title="Selected work" meta="solo, end to end">
      {projects.map(({ name, href, linkLabel, details, body }) => (
        <div key={name} className={styles.work}>
          <div className={styles.id}>
            <h3 className={styles.name}>{name}</h3>
            {href ? (
              <a
                className={styles.link}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {linkLabel}
              </a>
            ) : (
              <span className={styles.soon}>launching soon</span>
            )}
            <dl className={styles.details}>
              {details.map(([term, value]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>
                    {typeof value === 'string'
                      ? value
                      : value.map(({ name, icon: Icon }) => (
                          <span key={name} className={styles.tool}>
                            <Icon aria-hidden="true" />
                            {name}
                          </span>
                        ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className={styles.body}>
            {body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      ))}
    </Section>
  );
};

export default Portfolio;
