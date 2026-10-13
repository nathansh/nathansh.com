import Section from '@/components/Layout/Section';

import styles from './Portfolio.module.scss';

const details = [
  ['role', 'everything'],
  ['built', 'Swift, SwiftUI'],
  ['also', 'design, research, launch'],
];

const Portfolio = () => {
  return (
    <Section id="work" title="Selected work" meta="solo, end to end">
      <div className={styles.work} data-snap data-rhythm>
        <div className={styles.id}>
          <h3 className={styles.name}>FlagFolio</h3>
          <a
            className={styles.link}
            href="https://flagfolio.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            flagfolio.app
          </a>
          <dl className={styles.details}>
            {details.map(([term, value]) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className={styles.body}>
          <p>
            An iOS reference app for flags:{' '}
            <b>a world map and a searchable database</b>, with the history and
            symbolism behind each flag.
          </p>
          <p>
            Home screen widgets and a quiz make it fun to use. I wrote all of
            the content,{' '}
            <b>
              designed and built the marketing site, and ran the TikTok launch.
            </b>
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Portfolio;
