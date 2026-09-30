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
            An iOS reference app for flags and vexillology:{' '}
            <b>split-view world map and a searchable flag database</b>, with
            detailed entries covering symbols and historical context.
          </p>
          <p>
            Home screen widgets and a quiz mode make the reference playful. I
            wrote the original content explaining flag meanings and design
            elements, then{' '}
            <b>
              designed and built the marketing site and ran the TikTok launch
              campaign.
            </b>
          </p>
        </div>
      </div>
    </Section>
  );
};

export default Portfolio;
