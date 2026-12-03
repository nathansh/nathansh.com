import Avatar from '@/components/UI/Avatar';
import CodePad from '@/components/UI/CodePad';
import ContactMethods from '@/components/UI/ContactMethods';
import Contributors from '@/components/UI/Contributors';
import GradientWord from '@/components/UI/GradientWord';

import styles from './Hero.module.scss';
import profileObject from './profileObject';

const meta = [
  ['name', 'Nathan Shubert-Harbison'],
  ['location', 'Berlin, from Canada'],
  ['role', 'Senior Agentic Product Engineer'],
];

const Hero = () => {
  return (
    <div className={styles.hero} id="top" data-snap>
      <div className={styles.copy} data-snap>
        <Avatar />
        <h1 className={styles.title}>
          Senior <GradientWord>agentic</GradientWord>
          <br />
          product engineer.
        </h1>
        <p className={styles.lede}>
          Senior product engineer in Berlin. I build product frontends and
          design systems in <b>TypeScript, React, and Vue</b>, connecting deep
          engineering experience with the multiplier of modern agentic
          engineering.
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
        branch="main"
        caretLine={24}
        footer={<Contributors />}
      />
    </div>
  );
};

export default Hero;
