import Section from '@/components/Layout/Section';
import Chip from '@/components/UI/Chip';

import styles from './Timeline.module.scss';
import { timeline } from './timelineData';

const Timeline = () => {
  return (
    <Section id="timeline" title="Timeline" meta="html 3.2 to agents">
      <ul className={styles.timeline}>
        {timeline.map(({ era, title, body, tech }, index) => (
          <li key={era} className={styles.entry} data-snap>
            <div className={styles.top} data-snap>
              <p className={styles.era}>{era}</p>
              <h3 className={styles.title}>{title}</h3>
              <p className={styles.body}>{body}</p>
            </div>
            <ul className={styles.tech} data-snap>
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
    </Section>
  );
};

export default Timeline;
