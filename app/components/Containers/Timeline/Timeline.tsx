import Section from '@/components/Layout/Section';
import Chip from '@/components/UI/Chip';

import styles from './Timeline.module.scss';
import { timeline } from './timelineData';

const Timeline = () => {
  return (
    <Section id="timeline" title="Timeline" meta="html 3.2 to agents">
      <ul className={styles.timeline}>
        {timeline.map(({ era, title, body, tech }, index) => (
          <li key={era} className={styles.entry} data-snap data-rhythm="top">
            <p className={styles.era}>{era}</p>
            <div className={styles.content}>
              <p className={styles.body}>
                <b>{title}</b> {body}
              </p>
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
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Timeline;
