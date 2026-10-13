import CodePad from '@/components/UI/CodePad';
import ContactMethods from '@/components/UI/ContactMethods';

import styles from './Hero.module.scss';
import profileObject from './profileObject';

const meta = [
  ['name', 'Nathan Shubert-Harbison'],
  ['based', 'Berlin, originally from Canada'],
  ['now', 'Frontend Engineer at reteach'],
  ['focus', 'product UI, design systems'],
];

const Hero = () => {
  return (
    <div className={styles.hero} id="top" data-snap>
      <div className={styles.copy} data-snap>
        <p className={styles.eyebrow}>profile · public</p>
        <h1 className={styles.title}>
          Senior <span className={styles.highlight}>agentic</span>
          <br />
          product engineer.
        </h1>
        <p className={styles.lede}>
          Frontend engineer in Berlin. I build product UI and design systems in{' '}
          <b>TypeScript, React and Vue</b>. Agentic engineering is how: I set
          the direction, the agents do the typing, and the result is mine.
        </p>
        <ContactMethods variant="buttons" />
        <dl className={styles.meta}>
          {meta.map(([term, value]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <CodePad
        code={profileObject}
        filename="nathansh.profile.ts"
        status="main · up to date"
        caretLine={24}
        footer="human + agent"
      />
    </div>
  );
};

export default Hero;
