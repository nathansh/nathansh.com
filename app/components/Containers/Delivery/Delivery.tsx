'use client';

import { useEffect, useRef, useState } from 'react';
import { LuCheck, LuListChecks } from 'react-icons/lu';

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

type State = 'pending' | 'active' | 'done';

// Where a step counts as being read: this far down the viewport
const READ_LINE = 0.55;

// Laid out like an agent's task list: a panel with a progress count, and a status box on
// each phase. As the page scrolls, the step crossing the reading line is in progress and
// the ones above it are done, so the plan ticks through in order. Before the script runs
// every step is pending, which reads fine on its own.
const Delivery = () => {
  const listRef = useRef<HTMLUListElement>(null);
  // index of the step in progress; steps.length once all are done
  const [current, setCurrent] = useState(-1);
  const done = Math.max(0, Math.min(current, steps.length));

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const rows = Array.from(list.children) as HTMLElement[];

    let frame = 0;
    const measure = () => {
      frame = 0;
      const line = window.innerHeight * READ_LINE;
      let next = -1;
      rows.forEach((row, i) => {
        const { top, bottom } = row.getBoundingClientRect();
        if (top <= line) next = bottom <= line ? i + 1 : i;
      });
      setCurrent(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  const stateOf = (i: number): State =>
    i < current ? 'done' : i === current ? 'active' : 'pending';

  return (
    <Section id="process" title="How I work" meta="spec to product">
      <div className={styles.panel}>
        <div className={styles.bar}>
          <span className={styles.name}>
            <LuListChecks aria-hidden="true" />
            Plan
          </span>
          <span className={styles.count}>
            {done}/{steps.length} done
          </span>
          <span
            className={styles.meter}
            style={{ '--done': done / steps.length } as React.CSSProperties}
            aria-hidden="true"
          />
        </div>

        <ul ref={listRef} className={styles.steps}>
          {steps.map(({ n, label, body }, i) => (
            <li key={n} className={styles.step} data-state={stateOf(i)}>
              <p className={styles.label}>
                <span className={styles.box} aria-hidden="true">
                  <LuCheck />
                </span>
                {label}
              </p>
              <p className={styles.body}>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
};

export default Delivery;
