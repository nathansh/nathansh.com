import { LuGlobe } from 'react-icons/lu';
import { SiApple } from 'react-icons/si';

import { type Tool, pickTools } from '@/components/Containers/Tools/toolsData';
import Section from '@/components/Layout/Section';
import Chip from '@/components/UI/Chip';

import styles from './Portfolio.module.scss';

type Project = {
  name: string;
  // no link yet means the project has not launched
  href?: string;
  linkLabel?: string;
  platform: Tool;
  // the stack, shown as the same chips as the timeline and the stack section
  tech: Tool[];
  body: React.ReactNode[];
};

const projects: Project[] = [
  {
    name: 'Soundmap',
    platform: { name: 'web', icon: LuGlobe },
    tech: pickTools(
      'Next.js',
      'Supabase',
      'MapLibre',
      'WaveSurfer',
      'BirdNET',
      'YAMNet',
      'Whisper',
      'TensorFlow',
      'Storybook',
    ),
    body: [
      <>
        A public map of field recordings:{' '}
        <b>
          filter by place, subject, and year, then play back the filtered set.
        </b>{' '}
        Each recording is enriched with weather, sun and moon data, and the bird
        species detected in the audio.
      </>,
      <>
        Built end to end with agents: the app, a token-driven design system, and
        an ingestion pipeline for field recordists that transcodes, uploads, and
        enriches the audio. <b>Launching soon.</b>
      </>,
    ],
  },
  {
    name: 'FlagFolio',
    href: 'https://flagfolio.app',
    linkLabel: 'flagfolio.app',
    platform: { name: 'iOS', icon: SiApple },
    tech: pickTools(
      'Swift',
      'SwiftUI',
      'Xcode',
      'WidgetKit',
      'MapKit',
      'StoreKit',
      'Combine',
      'SF Symbols',
    ),
    body: [
      <>
        An iPhone and iPad reference app for flags:{' '}
        <b>a world map and a searchable database</b>, with the history and
        symbolism behind each flag, including more than 500 regional flags.
      </>,
      <>
        Ships with home screen widgets and a quiz mode. Owned everything around
        the code too:{' '}
        <b>the content, the marketing site, and the TikTok launch.</b>
      </>,
    ],
  },
  {
    name: 'nathanshubert.com',
    href: 'https://nathanshubert.com',
    linkLabel: 'nathanshubert.com',
    platform: { name: 'web', icon: LuGlobe },
    tech: pickTools(
      'Next.js',
      'React',
      'TypeScript',
      'SCSS / CSS Modules',
      'Vercel',
    ),
    body: [
      <>
        The site for my music:{' '}
        <b>release pages, an EPK, bios, touring, and session recording</b>, with
        press quotes placed next to the records they review.
      </>,
      <>
        Config-driven content, generated SEO metadata, and a deliberately short
        dependency list. <b>Lean, typed, and built with agents.</b>
      </>,
    ],
  },
];

const Portfolio = () => {
  return (
    <Section id="projects" title="Projects" meta="solo builds">
      {projects.map(({ name, href, linkLabel, platform, tech, body }) => (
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
              <div>
                <dt>platform</dt>
                <dd>
                  <span className={styles.tool}>
                    <platform.icon aria-hidden="true" />
                    {platform.name}
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          <div className={styles.body}>
            {body.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
            <ul className={styles.tech}>
              {tech.map(({ name, icon }) => (
                <Chip key={name} name={name} icon={icon} />
              ))}
            </ul>
          </div>
        </div>
      ))}
    </Section>
  );
};

export default Portfolio;
