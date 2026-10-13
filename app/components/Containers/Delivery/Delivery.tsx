import Section from '@/components/Layout/Section';

import styles from './Delivery.module.scss';

const steps = [
  {
    n: '01',
    label: 'Spec',
    body: (
      <>
        Before any code, I write down{' '}
        <b>
          what the user sees, which files change, what is out of scope and how
          to test it.
        </b>{' '}
        Agents help draft it. I make the calls.
      </>
    ),
  },
  {
    n: '02',
    label: 'Build',
    body: (
      <>
        The agent writes the code and the tests against that spec.{' '}
        <b>My job here is steering, not typing:</b> keeping it on course and
        judging the result.
      </>
    ),
  },
  {
    n: '03',
    label: 'Review',
    body: (
      <>
        Pull requests small enough to review properly, with{' '}
        <b>a summary, QA steps and the spec and tests called out.</b> Moving
        faster only counts if the team can still approve with confidence.
      </>
    ),
  },
  {
    n: '04',
    label: 'Fix at the source',
    body: (
      <>
        When something is wrong, I fix it in the design system or component
        library, <b>not screen by screen.</b>
      </>
    ),
  },
];

const Delivery = () => {
  return (
    <Section id="ship" title="How I work" meta="with agents">
      <ul className={styles.steps}>
        {steps.map(({ n, label, body }) => (
          <li key={n} className={styles.step} data-snap data-rhythm>
            <p className={styles.label}>
              <i>{n}</i>
              {label}
            </p>
            <p className={styles.body}>{body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
};

export default Delivery;
