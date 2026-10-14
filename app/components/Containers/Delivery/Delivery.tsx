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
        Small, typed, testable pieces that follow the patterns already in the
        codebase, with <b>unit tests written alongside the code, not after.</b>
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
        Pull requests stay small, with{' '}
        <b>a summary, QA steps, and the spec and tests linked,</b> so a reviewer
        can approve with confidence instead of on trust.
      </>
    ),
  },
  {
    n: '05',
    label: 'Fix at the source',
    body: (
      <>
        A bug on one screen is usually a bug in the system.{' '}
        <b>I fix it in the design system or component library,</b> so it is
        fixed everywhere it shows up.
      </>
    ),
  },
];

const Delivery = () => {
  return (
    <Section id="process" title="How I work" meta="with agents">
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
