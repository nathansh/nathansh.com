import Section from '@/components/Layout/Section';
import Chip from '@/components/UI/Chip';
import Sonar from '@/components/UI/Sonar';

import styles from './Timeline.module.scss';
import TimelineRail from './TimelineRail';
import { timeline } from './timelineData';

// The era labels are uppercase, which turns the plural of a decade into "2020S". The
// trailing s stays lowercase so it still reads as a plural.
const decade = (era: string) => {
  const match = era.match(/^(.*\d)s$/);
  if (!match) return era;
  return (
    <>
      {match[1]}
      <span className={styles.plural}>s</span>
    </>
  );
};

const Timeline = () => {
  return (
    <Section id="history" title="Timeline" meta="html to agents">
      <TimelineRail>
        <ul className={styles.timeline}>
          {timeline.map(({ era, title, body, tech }, index) => (
            <li key={era} className={styles.entry}>
              <div className={styles.pin}>
                <div className={styles.pinInner}>
                  <p className={styles.era}>{decade(era)}</p>
                  {index === timeline.length - 1 ? (
                    <Sonar variant="timeline" className={styles.nowDot} />
                  ) : (
                    <span className={styles.dot} aria-hidden="true" />
                  )}
                </div>
              </div>
              <div className={styles.top}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.body}>{body}</p>
              </div>
              <ul className={styles.tech}>
                {tech.map(({ name, icon }) => (
                  <Chip
                    key={name}
                    name={name}
                    icon={icon}
                    lead={index === timeline.length - 1}
                  />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </TimelineRail>
    </Section>
  );
};

export default Timeline;
