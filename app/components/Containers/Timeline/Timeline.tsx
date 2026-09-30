import Section from '@/components/Layout/Section';

import styles from './Timeline.module.scss';
import { timeline } from './timelineData';

const Timeline = () => {
  return (
    <Section id="timeline" title="Timeline" meta="html 3.2 to agents">
      <ul className={styles.timeline}>
        {timeline.map(({ era, title, body, tech }) => (
          <li key={era} className={styles.entry} data-snap data-rhythm>
            <p className={styles.era}>{era}</p>
            <p className={styles.body}>
              <b>{title}</b> {body}
            </p>
            <span className={styles.tech}>
              {tech.map(({ name, icon: Icon }) => (
                <Icon
                  key={name}
                  className={styles.icon}
                  role="img"
                  title={name}
                />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Timeline;
