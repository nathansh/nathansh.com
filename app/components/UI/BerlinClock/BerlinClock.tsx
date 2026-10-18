'use client';

import { useEffect, useState, type ReactNode } from 'react';

const formatter = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/Berlin',
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

type BerlinClockProps = {
  // sits between the city and the time
  divider?: ReactNode;
};

// The time is only set after mount so the server render and the first client render
// match (the server's clock is not the visitor's). Until then the time's place is held by
// an invisible 00:00, so nothing moves when it arrives.
const BerlinClock = ({ divider }: BerlinClockProps) => {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = setInterval(tick, 10_000);
    return () => clearInterval(id);
  }, []);

  return (
    <>
      berlin
      {divider}
      <span
        style={{ visibility: time ? 'visible' : 'hidden' }}
        aria-hidden={time ? undefined : 'true'}
      >
        {time ?? '00:00'}
      </span>
    </>
  );
};

export default BerlinClock;
