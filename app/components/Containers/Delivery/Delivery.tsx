import Section from '@/components/Layout/Section';

import styles from './Delivery.module.scss';

const steps = [
  {
    n: '01',
    label: 'Spec',
    body: (
      <>
        Nothing gets built until it is written down:{' '}
        <b>
          what the user sees, what is out of scope, how we will know it works.
        </b>{' '}
        Everything after is judged against it.
      </>
    ),
  },
  {
    n: '02',
    label: 'Build',
    body: (
      <>
        Small, typed, testable pieces, built on the design system rather than
        around it. <b>When something is wrong I fix it at the source,</b> not
        screen by screen.
      </>
    ),
  },
  {
    n: '03',
    label: 'Test',
    body: (
      <>
        Tests are cheap now, so there is no excuse to skip them. Before a pull
        request exists, the change has passed{' '}
        <b>unit tests, end-to-end tests and extensive agent-driven testing</b>{' '}
        against the spec’s own success criteria.
      </>
    ),
  },
  {
    n: '04',
    label: 'Review',
    body: (
      <>
        Pull requests small enough to review properly, with{' '}
        <b>
          a summary, QA steps, screencasts and the spec and tests called out.
        </b>{' '}
        I review and test teammates’ work too: speed only counts if the team can
        approve with confidence.
      </>
    ),
  },
];

const Delivery = () => {
  return (
    <Section id="process" title="How I work" meta="spec to PR">
      <ul className={styles.steps}>
        {steps.map(({ n, label, body }) => (
          <li key={n} className={styles.step}>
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
