import Section from '@/components/Layout/Section';

import styles from './Delivery.module.scss';

const steps = [
  {
    n: '01',
    label: 'Spec',
    body: (
      <>
        The decision gets written down before anything is built:{' '}
        <b>
          what the user sees, which files it touches, what is out of scope, how
          to QA it.
        </b>{' '}
        Agents draft it, I own it. A thin ticket is the expensive one.
      </>
    ),
  },
  {
    n: '02',
    label: 'Build',
    body: (
      <>
        The agent builds against that spec, with tests alongside it.{' '}
        <b>Every diff is read before it leaves my machine.</b> Generated output
        is not a deliverable until a human has judged it.
      </>
    ),
  },
  {
    n: '03',
    label: 'Review',
    body: (
      <>
        PRs sized for a person to actually review:{' '}
        <b>
          summary and QA steps up top, spec and test files named so reviewers
          know what to skim.
        </b>{' '}
        Shipping faster only counts if the team can still say yes with
        confidence.
      </>
    ),
  },
  {
    n: '04',
    label: 'System',
    body: (
      <>
        Fixes land at the root, in the design system and the component library,
        not patched per screen.{' '}
        <b>
          Same ownership as the last twenty-five years, a much shorter loop.
        </b>
      </>
    ),
  },
];

const Delivery = () => {
  return (
    <Section id="ship" title="How I ship" meta="the loop, not the buzzword">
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
