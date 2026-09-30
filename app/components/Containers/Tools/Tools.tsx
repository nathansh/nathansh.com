import clsx from 'clsx';

import Section from '@/components/Layout/Section';
import Chip from '@/components/UI/Chip';

import styles from './Tools.module.scss';
import { toolGroups } from './toolsData';

const Tools = () => {
  return (
    <Section id="stack" title="Stack surface" meta="selected, in use">
      <div className={styles.stack}>
        {toolGroups.map(({ label, lead, tools }) => (
          <div
            key={label}
            className={clsx(styles.group, { [styles.lead]: lead })}
            data-snap
          >
            <h3 className={styles.label}>{label}</h3>
            <ul className={styles.chips}>
              {tools.map(({ name, icon }) => (
                <Chip key={name} name={name} icon={icon} lead={lead} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Tools;
