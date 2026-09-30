import CodePad from '@/components/UI/CodePad';
import ContactMethods from '@/components/UI/ContactMethods';

import styles from './Hero.module.scss';
import profileObject from './profileObject';

const meta = [
  ['name', 'Nathan Shubert-Harbison'],
  ['based', 'Berlin, originally from Canada'],
  ['now', 'Frontend Engineer at reteach'],
  ['mode', 'senior depth × agentic delivery'],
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
          Building for the web since the late nineties.{' '}
          <b>Frontend architecture and design systems</b> are the depth. Agents,
          MCP and spec-first delivery are how I ship it faster. I own the
          surface and the outcome.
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
        status="agent · ready"
        caretLine={27}
        footer="reviewed by a human"
      />
    </div>
  );
};

export default Hero;
