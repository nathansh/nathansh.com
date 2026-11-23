import Section from '@/components/Layout/Section';

import styles from './Delivery.module.scss';

const steps = [
  {
    n: '01',
    label: 'Spec',
    body: (
      <>
        Work starts as a written spec:{' '}
        <b>feature definition, bounds of scope, and acceptance criteria.</b>{' '}
        Spec-driven engineering settles open questions before any code exists,
        and every later phase validates against it.
      </>
    ),
  },
  {
    n: '02',
    label: 'Plan',
    body: (
      <>
        Engineering effort goes where experience and taste matter most:{' '}
        <b>robust technical architecture and a clear implementation plan,</b>{' '}
        built on proven frameworks and patterns, and weighed against existing
        systems, customer needs, and business goals.
      </>
    ),
  },
  {
    n: '03',
    label: 'Build',
    body: (
      <>
        Agents take on the rote implementation: the boilerplate and repetitive
        code engineers used to type and retype. Running in parallel, they turn a
        good plan into working software fast,{' '}
        <b>and free the engineer for higher-level thinking:</b> directing the
        work, catching problems early, and keeping applications coherent as they
        grow.
      </>
    ),
  },
  {
    n: '04',
    label: 'Verify',
    body: (
      <>
        Verification is what makes agent-written code trustworthy. Every change
        is validated against the acceptance criteria with{' '}
        <b>
          unit tests for logic, end-to-end tests for user flows, and visual
          regression for the interface.
        </b>{' '}
        Agents make tests cheap to write, so coverage goes well past what a
        deadline used to allow.
      </>
    ),
  },
  {
    n: '05',
    label: 'Review',
    body: (
      <>
        Pull requests are built for confident review:{' '}
        <b>
          clear context, evidence that it works, and a trail back to the spec.
        </b>{' '}
        Agent review handles the mechanical pass, so human review, on my work
        and teammates’ alike, can focus on design and judgement.
      </>
    ),
  },
];

const Delivery = () => {
  return (
    <Section id="process" title="How I work" meta="spec to product">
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
